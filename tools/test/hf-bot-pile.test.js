// Hand and Foot with bots: a pile style setting (Careful / Normal / Eager), and a bot teammate asks "Take the pile?" first,
// deciding itself after 10 seconds with no answer.
const {chromium,W,ok,done,BASE}=require('./link.js');
(async()=>{const b=await chromium.launch();const page=await b.newPage({viewport:{width:400,height:850}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1200);
  await page.evaluate(()=>{window.__htfast=1;SET.toursOff=true;switchGame('hf');resetScores();HX().play=1;HX().teams=true;const P=S.players;P.forEach((q,i)=>{q.on=i<4;q.name=['Me','Ann','Sparky','Bo'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});await W(1500);
  for(let t=0;t<40&&!(await page.evaluate(()=>!!S.hpg&&S.hpg.phase==='play'));t++)await W(250);
  const info=await page.evaluate(()=>{const g=S.hpg,me=act()[0].id;const mate=act().find(p=>p.id!==me&&hpSide(g,p.id)===hpSide(g,me));const foe=act().find(p=>hpSide(g,p.id)!==hpSide(g,me));return {mate:mate&&mate.id,foe:foe&&foe.id}});
  ok('Teams: I have a bot teammate',!!info.mate,info);
  // a pile the bot wants: lots of matches
  const rig=(pid)=>page.evaluate(pid=>{const g=S.hpg,side=hpSide(g,pid);g.turn=pid;g.drew=0;g.need=null;g.took=null;g.frozen=false;g.down[side]=true;delete g.pask;
    g.melds[side]=[{c:['8S#700','8D#701','8C#702']}];g.h[pid]=['9S#710','9D#711','5C#712','4H#713'];g.disc=['8H#720','8C#721','9C#722','8S#723','9H#724'];save();render()},pid);
  const wants=await page.evaluate(()=>{const g=S.hpg;return ['careful','normal','eager'].map(st=>{HX().bpile=st;return hpPileWorth(g,act()[1].id,'normal')})});
  await page.evaluate(()=>{HX().bpile='normal';save()});
  await rig(info.mate);await W(2500);
  const a=await page.evaluate(()=>({ask:!!S.hpg.pask,panel:!!document.querySelector('.hpask'),txt:(document.querySelector('.hpask')||{}).textContent||'',took:!!S.hpg.took,disc:S.hpg.disc.length}));
  ok('My bot teammate asks before taking the pile (and waits)',a.ask&&a.panel&&/wants to take the pile/.test(a.txt)&&!a.took&&a.disc===5,a);
  await page.evaluate(()=>document.querySelector('[data-a=hppask][data-k="0"]').click());await W(2500);
  const c=await page.evaluate(()=>({took:!!S.hpg.took,disc:S.hpg.disc.length,ask:!!S.hpg.pask,turn:S.hpg.turn}));
  ok('“Draw instead”: the bot leaves the pile and draws',!c.took&&c.disc>=5&&!c.ask,c);
  await rig(info.mate);await W(12500);
  const d=await page.evaluate(()=>({took:!!S.hpg.took||S.hpg.disc.length<5,ask:!!S.hpg.pask}));
  ok('No answer for 10 seconds: the bot decides for itself (takes it)',d.took&&!d.ask,d);
  await rig(info.foe);await W(2500);
  const e=await page.evaluate(()=>({ask:!!S.hpg.pask,panel:!!document.querySelector('.hpask'),took:S.hpg.disc.length<5}));
  ok('A bot on the other team never asks me',!e.ask&&!e.panel&&e.took,e);
  // pile style
  const thr=await page.evaluate(id=>{const g=S.hpg;const T=(disc)=>{g.disc=disc;const o={};['careful','normal','eager'].forEach(st=>{HX().bpile=st;o[st]=hpBotWants(g,id,'normal')});return o};
    const side=hpSide(g,id);g.down[side]=true;g.melds[side]=[{c:['8S#700','8D#701','8C#702']}];g.h[id]=['9S#710','9D#711','5C#712','4H#713'];
    const small=T(['5S#730','6D#731','8H#732']),mid=T(['9H#740','5S#741','8H#742']),big=T(['8H#720','8C#721','9C#722','8S#723','9H#724']);HX().bpile='normal';return {small,mid,big}},info.mate);
  ok('Pile style: a weak pile only Eager takes, a fair one Normal and Eager, a great one all three',thr.small.eager&&!thr.small.normal&&!thr.small.careful&&thr.mid.normal&&thr.mid.eager&&!thr.mid.careful&&thr.big.careful,thr);
  await page.evaluate(()=>{S.screen='map';render()});await W(300);
  const f=await page.evaluate(()=>({seg:[...document.querySelectorAll('[data-a=hfset][data-k=bpile]')].map(x=>x.textContent).join(),ask:!!document.querySelector('[data-a=hftg][data-k=bask]')}));
  ok('Game options: bot pile style and the teammate-asks switch',f.seg==='Careful,Normal,Eager'&&f.ask,f);
  // one shared phone, 2 people, each with a bot partner: the card names the right person
  await page.evaluate(()=>{switchGame('hf');resetScores();HX().play=1;HX().teams=true;const P=S.players;P.forEach((q,i)=>{q.on=i<4;q.name=['Me','Ann','Sparky','Bo'][i]||'';if(i>=2)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});await W(1500);
  for(let t=0;t<40&&!(await page.evaluate(()=>!!S.hpg&&S.hpg.phase==='play'));t++)await W(250);
  const sp=await page.evaluate(()=>{const g=S.hpg,H=act().filter(p=>!p.bot);return H.map(h=>({h:h.name,bot:(act().find(p=>p.bot&&hpSide(g,p.id)===hpSide(g,h.id))||{}).id}))});
  const res=[];
  for(const x of sp){if(!x.bot)continue;await rig(x.bot);await W(2500);
    res.push(await page.evaluate(()=>({txt:(document.querySelector('.hpask')||{}).textContent||''})));
    await page.evaluate(()=>{const b=document.querySelector('[data-a=hppask][data-k="0"]');if(b)b.click()});await W(2500);
    res[res.length-1].after=await page.evaluate(()=>({ask:!!S.hpg.pask,took:!!S.hpg.took}))}
  ok('Shared phone, two people with bot partners: each bot asks its own teammate by name, and the answer counts',sp.filter(x=>x.bot).length===2&&res.length===2&&res.every((r,i)=>r.txt.includes(sp.filter(x=>x.bot)[i].h+',')&&!r.after.ask&&!r.after.took),{sp,res});
  ok('No page errors',!errs.length,errs);await done(b)})();
