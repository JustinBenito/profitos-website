// Interactive parts of the homepage: funnel, leaks, journey tabs, intelligence tabs,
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
const fn=[[100,'100 enquiries'],[78,'Called in time'],[64,'Answered'],[52,'Followed up'],[40,'Qualified'],[28,'Visit or meeting'],[18,'Converted']];
$('funnel').innerHTML=fn.map(f=>`<div style="width:${f[0]}%">${f[1]}</div>`).join('')+'<div class="lost" style="width:100%">Leaked away along the way</div>';

/* ecosystem */
const eco=[['wave','AI Voice Sales Agent','24/7 AI-led engagement. Calls, qualifies and books in the customer\'s language.','Replaces: telecalling for first contact'],
['phone','Built-in Telephony','Cloud calling stack with numbers, recording and click-to-call.','Replaces: separate dialler'],
['crm','CRM','Unified sales pipeline with every call, message and note on the lead.','Replaces: sheets and a basic CRM'],
['flow','Automations','Intelligent workflows for assignment, reminders and nurturing.','Replaces: manual follow-up lists'],
['chat','WhatsApp API','Customer messaging from the same lead record, with templates.','Replaces: a separate WhatsApp tool']];
$('eco').innerHTML=eco.map(e=>`<div class="mod"><div class="ic">${svg(e[0])}</div><h3>${e[1]}</h3><p>${e[2]}</p><small>${e[3]}</small></div>`).join('');

