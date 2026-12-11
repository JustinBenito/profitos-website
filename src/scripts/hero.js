// Hero demo: the AI works one sample lead per industry. Messages arrive one by one, the CRM card
// fills in as the AI learns things, the score climbs, and the next step is booked.
// It plays when the stage is on screen, pauses when it leaves, and cycles to the next industry.
// With reduced motion it shows each finished conversation, with no autoplay.
import { gsap } from 'gsap';

const S = [
  {
    tab: 'Education', chan: 'call', clock: '9:41 pm',
    title: 'AI call with Arun R.', sub: 'Called back 11 seconds after his web form',
    name: 'Arun R.', av: 'AR', src: 'Web form · BBA admissions',
    msgs: [
      ['ai', 'Hi Arun, this is Riya from Greenfield College. You asked about the BBA programme. Is now a good time?'],
      ['lead', 'Yes. What are the fees, and is there a hostel?', { Course: 'BBA, 2027 intake' }],
      ['ai', 'Fees are ₹1.8 lakh a year and hostel seats are open. Would you like to see the campus this Saturday?', { Needs: 'Hostel' }],
      ['lead', 'Saturday at 11 works for me.', { Budget: 'About ₹2 lakh a year', 'Next step': 'Campus visit, Sat 11:00' }],
    ],
    score: 86, badge: 'Hot lead',
    out: ['Campus visit booked for Saturday, 11:00', 'Confirmation sent on WhatsApp', 'Assigned to Priya for the visit'],
  },
  {
    tab: 'Real estate', chan: 'wa', clock: '10:15 pm',
    title: 'WhatsApp with Meera S.', sub: 'Replied within seconds, from your business number',
    name: 'Meera S.', av: 'MS', src: 'WhatsApp · 2BHK enquiry',
    msgs: [
      ['ai', 'Hi Meera, thanks for asking about the 2BHK at Lakeview Residences. Are you planning to buy in the next three months?'],
      ['lead', 'Yes. Budget is around 85 lakh, ready to move in.', { Unit: '2BHK, ready to move', Budget: '₹85 lakh' }],
      ['ai', 'We have two ready units in that range. Can I book a site visit for Sunday morning?', { Timeline: 'Within 3 months' }],
      ['lead', 'Sunday 10 am, please.', { 'Next step': 'Site visit, Sun 10:00' }],
    ],
    score: 91, badge: 'Hot lead',
    out: ['Site visit booked for Sunday, 10:00', 'Brochure and location sent on WhatsApp', 'Assigned to Karthik, nearest sales rep'],
  },
  {
    tab: 'Healthcare', chan: 'call', clock: '11:02 pm',
    title: 'AI call-back to Rahul K.', sub: 'Returned his missed call straight away',
    name: 'Rahul K.', av: 'RK', src: 'Missed call · New patient',
    msgs: [
      ['ai', 'Hi, this is the CarePlus clinic assistant returning your call. How can I help?'],
      ['lead', 'I need to see a dermatologist this week.', { Need: 'Dermatology', Urgency: 'This week' }],
      ['ai', 'Dr. Iyer has a slot on Thursday at 5:30 pm. Shall I book it for you?', { Patient: 'New' }],
      ['lead', 'Yes, book it.', { 'Next step': 'Appointment, Thu 17:30' }],
    ],
    score: 78, badge: 'Booked',
    out: ['Appointment booked for Thursday, 17:30', 'Reminder scheduled on WhatsApp', 'Front desk notified'],
  },
];

