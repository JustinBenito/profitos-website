// Interactive parts of the homepage: leaks list, intelligence tabs,
// receptionist modes, industries, compare table, and pricing toggle.
{
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const inr=n=>'₹'+Math.round(n*100/100).toLocaleString('en-IN',{maximumFractionDigits:2});
const ic={wave:'<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 11v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',phone:'<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',crm:'<path d="M4 5h16M4 12h10M4 19h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',flow:'<circle cx="6" cy="6" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="18" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 6h5a4 4 0 0 1 4 4v5" fill="none" stroke="currentColor" stroke-width="2"/>',chat:'<path d="M4 18 5 14A8 8 0 1 1 9 19Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;

/* leaks */
const leaks=[['First call comes too late','By the time someone calls, the lead has spoken to a competitor.','Called on arrival','New leads reach a rep, or the AI agent, the moment they come in.'],
['Calls go unanswered','After hours and busy lines send buyers elsewhere.','AI answers, missed calls get a callback','The AI picks up after hours and every missed call is returned.'],
['Follow-ups are forgotten','Promised callbacks slip through the cracks.','Reminders when due, alerts when late','Every follow-up has an owner and a time.'],
['Nobody knows what was said','Calls vanish once the line goes dead.','Every call recorded and transcribed','Searchable transcripts and summaries on each lead.'],
['Hours lost typing notes','Reps update the CRM instead of selling.','AI fills the lead after each call','Status, intent and next step are written for them.'],
['Coaching by guesswork','Managers can only sample a handful of calls.','Every call checked against your playbook','Scores and coaching notes for every conversation.'],
['Big lists never get called','Old enquiries sit untouched in spreadsheets.','AI agents work the list','Voice agents call through lists and surface the warm leads.']];
$('leaks').innerHTML=leaks.map(l=>`<div class="leak"><div><h3 class="h4">${l[0]}</h3><p>${l[1]}</p></div><div class="fix"><h3 class="h4">${l[2]}</h3><p>${l[3]}</p></div></div>`).join('');

/* pricing */
const PL=[{n:'Starter',q:2999,y:2850,f:'For small teams getting started with calling and follow-ups.',u:3,cta:'Get started',href:'https://app.profitos.si/create-workspace',li:['3 users','400 call + 100 AI credits','50,000 leads','1 AI agent · 3 numbers','Email support']},
{n:'Growth',q:6499,y:6176,f:'For teams that live on the phone and want every lead worked.',u:5,cta:'Choose Growth',href:'https://app.profitos.si/create-workspace',pop:1,li:['5 users, add more','1,000 call + 500 AI credits','2,00,000 leads','3 AI agents · 5 numbers','2 WhatsApp numbers · 1 playbook']},
{n:'Scale',q:17499,y:16626,f:'For multi-team sales floors that need sync and control.',u:5,cta:'Choose Scale',href:'https://app.profitos.si/create-workspace',li:['5 users, add more','4,000 call + 1,000 AI credits','5,00,000 leads','10 AI agents · 10 numbers','Zoho two-way sync · audit log']}];
let yr=false;
const num=n=>Math.round(n).toLocaleString('en-IN');
const ENT={n:'Enterprise',f:'Custom limits and a named manager',cta:'Contact sales',href:'https://cal.com/profitos-ai-crm/demo',li:['Custom users','Custom credits','Unlimited leads','Unlimited agents and numbers','2-year audit log']};
PL[0].f='For small teams getting started';PL[1].f='For teams that live on the phone';PL[2].f='For multi-team sales floors';
const card=(p,i)=>`<div class="plan${p.pop?" pop":""}" style="--d:${i*.1}s">${p.pop?"<span class=\"eb\" aria-hidden=\"true\"><i class=\"eb-s\"></i><i class=\"eb-g1\"></i><i class=\"eb-g2\"></i></span>":""}<div class="p-top"><h3>${p.n}</h3>${p.pop?"<span class=\"badge\">Most popular</span>":""}</div><p class="pnote">${p.f}</p><div class="price">${p.q?`₹<span class="amt" data-i="${i}">0</span><small> /mo</small>`:"Custom"}</div><p class="pnote">${p.q?"<span class=\"bl\">Billed quarterly</span> · + GST":"Quote for your team"}</p><ul>${p.li.map(l=>`<li>${l}</li>`).join("")}</ul><a class="btn ${p.pop?"pri":"sec"}" href="${p.href}">${p.cta} →</a></div>`;
$('plans').innerHTML=PL.map(card).join('')+card(ENT,3);
const tg=document.querySelector('.toggle'),kn=tg.querySelector('.tg-k');
const knob=()=>{const on=yr?$('by'):$('bq');kn.style.width=on.offsetWidth+'px';kn.style.transform=`translateX(${on.offsetLeft-4}px)`};
const tween=(el,from,to,fmt,d=600)=>{if(reduce||from===to||d<=0){el.textContent=fmt(to);return}const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,4);el.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const cur=p=>yr?p.y:p.q;let shown=false;
const rP=(from,d)=>{$('bq').setAttribute('aria-pressed',!yr);$('by').setAttribute('aria-pressed',yr);knob();
document.querySelectorAll('#plans .amt[data-i]').forEach(el=>{const p=PL[el.dataset.i];tween(el,from?from(p):cur(p),cur(p),num,d)});
document.querySelectorAll('#plans .pu-v').forEach(el=>{const p=PL[el.dataset.i];tween(el,(from?from(p):cur(p))/p.u,cur(p)/p.u,v=>'₹'+num(v),d)});
document.querySelectorAll('#plans .was-v').forEach(el=>{el.textContent=yr?'₹'+num(PL[el.dataset.i].q):''});
document.querySelectorAll('#plans .bl').forEach(el=>el.textContent=yr?'Billed yearly':'Billed quarterly')};
$('bq').onclick=()=>{if(!yr)return;yr=false;rP(p=>p.y)};$('by').onclick=()=>{if(yr)return;yr=true;rP(p=>p.q)};
addEventListener('resize',knob);document.fonts&&document.fonts.ready.then(knob);
const sec=$('pricing');const ebs=sec.querySelector('.eb-defs');if(ebs){if(reduce)sec.classList.add('eb-off');else if('IntersectionObserver' in window){const [v1,v2,h1,h2]=ebs.querySelectorAll('feOffset');let on=false,last=0;const H=560,W=380,P=5000;const tick=t=>{if(!on)return;requestAnimationFrame(tick);if(t-last<45)return;last=t;const k=(t%P)/P;v1.setAttribute('dy',(H*(1-k)).toFixed(1));v2.setAttribute('dy',(-H*k).toFixed(1));h1.setAttribute('dx',(W*(1-k)).toFixed(1));h2.setAttribute('dx',(-W*k).toFixed(1))};new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(tick)}else on=v}).observe($('plans'))}}
const show=()=>{if(shown)return;shown=true;sec.classList.add('in');setTimeout(()=>sec.classList.add('done'),1700);setTimeout(()=>rP(()=>0,1400),250)};
if(reduce||!('IntersectionObserver' in window)){sec.classList.add('in','done');shown=true;rP()}else{rP(()=>0,0);const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){show();io.disconnect()}},{threshold:.2});io.observe($('plans'))}
document.querySelectorAll('#plans .plan').forEach(c=>{let raf=0,ex=0,ey=0;c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;ex=e.clientX;ey=e.clientY;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const r=c.getBoundingClientRect(),x=ex-r.left,y=ey-r.top;c.style.setProperty('--mx',x.toFixed(0)+'px');c.style.setProperty('--my',y.toFixed(0)+'px');c.style.setProperty('--ang',(200+(x/r.width-.5)*80+(y/r.height-.5)*30).toFixed(1)+'deg')})});c.addEventListener('pointerleave',()=>{c.style.removeProperty('--ang')})});
}
