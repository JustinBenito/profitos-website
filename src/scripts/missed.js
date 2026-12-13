// The call log scene in the "Seven leaks" section.
// Scrolling through a pinned stage plays one week in five short beats: enquiry calls land in the
// log, most turn red (missed), the four biggest are marked up with what they were worth (the rupee
// figure climbs), then ProfitOS answers every call. Values are illustrative.
{
  const root = document.getElementById('missed');
  if (root) {
    const panel = root.querySelector('.cl');
    const rows = [...root.querySelectorAll('.cl-r')];
    const notes = [...root.querySelectorAll('[data-note]')];
    const beats = [...root.querySelectorAll('.mw-beat')];
    const badge = root.querySelector('[data-badge]');
    const costEl = root.querySelector('[data-cost]');
    const costLabel = root.querySelector('[data-cost-label]');
    const hint = root.querySelector('[data-hint]');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // big deals in the order they get marked up, top of the log first
    const VALUE = [8600000, 12000000, 4800000, 6400000];
    const bigRows = rows.filter((r) => r.dataset.big !== undefined);

    const inr = (n) => {
      if (n >= 1e7) return '₹' + (n / 1e7).toFixed(1).replace(/\.0$/, '') + ' crore';
      if (n >= 1e5) return '₹' + Math.round(n / 1e5) + ' lakh';
      return '₹' + Math.round(n).toLocaleString('en-IN');
    };

    // the rupee figure eases toward its target so each lost deal lands with a count-up
    let shown = 0, target = 0, raf = 0;
    const tick = () => {
      shown += (target - shown) * 0.14;
      if (Math.abs(target - shown) < 5e4) shown = target;
      costEl.textContent = inr(shown);
      raf = shown === target ? 0 : requestAnimationFrame(tick);
    };
    const setCost = (v) => {
      target = v;
      if (reduce) { shown = v; costEl.textContent = inr(v); } else if (!raf) raf = requestAnimationFrame(tick);
    };

    const B = [0, 0.1, 0.32, 0.6, 0.7]; // beat starts, 0..1 of the pinned scroll
    let lastBeat = -1;
    const render = (p) => {
      let missed = 0;
      rows.forEach((r, i) => {
        const team = r.dataset.team !== undefined;
        const won = p >= 0.71 + i * 0.012;
        const done = !won && p >= 0.11 + i * 0.018;
        r.classList.toggle('is-in', p >= i * 0.008);
        r.classList.toggle('is-miss', done && !team);
        r.classList.toggle('is-team', done && team);
        r.classList.toggle('is-won', won);
        if (done && !team) missed++;
      });
      let lost = 0;
      bigRows.forEach((r) => {
        const k = +r.dataset.big;
        const on = p >= 0.34 + k * 0.06;
        r.classList.toggle('is-hot', on);
        notes[k].classList.toggle('on', on);
        notes[k].classList.toggle('won', r.classList.contains('is-won'));
        if (on) lost += VALUE[k];
      });
      let beat = 0;
      B.forEach((s, k) => { if (p >= s) beat = k; });
      if (beat !== lastBeat) {
        beats.forEach((b, k) => b.classList.toggle('on', k === beat));
        root.dataset.beat = beat; lastBeat = beat;
        costLabel.textContent = beat === 4 ? 'back in your pipeline' : 'walked out the door';
      }
      panel.classList.toggle('focus', beat === 2 || beat === 3);
      const allWon = rows.every((r) => r.classList.contains('is-won'));
      const bt = allWon ? 'All answered' : missed + ' missed'; if (badge.textContent !== bt) badge.textContent = bt;
      badge.classList.toggle('ok', allWon);
      badge.classList.toggle('zero', !allWon && missed === 0);
      setCost(lost);
      hint?.classList.toggle('gone', p > 0.04);
    };

    // fit the 330px-wide call log into the mockup's screen, and pin each note beside its row
    const screen = root.querySelector('.ph-screen');
    const fit = () => {
      const k = screen.offsetWidth / 330;
      screen.style.setProperty('--s', k);
      // the hairline runs from the note (just left of the fingers) to the screen edge
      screen.parentElement.style.setProperty('--lead', screen.offsetLeft - screen.parentElement.offsetWidth * 0.118 + 6 + 'px');
      notes.forEach((n) => {
        const r = rows[+n.dataset.row];
        n.style.top = screen.offsetTop + (r.offsetTop + r.offsetHeight / 2) * k + 'px';
      });
    };
    new ResizeObserver(fit).observe(screen);
    fit();

    const progress = () => {
      const r = root.getBoundingClientRect(), span = r.height - innerHeight;
      return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
    };

    // only redo the scene when its progress actually changed (it sits at 0 or 1 whenever it is off screen)
    let ticking = false, lastP = -1;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; const p = progress(); if (p === lastP) return; lastP = p; render(p); });
    };

    if (reduce) render(1);
    else { addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); render(progress()); }
  }
}
