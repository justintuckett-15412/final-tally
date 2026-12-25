// The 💡 hint explains its draw advice in Phase 10, Golf, Skyjo and Gnoming A Round (like Five Crowns).
const {chromium,W,ok,done,BASE}=require('./link.js');
const GAMES=[['phase10','PTX','pzg'],['golf','GFX','gpg'],['skyjo','SKX','gpg'],['gnome','GNX','gpg']];
(async()=>{const b=await chromium.launch();
 for(const [gm,X,key] of GAMES){const ctx=await b.newContext({viewport:{width:393,height:852}});const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.goto(BASE);await W(1000);
  await page.evaluate(([gm,X])=>{window.__htfast=1;SET.toursOff=true;SET.hint='on';switchGame(gm);resetScores();eval(X+'()').play=1;S.players.forEach((q,i)=>{q.on=i<2;q.name=['Me','Bot'][i]||'';if(i)q.bot='normal';else delete q.bot});save();
    const x=document.createElement('button');x.dataset.a='start';x.hidden=true;document.body.appendChild(x);x.click();x.remove()},[gm,X]);await W(1500);
  const seen=[];
  for(let t=0;t<90&&seen.length<3;t++){
    const r=await page.evaluate(()=>{for(const b of document.querySelectorAll('.sheet-bg .btn.primary'))b.click();
      const g=S.pzg||S.gpg,me=act()[0].id;if(!g)return null;
      if(g.phase==='flip'&&g.need&&g.need[me]>0){gpBotFlips(g,{id:me,bot:'hard'});gpStartIfReady(g);save();render();return null}
      if(g.turn!==me||g.drew||g.hold||g.flip===me||g.pass===me||g.bounce)return null;
      hintShow();const h=HINT;if(!h)return null;
      const draw=/discard pile|from the deck/i.test(h.t||'');if(!draw)return null;
      const out={t:h.t,why:h.why||''};
      // then actually draw from the deck so the game moves on
      const d=document.querySelector('[data-a=pzpdeck],[data-a=gppdeck],[data-a=gpndeck],[data-a$=deck]');if(d)d.click();return out});
    if(r&&!seen.find(x=>x.t===r.t&&x.why===r.why))seen.push(r);await W(500)}
  const good=seen.length&&seen.every(x=>x.why&&(/deck/i.test(x.t)?/(deck|better|Skip)/i.test(x.why):!/better bet/.test(x.why)));
  if(gm==='gnome'){const two=await page.evaluate(()=>{const g=S.gpg,me=act()[0].id;g.dps=g.dps||[[],[]];[0,1].forEach(k=>{g.dps[k]=g.dps[k]||[];if(!g.dps[k].length&&g.deck&&g.deck.length)g.dps[k].push(g.deck.pop())});const a=gpTopK(g,0),b=gpTopK(g,1);if(!a||!b)return 'no piles:'+JSON.stringify(g.dps).slice(0,80);return gpTopWhy(g,me,[a,b],false)});
    ok('gnome: with two face-up piles, the deck advice mentions both cards',/Neither the .+ nor the |would save about .+ and the /.test(two),two)}
  ok(`${gm}: the draw hint says why, and the reason matches the advice`,good,seen);
  ok(`${gm}: no page errors`,!errs.length,errs.slice(0,2));await ctx.close()}
 await done(b)})();
