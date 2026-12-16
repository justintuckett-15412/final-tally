// Quacks on a slow connection: the fortune card's player table animates once, not again on every update from other phones.
const {chromium,W,BASE,ok,done}=require('./link.js');
(async()=>{const b=await chromium.launch();const page=await b.newPage({viewport:{width:400,height:860}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1200);
  await page.evaluate(()=>{window.__htfast=1;SET.toursOff=true;switchGame('quacks');resetScores();const X=QKX();X.play=1;S.players.forEach((q,i)=>{q.on=i<3;q.name=['Me','Bot A','Bot B'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});
  await W(1500);
  const a=await page.evaluate(()=>{const g=S.qpg;S.qkfc[g.r]='charity';g.pl[act()[0].id].sf=false;g.phase='brew';render();return [...document.querySelectorAll('.qpfct .qplmrow')].map(e=>e.style.animationDelay)});
  await W(1500);
  const c=await page.evaluate(()=>{render();return [...document.querySelectorAll('.qpfct .qplmrow')].map(e=>e.style.animationDelay)});
  ok('Fortune card table: rows slide in once, then a redraw (another phone tapping Ready) does not replay them',a.length>=3&&a[0]==='0ms'&&c.every(x=>parseInt(x)<=-400+240),{a,c});
  ok('No page errors',!errs.length,errs);await done(b)})();
