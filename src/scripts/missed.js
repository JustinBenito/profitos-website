// The missed call wall in the "Seven leaks" section.
// Scrolling through a pinned stage plays one week in five short beats: calls ring and go
// unanswered behind a soft blur, the four biggest deals in the centre are lost too (the rupee
// figure climbs), then a green wave shows ProfitOS answering every call. Values are illustrative.
{
  const root = document.getElementById('missed');
  if (root) {
    const cards = [...root.querySelectorAll('.mc')];
    const bigs = [...root.querySelectorAll('.bc')];
    const beats = [...root.querySelectorAll('.mw-beat')];
    const costEl = root.querySelector('[data-cost]');
    const costLabel = root.querySelector('[data-cost-label]');
    const hint = root.querySelector('[data-hint]');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const WHY = ['No answer', 'Called late', 'No follow-up', 'Never logged', 'Never rung', 'Lost in Excel'];
    const WON = ['Answered in 11s', 'Visit booked', 'Sent on WhatsApp', 'Called back in 40s', 'Hot lead', 'Demo booked'];
    const VALUE = [12000000, 4800000, 8600000, 6400000];

    // a fixed shuffle so calls ring in a natural-looking order; 1 in 6 reaches the team anyway
    const order = cards.map((_, i) => i).sort((a, b) => ((a * 7919) % 37) - ((b * 7919) % 37));
    const rank = new Map(order.map((c, j) => [c, j]));
    const team = new Set(order.filter((_, j) => j % 6 === 3));
    cards.forEach((c, i) => {
      c.querySelector('[data-why]').textContent = WHY[i % WHY.length];
      c.querySelector('[data-won]').textContent = WON[i % WON.length];
    });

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
    const setCost = (v) => { target = v; if (reduce) { shown = v; costEl.textContent = inr(v); } else if (!raf) raf = requestAnimationFrame(tick); };

    let diag = [];
    const measure = () => {
      const pos = cards.map((c) => [c.offsetLeft, c.offsetTop]);
      const xs = [...new Set(pos.map((p) => p[0]))].sort((a, b) => a - b);
      const ys = [...new Set(pos.map((p) => p[1]))].sort((a, b) => a - b);
      const d = pos.map(([x, y]) => xs.indexOf(x) + ys.indexOf(y));
      const max = Math.max(1, ...d);
      diag = d.map((v) => v / max);
    };

    // timeline (0..1 of the pinned scroll)
    const B = [0, 0.1, 0.32, 0.6, 0.7]; // beat starts
    let lastBeat = -1;
    const render = (p) => {
      cards.forEach((c, i) => {
        const ringAt = 0.1 + (rank.get(i) / cards.length) * 0.17, doneAt = ringAt + 0.035;
        const won = p >= 0.72 + diag[i] * 0.18;
        c.classList.toggle('is-ring', !won && p >= ringAt && p < doneAt);
        c.classList.toggle('is-miss', !won && p >= doneAt && !team.has(i));
        c.classList.toggle('is-team', !won && p >= doneAt && team.has(i));
        c.classList.toggle('is-won', won);
      });
      let lost = 0;
      bigs.forEach((c, k) => {
        const ringAt = 0.34 + k * 0.06, doneAt = ringAt + 0.045;
        const won = p >= 0.7 + k * 0.02;
        const miss = !won && p >= doneAt;
        c.classList.toggle('is-ring', !won && p >= ringAt && p < doneAt);
        c.classList.toggle('is-miss', miss);
        c.classList.toggle('is-won', won);
        if (p >= doneAt) lost += VALUE[k];
      });
      let beat = 0;
      B.forEach((s, k) => { if (p >= s) beat = k; });
      if (beat !== lastBeat) {
        beats.forEach((b, k) => b.classList.toggle('on', k === beat));
        root.dataset.beat = beat; lastBeat = beat;
        costLabel.textContent = beat === 4 ? 'back in your pipeline' : 'walked out the door';
      }
      setCost(lost);
      hint?.classList.toggle('gone', p > 0.04);
    };

    const progress = () => {
      const r = root.getBoundingClientRect(), span = r.height - innerHeight;
      return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; render(progress()); });
    };

    measure();
    new ResizeObserver(() => { measure(); render(reduce ? 1 : progress()); }).observe(root);
    if (reduce) render(1);
    else { addEventListener('scroll', onScroll, { passive: true }); render(progress()); }
  }
}