const root = document.querySelector('[data-demo]');
if (root) {
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick = '<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11"/><path d="m6.5 11.2 3 3 6-6.2"/></svg>';
  const chanIcon = {
    call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19Z"/></svg>',
  };
  const fieldKeys = (s) => [...new Set(s.msgs.flatMap((m) => Object.keys(m[2] || {})))];
  let cur = 0, tl = null, visible = false;

  $('d-tabs').innerHTML = S.map((s, i) =>
    `<button role="tab" type="button" id="dt${i}" aria-selected="${i === 0}">${s.tab}</button>`).join('');

  const setup = (s) => {
    root.dataset.chan = s.chan;
    $('d-chan').innerHTML = chanIcon[s.chan];
    $('d-clock').textContent = s.clock;
    $('d-title').textContent = s.title;
    $('d-sub').textContent = s.sub;
    $('d-av').textContent = s.av;
    $('d-name').textContent = s.name;
    $('d-src').textContent = s.src;
    $('d-badge').textContent = 'New';
    $('d-badge').classList.remove('on');
    $('d-msgs').innerHTML = '';
    $('d-fields').innerHTML = fieldKeys(s).map((k) => `<div data-k="${k}"><dt>${k}</dt><dd>Listening…</dd></div>`).join('');
    $('d-meter').style.width = '0%';
    $('d-score').textContent = '0';
    $('d-out').innerHTML = s.out.map((o) => `<li>${tick}<span>${o}</span></li>`).join('');
    [...document.querySelectorAll('#d-tabs button')].forEach((b, i) => b.setAttribute('aria-selected', String(i === cur)));
  };

  const fill = (f) => Object.entries(f || {}).forEach(([k, v]) => {
    const row = $('d-fields').querySelector(`[data-k="${k}"]`);
    if (!row) return;
    row.querySelector('dd').textContent = v;
    row.classList.add('got');
  });

  const finish = (s) => {
    $('d-msgs').innerHTML = s.msgs.map((m) => `<li class="${m[0]}">${m[1]}</li>`).join('');
    s.msgs.forEach((m) => fill(m[2]));
    $('d-meter').style.width = s.score + '%';
    $('d-score').textContent = s.score;
    $('d-badge').textContent = s.badge;
    $('d-badge').classList.add('on');
    $('d-out').querySelectorAll('li').forEach((li) => li.classList.add('done'));
    root.classList.add('ended');
  };

  const play = (i) => {
    cur = i;
    const s = S[i];
    if (tl) tl.kill();
    root.classList.remove('ended');
    setup(s);
    if (reduce) { finish(s); return; }

    tl = gsap.timeline({ paused: !visible });
    s.msgs.forEach((m, n) => {
      const li = document.createElement('li');
      li.className = m[0];
      tl.call(() => {
        li.innerHTML = '<span class="typing" aria-hidden="true"><i></i><i></i><i></i></span>';
        li.setAttribute('aria-busy', 'true');
        $('d-msgs').append(li);
      }, null, n === 0 ? 0.4 : '+=0.5');
      tl.call(() => { li.textContent = m[1]; li.removeAttribute('aria-busy'); }, null, `+=${m[0] === 'ai' ? 1.1 : 0.8}`);
      tl.fromTo(li, { y: 10, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }, '<');
      if (m[2]) tl.call(() => fill(m[2]), null, '+=0.35');
      const pct = Math.round((s.score * (n + 1)) / s.msgs.length);
      tl.to($('d-meter'), { width: pct + '%', duration: 0.6, ease: 'power2.out' }, '<');
      tl.to({ v: +$('d-score').textContent || 0 }, {
        v: pct, duration: 0.6, ease: 'power2.out',
        onStart() { this.targets()[0].v = +$('d-score').textContent || 0; },
        onUpdate() { $('d-score').textContent = Math.round(this.targets()[0].v); },
      }, '<');
      tl.to({}, { duration: Math.min(1.6, m[1].length / 45) });
    });
    tl.call(() => { $('d-badge').textContent = s.badge; $('d-badge').classList.add('on'); }, null, '+=0.2');
    $('d-out').querySelectorAll('li').forEach((li, n) => tl.call(() => li.classList.add('done'), null, n ? '+=0.45' : '+=0.3'));
    tl.call(() => root.classList.add('ended'));
    tl.call(() => play((cur + 1) % S.length), null, '+=5');
  };

  $('d-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) play(+b.id.slice(2));
  });
  $('d-tabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (cur + (e.key === 'ArrowRight' ? 1 : S.length - 1)) % S.length;
    play(n);
    $('dt' + n).focus();
  });
  $('d-replay').addEventListener('click', () => play(cur));

  // Pause while off screen, and while the visitor reads a finished conversation with the pointer on it.
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (tl) visible ? tl.play() : tl.pause();
  }, { threshold: 0.35 }).observe(root);
  root.addEventListener('pointerenter', () => { if (tl && root.classList.contains('ended')) tl.pause(); });
  root.addEventListener('pointerleave', () => { if (tl && visible) tl.play(); });

  play(0);
}
