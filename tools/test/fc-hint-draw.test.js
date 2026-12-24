// Five Crowns hint / Hard bot: take the face-up card only when it helps (a book, a run, a near miss, or going out),
// otherwise suggest the deck. The hint says why.
const {chromium,W,ok,done,BASE}=require('./link.js');
(async()=>{const b=await chromium.launch();const page=await b.newPage({viewport:{width:393,height:852}});const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1200);
  await page.evaluate(()=>{window.__htfast=1;SET.toursOff=true;SET.hint='on';switchGame('crowns');resetScores();FCX().play=1;S.players.forEach((q,i)=>{q.on=i<2;q.name=['Me','Bot'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});await W(1500);
  const T=(k,hand,top)=>page.evaluate(([k,hand,top])=>{const g=S.qpg||S.fcg,me=act()[0].id;g.k=k;g.turn=me;g.drew=false;g.phase='play';g.out=null;g.h[me]=hand.map((c,i)=>c+'#t'+i);g.disc=['3D#d0',top+'#tt'];
    const t0=performance.now();const take=fcTakeTop(g,me,'hard');const ms=Math.round(performance.now()-t0);return {take,ms,why:fcTopWhy(g,me,take)}},[k,hand,top]);
  const cases={
    junk:await T(7,['9H','9C','KS','KD','QX','4D','8S'],'5X'),
    book:await T(7,['9H','9C','KS','QD','QX','4D','8S'],'9S'),
    run:await T(7,['8S','TS','KH','QD','JX','4D','5C'],'9S'),
    out:await T(3,['8S','9S','KH'],'TS'),
    wild:await T(7,['9H','9C','KS','KD','QX','4D','8S'],'7D'),
    big:await T(13,['3H','5C','8S','9D','TX','JH','QS','4D','6C','7X','9H','TS','KD'],'5H')};
  ok('A card that fits nothing: suggests the deck',!cases.junk.take&&/deck is a better bet/.test(cases.junk.why),cases.junk);
  ok('A card that makes a book: take it',cases.book.take&&/book/.test(cases.book.why),cases.book);
  ok('A card that fills a run (8, _, 10 of spades): take it',cases.run.take&&/run/.test(cases.run.why),cases.run);
  ok('A card that lets you go out: take it',cases.out.take&&/go out/.test(cases.out.why),cases.out);
  ok('A wild: take it',cases.wild.take&&/wild/.test(cases.wild.why),cases.wild);
  ok('Fast enough on the 13-card round (under 1.5 s here)',cases.big.ms<1500,cases.big);
  // the hint shows the reason on screen
  await page.evaluate(()=>{const g=S.fcg,me=act()[0].id;g.k=7;g.turn=me;g.drew=false;g.h[me]=['9H#a','9C#b','KS#c','KD#d','QX#e','4D#f','8S#g'];g.disc=['3D#d0','5X#tt'];save();render()});await W(300);
  await page.evaluate(()=>{const x=document.createElement('button');x.dataset.a='hint';x.hidden=true;document.body.appendChild(x);x.click();x.remove()});await W(500);
  const hx=await page.evaluate(()=>({t:HINT&&HINT.t,why:HINT&&HINT.why}));
  ok('💡 says “Draw from the deck” and why',/deck/i.test(hx.t||'')&&/better bet/.test(hx.why||''),hx);
  ok('No page errors',!errs.length,errs);await done(b)})();
