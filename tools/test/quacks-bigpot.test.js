// Quacks large pot (optional, per phone): your pot at 7 spaces a row, bigger chips and numbers, only up to the next empty row.
const {chromium,W,BASE,ok,done}=require('./link.js');
(async()=>{const b=await chromium.launch();const page=await b.newPage({viewport:{width:400,height:860}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1200);
  await page.evaluate(()=>{window.__htfast=1;SET.toursOff=true;switchGame('quacks');resetScores();const X=QKX();X.play=1;S.players.forEach((q,i)=>{q.on=i<3;q.name=['Me','Bot A','Bot B'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});
  for(let i=0;i<80;i++){const r=await page.evaluate(()=>{const g=S.qpg;if(g&&g.phase==='card'){qpSetCard(g,'');save();render()}const f=[...document.querySelectorAll('[data-a=qpfc]')].find(b=>b.offsetParent&&!b.disabled);if(f)f.click();const s=[...document.querySelectorAll('[data-a=qpseen]')].find(b=>b.offsetParent&&!b.disabled);if(s)s.click();return g&&g.phase==='brew'&&g.pl[act()[0].id].sf!==false});if(r)break;await W(150)}
  await W(1500);
  await page.evaluate(()=>{const g=S.qpg,id=act()[0].id,L=g.pl[id];['o1','g1','w1','w2','o1','w1'].forEach(k=>{const i=L.bag.findIndex(c=>c.startsWith(k+'#'));const c=i>=0?L.bag.splice(i,1)[0]:qpNew(k);qpPlace(g,id,c)});save();render()});await W(600);
  const before=await page.evaluate(()=>({n:document.querySelectorAll('.qpme .qppot .qpcell').length,w:Math.round(document.querySelector('.qpme .qppot .qpcell').getBoundingClientRect().width)}));
  await page.evaluate(()=>document.querySelector('[data-a="qpbigtg"]').click());await W(800);
  const info=await page.evaluate(()=>{const p=document.querySelector('.qpme .qppot');const c=p.querySelectorAll('.qpcell');return {big:p.classList.contains('big'),cells:c.length,w:Math.round(c[0].getBoundingClientRect().width),cols:getComputedStyle(p).gridTemplateColumns.split(' ').length,pot:S.qpg.pl[act()[0].id].pot.length,set:SET.qpbig}});
  await page.evaluate(()=>document.querySelector('[data-a="qpfocus"]').click());await W(800);const others=await page.evaluate(()=>[...document.querySelectorAll('.qpo .qppot')].every(p=>p.classList.contains('mini')&&!p.classList.contains('big')));await page.evaluate(()=>{document.querySelector('[data-a="qpfocus"]').click()});await W(400);await page.evaluate(()=>document.querySelector('[data-a="qpbigtg"]').click());await W(600);const back=await page.evaluate(()=>({big:!!document.querySelector('.qpme .qppot.big'),set:SET.qpbig}));
  ok('Large pot: tap 🔍 Large and your pot shows 7 spaces a row, with bigger spaces',info.big&&info.cols===7&&info.w>=before.w*1.3,{before,info});
  ok('Large pot: only up to the next empty row (whole rows, not the whole pot)',info.cells%7===0&&info.cells<before.n+14&&info.cells<54,info);
  ok('Large pot: everyone else’s pots stay small',others);
  ok('Large pot: tap 🔍 Normal to go back; remembered on this phone',!back.big&&back.set==='off',back);
  ok('No page errors',!errs.length,errs);await done(b)})();
