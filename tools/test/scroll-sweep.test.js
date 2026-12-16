// Every game: scroll each box on the first play screen, redraw, and check nothing jumps back (up-and-down and sideways).
const {chromium,W,BASE,ok,done}=require('./link.js');
const ACTS=(process.env.ACTS||'bdstart bgstart ccstart cfstart cistart ckstart cnstart cpstart dnstart dwstart fcstart gpstart hfstart htstart mtstart nrstart ohstart ptstart qpstart rcstart rgstart rkstart sastart sbstart sdstart sgstart tgstart tqstart trstart tsstart unstart uwstart wpstart wtstart wzstart yzstart').split(' ');
(async()=>{const b=await chromium.launch();const res={};
 for(const a of ACTS){const ctx=await b.newContext({viewport:{width:400,height:560}});const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));
  try{await page.goto(BASE);await W(1000);
  await page.evaluate(a=>{window.__htfast=1;SET.toursOff=true;const c=(x,k)=>{const bt=document.createElement('button');bt.dataset.a=x;if(k!=null)bt.dataset.k=k;bt.hidden=true;document.body.appendChild(bt);bt.click();bt.remove()};c(a,'1');
    S.players.forEach((p,i)=>{p.on=i<3;p.name=['Me','Bob','Cy'][i]||p.name||'';if(i)p.bot='normal';else delete p.bot});save();c('start')},a);
  await W(2500);
  // also click through any first-screen "ready/seen" buttons once
  const out=await page.evaluate(async()=>{const sc=[...document.querySelectorAll('body *')].filter(el=>{const cs=getComputedStyle(el);return (/(auto|scroll)/.test(cs.overflowY)&&el.scrollHeight>el.clientHeight+30)||(/(auto|scroll)/.test(cs.overflowX)&&el.scrollWidth>el.clientWidth+30)});
    const path=el=>{const p=[];let e=el;for(let i=0;i<3&&e&&e!==document.body;i++){p.unshift(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+[...e.classList].slice(0,2).map(c=>'.'+c).join(''));e=e.parentElement}return p.join(' > ')};
    const rec=sc.map(el=>{const y=el.scrollHeight>el.clientHeight+30&&/(auto|scroll)/.test(getComputedStyle(el).overflowY),x=!y;if(y)el.scrollTop=Math.round((el.scrollHeight-el.clientHeight)/2);else el.scrollLeft=Math.round((el.scrollWidth-el.clientWidth)/2);return {p:path(el),y,want:y?el.scrollTop:el.scrollLeft}});
    await new Promise(r=>setTimeout(r,80));render();await new Promise(r=>setTimeout(r,250));
    const now=[...document.querySelectorAll('body *')];const bad=[];
    rec.forEach(r=>{const el=now.find(e=>path(e)===r.p&&((r.y&&e.scrollHeight>e.clientHeight+30)||(!r.y&&e.scrollWidth>e.clientWidth+30)));const got=el?(r.y?el.scrollTop:el.scrollLeft):null;if(got===null||Math.abs(got-r.want)>3)bad.push({p:r.p,y:r.y,want:r.want,got})});
    return {screen:S.screen,game:S.game,n:rec.length,bad}});
  res[a]=out;if(errs.length)res[a].errs=errs.slice(0,2)}catch(e){res[a]={err:e.message.slice(0,150)}}
  await ctx.close()}
 for(const a of ACTS){const r=res[a];ok(`${a.replace('start','')}: scroll boxes keep their place when the screen redraws`,r&&!r.err&&!r.bad.length&&!r.errs,r)}
 await done(b)})();
