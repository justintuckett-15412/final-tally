// Hand and Foot: taking the pile needs two natural cards matching the top card (usual rule).
// House rule (off by default): a natural + a wild can take it. The red tag says exactly what's missing.
const {chromium,W,ok,done,BASE}=require('./link.js');
(async()=>{const b=await chromium.launch();const page=await b.newPage({viewport:{width:400,height:850}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1200);
  await page.evaluate(()=>{window.__htfast=1;SET.toursOff=true;switchGame('hf');resetScores();HX().play=1;const P=S.players;P.forEach((q,i)=>{q.on=i<2;q.name=['Me','Bot'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});await W(1500);
  for(let t=0;t<40&&!(await page.evaluate(()=>!!document.querySelector('[data-a=hppdeck]')));t++)await W(250);
  const set=(down)=>page.evaluate(down=>{const g=S.hpg,me=act()[0].id,side=hpSide(g,me);g.turn=me;g.drew=0;g.need=null;g.took=null;g.frozen=false;g.down[side]=down;
    g.melds[side]=down?[{c:['7S#800','7D#801','7C#802']}]:[];g.h[me]=['6S#900','2C#901','9H#902'];g.disc=['4C#903','6D#904'];save();render()},down);
  await set(true);
  const a=await page.evaluate(()=>{const g=S.hpg,me=act()[0].id;return {def:HX().pk1w,ok:hpTakeOk(g,me),tag:(document.querySelector('.uxwhy')||{}).textContent||''}});
  ok('Usual rule (default): a 6 and a wild can’t take a 6',a.def===false&&!a.ok,a);
  ok('The red tag says what’s missing: two natural 6s',/two natural 6s/.test(a.tag),a.tag);
  await page.evaluate(()=>{HX().pk1w=true;save()});await set(true);
  const c=await page.evaluate(()=>{const g=S.hpg,me=act()[0].id;const can=hpTakeOk(g,me);const took=hpTake(g,me);return {can,took,h:g.h[me].length,need:g.need}});
  ok('House rule on: a natural 6 + a wild takes the 6',c.can&&c.took&&c.need==='6D#904'&&c.h===5,c);
  await set(false);
  const d=await page.evaluate(()=>{const g=S.hpg,me=act()[0].id;return {can:hpTakeOk(g,me),tag:hpTakeWhy(g,me,hpTop(g))}});
  ok('House rule on, first meld: still has to reach the meld minimum',!d.can&&/points|natural/.test(d.tag),d);
  await page.evaluate(()=>{S.screen='map';render()});await W(300);
  const e=await page.evaluate(()=>{const t=[...document.querySelectorAll('.prow')].find(r=>/natural \+ a wild/.test(r.textContent));return {there:!!t,usual:!!document.querySelector('[data-a=ureset]')}});
  ok('The house rule is a switch in the game options, with Back to our usual rules',e.there&&e.usual,e);
  await page.evaluate(()=>{const x=document.querySelector('[data-a=ureset]');x.click()});await W(200);await page.evaluate(()=>{const x=document.querySelector('[data-a=ureset]');if(x)x.click()});await W(300);
  ok('Back to our usual rules turns it off',await page.evaluate(()=>HX().pk1w===false));
  ok('No page errors',!errs.length,errs);await done(b)})();
