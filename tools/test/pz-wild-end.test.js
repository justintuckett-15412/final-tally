// Phase 10: adding a wild to a run on the table, you pick the end (◀ as a 4 / as a 9 ▶). Tapping the group itself still adds it on the high end.
const {chromium,W,ok,done,BASE}=require('./link.js');
(async()=>{const b=await chromium.launch();const page=await b.newPage({viewport:{width:393,height:852}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1200);
  await page.evaluate(()=>{window.__htfast=1;SET.toursOff=true;switchGame('phase10');resetScores();PTX().play=1;S.players.forEach((q,i)=>{q.on=i<2;q.name=['Me','Bot'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});await W(1500);
  for(let i=0;i<4;i++){await page.evaluate(()=>{for(const b of document.querySelectorAll('.sheet-bg .btn.primary'))b.click()});await W(300)}
  const rig=()=>page.evaluate(()=>{const g=S.pzg,me=act()[0].id,bo=act()[1].id;g.turn=me;g.drew=true;g.ask=null;g.made[me]=true;g.made[bo]=true;
    g.lay[me]=[{t:'run',lo:5,c:['5r#1','6b#2','7g#3','8y#4']}];g.lay[bo]=g.lay[bo]||[];g.h[me]=['W#9','W#10','2r#11'];PZSEL=['W#9'];save();render()});
  await rig();await W(300);
  const a=await page.evaluate(()=>[...document.querySelectorAll('.pzends [data-a=pzphit]')].map(b=>b.dataset.end+':'+b.textContent.trim()));
  ok('Picking a Wild for a run on the table: ◀ as a 4 and as a 9 ▶',a.join('|')==='lo:◀ as a 4|hi:as a 9 ▶',a);
  await page.evaluate(()=>document.querySelector('.pzends [data-end=lo]').click());await W(400);
  const c=await page.evaluate(()=>{const g=S.pzg,me=act()[0].id,gr=g.lay[me][0];return {lo:gr.lo,show:pzShow(gr).join()}});
  ok('◀ puts it on the low end (counts as the 4)',c.lo===4&&c.show.startsWith('W#9,5r#1'),c);
  await page.evaluate(()=>{PZSEL=['W#10'];render()});await W(200);
  await page.evaluate(()=>document.querySelector('.pzends [data-end=hi]').click());await W(400);
  const d=await page.evaluate(()=>{const g=S.pzg,me=act()[0].id,gr=g.lay[me][0];return {lo:gr.lo,show:pzShow(gr).join()}});
  ok('as a 9 ▶ puts it on the high end',d.lo===4&&d.show.endsWith('8y#4,W#10'),d);
  // tapping the group itself = high end, like before
  await rig();await W(200);
  await page.evaluate(()=>document.querySelector('.fcgrp[data-a=pzphit]').click());await W(400);
  const e=await page.evaluate(()=>{const g=S.pzg,me=act()[0].id;return g.lay[me][0].lo});
  ok('Tapping the group itself still adds a Wild on the high end',e===5,e);
  ok('No page errors',!errs.length,errs);await done(b)})();
