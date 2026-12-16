// Quacks fortune Seasoned Perfectly: whites totaling exactly 7 moves the droplet, and the results say so.
const {chromium,W,BASE,ok,done}=require('./link.js');
(async()=>{const b=await chromium.launch();const page=await b.newPage({viewport:{width:400,height:860}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1200);
  await page.evaluate(()=>{window.__htfast=1;SET.toursOff=true;switchGame('quacks');resetScores();const X=QKX();X.play=1;S.players.forEach((q,i)=>{q.on=i<2;q.name=['Me','Bot A'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});
  await W(1500);
  const o=(await page.evaluate(()=>{const g=S.qpg;S.qkfc[g.r]='seasoned';const out={};out.cid2=qkCid(g.r);const me=g.ps[0],L=g.pl[me];out.ws=L.ws;out.drop0=L.drop;
    L.ws=7;L.ex=false;L.stop=true;g.pl[g.ps[1]].stop=true;try{qpEval(g)}catch(e){out.err=e.message}out.drop1=L.drop;const p=act()[0];out.B=qkB(p,g.r);out.log=(g.lg||[]).map(x=>x.t||x[0]||JSON.stringify(x)).slice(-6);return out}));ok('Seasoned fortune: whites exactly 7 moves the droplet 1, and it shows in the round results with the other droplet moves',o.B.drop===1&&/exactly 7/.test(o.B.notes.join())&&o.log.some(x=>/exactly 7/.test(x)),o);
  ok('No page errors',!errs.length,errs);await done(b)})();
