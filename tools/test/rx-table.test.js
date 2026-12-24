// The 😀 reaction picker on the felt card table is drawn above the side seats and the red tags (it was hidden behind them).
const {chromium,W,BASE,ok,done}=require('./link.js');
(async()=>{const b=await chromium.launch();const page=await b.newPage({viewport:{width:393,height:852},deviceScaleFactor:2});const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1200);
  await page.evaluate(()=>{window.__htfast=1;SET.toursOff=true;switchGame('crowns');resetScores();FCX().play=1;S.players.forEach((q,i)=>{q.on=i<4;q.name=['Me','Turbo','Card','Doodle'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});await W(2500);
  for(let i=0;i<4;i++){await page.evaluate(()=>{const b=document.querySelector('.sheet-bg .btn.primary,.sheet-bg .btn');if(b)b.click()});await W(400)}
  await page.evaluate(()=>{const t=document.querySelector('.kttable');t.scrollIntoView({block:'center'});document.querySelector('[data-a=rxopen]').click()});await W(600);
  const info=await page.evaluate(()=>{const p=document.querySelector('.rxfloat');if(!p)return 'no picker';const r=p.getBoundingClientRect();const pts=[...p.querySelectorAll('button')].map(bt=>{const q=bt.getBoundingClientRect();const el=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return bt.contains(el)||el===bt});return {inTable:!!p.closest('.kttable'),r:[r.left,r.top,r.width].map(Math.round),clickable:pts}});
  ok('Card table: the emoji picker sits on top of the seats and tags, every emoji tappable',info&&info.inTable&&info.clickable.length===6&&info.clickable.every(Boolean),info);
  ok('No page errors',!errs.length,errs);await done(b)})();
