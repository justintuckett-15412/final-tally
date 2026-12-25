// Five Crowns, arranging your own groups: a wild sits in the gap it fills (8, wild, 10), and you can add cards to a group you already made.
const {chromium,W,ok,done,BASE}=require('./link.js');
(async()=>{const b=await chromium.launch();const page=await b.newPage({viewport:{width:393,height:852}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1200);
  await page.evaluate(()=>{window.__htfast=1;SET.toursOff=true;switchGame('crowns');resetScores();FCX().play=1;FCX().help=1;FCX().arr='self';S.players.forEach((q,i)=>{q.on=i<2;q.name=['Me','Bot'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});await W(1500);
  for(let i=0;i<4;i++){await page.evaluate(()=>{for(const b of document.querySelectorAll('.sheet-bg .btn.primary'))b.click()});await W(300)}
  const act=(a,i)=>page.evaluate(([a,i])=>{const x=document.createElement('button');x.dataset.a=a;if(i!=null)x.dataset.i=i;x.hidden=true;document.body.appendChild(x);x.click();x.remove()},[a,i]);
  await page.evaluate(()=>{const g=S.fcg,me=act()[0].id;g.k=13;g.turn=me;g.drew=true;FCARR[me]=[];g.h[me]=['KD#a','TH#b','8H#c','7H#d','7D#e','7S#f','JH#g','3H#h','4S#i','5X#j','QX#k','QD#l','8C#m','TD#n'];FCSEL=['KD#a','TH#b','8H#c'];save();render()});
  await act('fcpgroup');await W(300);
  const a=await page.evaluate(()=>{const g=S.fcg,me=act()[0].id;return {grp:FCARR[me][0],shown:[...document.querySelectorAll('.fcgrp:not(.loose)')][0]?.querySelectorAll('.fcgc > *').length}});
  ok('Making a run with a wild: it sits in the gap it fills (8, wild, 10)',a.grp&&a.grp.join()==='8H#c,KD#a,TH#b',a);
  // add the J of hearts to the run
  await page.evaluate(()=>{FCSEL=['JH#g'];render()});await W(200);
  const btn=await page.evaluate(()=>{const b=document.querySelector('[data-a=fcpadd]');return b?{i:b.dataset.i,t:b.textContent}:null});
  ok('Pick a card that fits a group: that group shows “＋ Add the picked card”',btn&&/Add the picked card/.test(btn.t),btn);
  await page.evaluate(()=>document.querySelector('[data-a=fcpadd]').click());await W(300);
  const c=await page.evaluate(()=>{const me=act()[0].id;return {grp:FCARR[me][0],sel:FCSEL.length}});
  ok('Tap it: the card joins the run in order, no need to break the group up',c.grp.join()==='8H#c,KD#a,TH#b,JH#g'&&c.sel===0,c);
  // a card that doesn't fit gets no add button
  await page.evaluate(()=>{FCSEL=['3H#h'];render()});await W(200);
  ok('A card that doesn’t fit: no add button',await page.evaluate(()=>!document.querySelector('[data-a=fcpadd]')));
  // book: add a 7 to a 7s book
  await page.evaluate(()=>{FCSEL=['7H#d','7D#e','7S#f'];render()});await act('fcpgroup');await W(200);
  await page.evaluate(()=>{const g=S.fcg,me=act()[0].id;g.h[me].push('7C#z');FCSEL=['7C#z'];render()});await W(200);
  await page.evaluate(()=>{const b=document.querySelector('[data-a=fcpadd]');if(b)b.click()});await W(300);
  const d=await page.evaluate(()=>{const me=act()[0].id;return FCARR[me].map(g=>g.join())});
  ok('Adding to a book works too',d.some(x=>x.split(',').length===4&&x.includes('7C#z')),d);
  ok('No page errors',!errs.length,errs);await done(b)})();