/* journey */
const J=[{t:'AI voice agent',d:'Engages new leads instantly.',h:'Arun fills a form at 9:41 pm. He gets a call at 9:41 pm.',p:'The AI voice agent calls new leads within seconds, at any hour, and asks your qualifying questions in their language.',ui:`<div class="kv"><span>Lead created</span><b>21:41:06</b></div><div class="kv"><span>AI call started</span><b>21:41:19</b></div><div class="kv"><span>Language</span><b>English</b></div><div class="kv"><span>Questions asked</span><b>Course, budget, timeline</b></div>`},
{t:'Lead qualification',d:'Detects intent and scores the lead.',h:'The AI hears "fees" and "campus visit this week". That is buying intent.',p:'Every call is transcribed and analysed for intent, sentiment, buying signals and objections, then scored.',ui:`<div class="kv"><span>Intent score</span><b>86 / 100</b></div><div class="meter"><i style="width:86%"></i></div><div class="kv"><span>Sentiment</span><b>Positive</b></div><div class="kv"><span>Buying signal</span><b>Asked for visit</b></div><div class="kv"><span>Objection</span><b>Fees, answered</b></div>`},
{t:'Smart assignment',d:'Routes to the right rep.',h:'Arun goes to Priya, the counsellor for commerce courses.',p:'Leads are routed by rules you set: course, region, language, workload or round robin. Hot leads jump the queue.',ui:`<div class="kv"><span>Rule matched</span><b>Course = B.Com</b></div><div class="kv"><span>Assigned to</span><b>Priya (counsellor)</b></div><div class="kv"><span>Priority</span><b>Hot · call by 10:00</b></div><div class="chips"><span>Round robin</span><span>By region</span><span>By language</span><span>By workload</span></div>`},
{t:'Automated nurturing',d:'WhatsApp, SMS and calls, on time.',h:'Arun gets the visit details on WhatsApp before he puts his phone down.',p:'Follow-ups trigger from what happened on the call, so nothing waits for someone to remember.',ui:`<ul class="seq"><li><time>Now</time><span>WhatsApp: visit booked, map and checklist</span></li><li><time>Fri 18:00</time><span>WhatsApp reminder with directions</span></li><li><time>Sat 09:00</time><span>SMS: see you at 11</span></li><li><time>Sat 13:00</time><span>Task for Priya: call after the visit</span></li></ul>`},
{t:'Sales conversion',d:'Your rep closes with full context.',h:'Priya calls on Saturday already knowing everything Arun asked.',p:'Reps walk in with the transcript, summary and next step. Managers see the whole pipeline, and the AI coach scores the call.',ui:`<div class="kv"><span>Stage</span><b>Application submitted</b></div><div class="kv"><span>Touches</span><b>2 calls · 3 messages</b></div><div class="kv"><span>Call score (Priya)</span><b>8.4 / 10</b></div><div class="kv"><span>Next</span><b>Fee payment → Enrolled</b></div>`}];
let js=0;
const rJ=()=>{$('jsteps').innerHTML=J.map((s,i)=>`<button role="tab" id="js${i}" aria-selected="${i===js}" aria-controls="jpanel"><h3 class="h4">${s.t}</h3><p>${s.d}</p></button>`).join('');const s=J[js];$('jpanel').innerHTML=`<div class="who">Step ${js+1} of 5 · ${s.t}</div><h3>${s.h}</h3><p>${s.p}</p><div class="jui">${s.ui}</div>`};
$('jsteps').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;js=+b.id.slice(2);rJ();$('js'+js).focus()});
$('jsteps').addEventListener('keydown',e=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp'&&e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();js=(js+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:4))%5;rJ();$('js'+js).focus()});
rJ();

/* intelligence */
const I=[['Record & transcribe','Capture the whole conversation.','Every call is recorded and turned into a searchable transcript with an AI summary, in the lead\'s timeline.',`<div class="kv"><span>Summary</span><b>Wants B.Com, asked fees</b></div><div class="kv"><span>Duration</span><b>2m 41s</b></div><div class="kv"><span>Keywords</span><b>fees · visit · hostel</b></div>`],
['Analyze intent','Know who is ready to buy.','Intent detection, sentiment and buying signals turn each call into a priority, so reps call the right lead next.',`<div class="kv"><span>Intent</span><b>High</b></div><div class="meter"><i style="width:86%"></i></div><div class="kv"><span>Sentiment</span><b>Positive</b></div><div class="kv"><span>Lead priority</span><b>Top 10% today</b></div>`],
['Score & coach','Coach every rep on every call.','Calls are checked against your playbook. Managers get scores, moments to review and coaching suggestions.',`<div class="score"><svg class="ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="#e5e2da" stroke-width="4"/><circle cx="18" cy="18" r="15" fill="none" stroke="#1f9074" stroke-width="4" stroke-dasharray="79 95" transform="rotate(-90 18 18)" stroke-linecap="round"/><text x="18" y="21" text-anchor="middle" font-size="9" font-family="Outfit" fill="#141714">8.4</text></svg><div><b>Call score</b><br><span style="color:var(--stone);font-size:14px">Opening ✓ · Needs ✓ · Objection ✓ · Close: ask for date earlier</span></div></div>`],
['Follow up & sync','Keep the CRM true without typing.','After the call the lead updates itself, the next task is created and WhatsApp or SMS goes out. Zoho CRM can sync both ways.',`<div class="kv"><span>CRM fields</span><b>4 updated</b></div><div class="kv"><span>Task</span><b>Priya · Sat 13:00</b></div><div class="kv"><span>WhatsApp</span><b>Sent 21:44</b></div>`]];
let it=0;
const rI=()=>{$('itabs').innerHTML=I.map((t,i)=>`<button role="tab" id="it${i}" aria-selected="${i===it}">${t[0]}</button>`).join('');const t=I[it];$('ipanel').innerHTML=`<div><h3>${t[1]}</h3><p>${t[2]}</p><div class="flow"><span>Call</span><i>→</i><span>Recording</span><i>→</i><span>Transcript</span><i>→</i><span>Summary</span><i>→</i><span>Action</span></div></div><div class="ishot">${t[3]}</div>`};
$('itabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;it=+b.id.slice(2);rI();$('it'+it).focus()});rI();
const P=[['Engage',[['AI Voice Sales Agent','Calls and qualifies leads 24/7'],['Built-in Telephony','Numbers, click-to-call, recording'],['WhatsApp Business API','Templates and two-way chat']]],
['Understand',[['Conversation Intelligence','What was said, across every call'],['AI Transcription','Searchable text for each call'],['AI Summarization','The call in a few lines'],['Sentiment Analysis','How the lead felt'],['Intent Detection','Who is ready to buy']]],
['Improve',[['Call Scoring','Every call against your playbook'],['AI Sales Coach','Coaching suggestions for each rep'],['Convert Assist','Next best step on each lead']]],
['Manage',[['CRM','One pipeline for every lead'],['Lead Prioritization','Hot leads first'],['Sales Analytics','Reports and attribution'],['Integrations & APIs','REST, webhooks, Zoho, CSV']]]];
$('pillars').innerHTML=P.map(p=>`<div><h3>${p[0]}</h3><ul>${p[1].map(f=>`<li><b>${f[0]}</b>${f[1]}</li>`).join('')}</ul></div>`).join('');

/* receptionist */
const M=[['People answer',[[24,'p','Your team, all day']],'Your team is rung in order, or calls are shared evenly. No AI.'],
['AI after hours',[[9,'a','AI'],[10,'p','Your team'],[5,'a','AI']],'People answer in business hours. The AI answers outside them, so nobody hears a ringing phone.'],
['AI answers every call',[[24,'a','AI first, in the caller\'s language']],'The AI answers first, in the customer\'s language, then hands over to a person when needed.']];
let md=1;
const rM=()=>{$('modes').innerHTML=M.map((m,i)=>`<button type="button" id="md${i}" aria-pressed="${i===md}">${m[0]}</button>`).join('');$('bar').innerHTML=M[md][1].map(s=>`<i class="${s[1]}" style="flex:${s[0]}">${s[2]}</i>`).join('');$('modeinfo').textContent=M[md][2]};
$('modes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;md=+b.id.slice(2);rM();$('md'+md).focus()});rM();

/* industries */
const IN=[['Education',['Enquiry','Counselling call','Campus visit','Application','Enrolled'],'Course, intake, budget, scholarship interest'],
['Healthcare',['Enquiry','Consultation booked','Reminder sent','Patient visit'],'Treatment, preferred doctor, insurance, urgency'],
['Real estate',['Enquiry','Site visit','Negotiation','Booking'],'Budget, location, BHK, possession timeline'],
['Financial services',['Enquiry','Documents','Verification','Account opened'],'Product, income band, KYC status, branch']];
let ix=0;
const rIn=()=>{$('indtabs').innerHTML=IN.map((t,i)=>`<button role="tab" id="ix${i}" aria-selected="${i===ix}">${t[0]}</button>`).join('');$('stages').innerHTML=IN[ix][1].map(s=>`<div>${s}</div>`).join('');$('aif').innerHTML=`<b style="color:var(--ink)">AI fields filled on each call:</b> ${IN[ix][2]}. Example set-up; change anything.`};
$('indtabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ix=+b.id.slice(2);rIn();$('ix'+ix).focus()});rIn();

/* compare */
const CM=[['AI Voice Sales Agent','Not included'],['Multi-channel lead capture','Varies by plan'],['AI transcription & analysis','Usually an add-on'],['Call scoring & coaching','Usually a separate tool'],['Automated follow-ups','Varies by plan'],['Smart lead assignment','Varies by plan'],['WhatsApp Business API','Usually an add-on'],['Built-in telephony','Separate provider'],['Sales analytics','Included'],['Integrations & APIs','Varies by plan'],['Custom reports & attribution','Varies by plan'],['End-to-end automation','Rarely']];
$('cmp').innerHTML=CM.map(r=>`<tr><td>${r[0]}</td><td class="me">Included</td><td class="them">${r[1]}</td></tr>`).join('');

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
