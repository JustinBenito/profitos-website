// Interactive parts of the homepage: leaks list, intelligence tabs,
// receptionist modes, industries, compare table, pricing toggle and plan finder.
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
const PL=[{n:'Starter',q:2999,y:2850,f:'For small teams getting started',u:3,x:null,cta:'Get started',href:'https://app.profitos.si/create-workspace',li:['3 users','400 call + 100 AI credits','50,000 leads','1 AI agent · 3 numbers','Email support']},
{n:'Growth',q:6499,y:6176,f:'For teams that live on the phone',u:5,x:1299,cta:'Choose Growth',href:'https://app.profitos.si/create-workspace',pop:1,li:['5 users, add more','1,000 call + 500 AI credits','2,00,000 leads','3 AI agents · 5 numbers','2 WhatsApp numbers · 1 playbook']},
{n:'Scale',q:17499,y:16626,f:'For multi-team sales floors',u:5,x:2199,cta:'Choose Scale',href:'https://app.profitos.si/create-workspace',li:['5 users, add more','4,000 call + 1,000 AI credits','5,00,000 leads','10 AI agents · 10 numbers','Zoho two-way sync · audit log']},
{n:'Enterprise',q:null,f:'Custom limits and a named manager',cta:'Contact sales',href:'https://cal.com/profitos-ai-crm/demo',li:['Custom users','Custom credits','Unlimited leads','Unlimited agents and numbers','2-year audit log']}];
let yr=false;
const rP=()=>{$('bq').setAttribute('aria-pressed',!yr);$('by').setAttribute('aria-pressed',yr);$('plans').innerHTML=PL.map(p=>`<div class="plan${p.pop?' pop':''}">${p.pop?'<span class="badge">Most popular</span>':''}<h3>${p.n}</h3><p class="pnote">${p.f}</p><div class="price">${p.q?inr(yr?p.y:p.q):'Custom'}${p.q?'<small> /mo</small>':''}</div><p class="pnote">${p.q?(yr?'Billed yearly':'Billed quarterly')+' · + GST':'Quote for your team'}</p><ul>${p.li.map(l=>`<li>${l}</li>`).join('')}</ul><a class="btn ${p.pop?'pri':'sec'}" href="${p.href}">${p.cta} →</a></div>`).join('');rF()};
$('bq').onclick=()=>{yr=false;rP()};$('by').onclick=()=>{yr=true;rP()};
const LM=[['Users included','3','5','5','Custom'],['Extra user / month','—','₹1,299','₹2,199','Custom'],['Monthly credits','400 call + 100 AI','1,000 + 500','4,000 + 1,000','Custom'],['Leads in workspace','50,000','2,00,000','5,00,000','Unlimited'],['AI agents','1','3','10','Unlimited'],['Flows switched on','2','15','50','Unlimited'],['Phone numbers','3','5','10','Unlimited'],['WhatsApp numbers','—','2','5','As agreed'],['Playbooks','—','1','5','Unlimited'],['File storage','5 GB','25 GB','100 GB','As agreed'],['Recordings kept','6 months','1 year','2 years','As agreed'],['Audit log','—','—','1 year','2 years'],['Named account manager','—','—','—','✓']];
$('limits').innerHTML=LM.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
const LS=[50000,200000,500000,750000,1000000,1000001],LL=['50,000','2 lakh','5 lakh','7.5 lakh','10 lakh','10 lakh+'];
const rF=()=>{const u=+$('fu').value,l=LS[+$('fl').value],n=+$('fn').value;$('fuv').textContent=u>=100?'100+':u;$('flv').textContent=LL[+$('fl').value];$('fnv').textContent=n;
let p=u<=3&&l<=50000&&n<=3?PL[0]:l<=200000&&n<=5?PL[1]:l<=500000&&n<=10?PL[2]:PL[3];
if(!p.q||u>=100){$('fres').innerHTML=`<p style="color:#b9cec4;margin:0">Recommended</p><div class="big">Enterprise</div><p style="margin-top:12px">Your size needs custom limits. We'll quote on a short call.</p><a class="btn pri" href="https://cal.com/profitos-ai-crm/demo">Contact sales →</a>`;return}
const base=yr?p.y:p.q,extra=Math.max(0,u-p.u)*(p.x||0),mo=base+extra,months=yr?12:3,pre=mo*months,gst=pre*1.18;
$('fres').innerHTML=`<p style="color:#b9cec4;margin:0">Recommended</p><div class="big">${p.n}</div><div style="margin-top:16px"><div class="kv"><span>Plan</span><b>${inr(base)} /mo</b></div><div class="kv"><span>${Math.max(0,u-p.u)} extra users</span><b>${inr(extra)} /mo</b></div><div class="kv"><span>${yr?'Yearly':'Quarterly'} bill before GST</span><b>${inr(pre)}</b></div><div class="kv"><span>Incl. 18% GST</span><b style="color:var(--lime)">${(Math.round(gst*100)/100).toLocaleString('en-IN',{style:'currency',currency:'INR'})}</b></div></div>`};
['fu','fl','fn'].forEach(i=>$(i).addEventListener('input',rF));
rP();
}
