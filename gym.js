// The quote gym: learning quotes by recalling them. One set at a time, four new quotes a round, and missed quotes return sooner than known ones.
// Sets (the part of the address after #gym-): a book or poem id; or one or more essays of a book, as <book>-<essay>+<essay>, where an essay can end in -1 to -4 for one paragraph; or pair-<id> for two poems.
// Essays and pairs are taught a paragraph at a time. #gym-all-<set> tests every quote in the set at once. #gym-choose-<book or poems> opens the gym at that book.
// Progress: Store.data.gym = {quoteId:{b:box 1-5, d:day it is next due}}. A quote enters box 1 the first time it is recalled.
const Gym=(()=>{
const GAP=[0,1,3,7,16,35], today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)], mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const st=id=>(Store.data.gym||{})[id], put=(id,ok)=>{const o=st(id),b=ok?Math.min(5,(o?.b||0)+1):1;Store.save('gym',{[id]:{b,d:today()+(ok?GAP[b]:0)}});};
const words=t=>t.replace(/\*\*/g,'').replace(/ \/ /g,' ').split(/\s+/).filter(Boolean), norm=w=>w.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9']/g,'').replace(/^'+|'+$/g,'').replace(/pp'd$/,'pped');
const wb=t=>inline(t).replace(/<b>(.+?)<\/b>/g,'<mark>$1</mark>'), clue=e=>words(e.plain).map(w=>{const m=w.match(/[A-Za-z0-9]/);return m?w.slice(0,m.index+1)+'<u>'+'_'.repeat(Math.max(1,w.slice(m.index+1).replace(/[^A-Za-z0-9]/g,'').length))+'</u>':w;}).join(' ');
const who=e=>e.s?`${e.s}`:`${TEXTS[e.text].name}, ${TEXTS[e.text].by}: ${e.where}`;
const isBook=e=>TEXTS[e.text].book, used=e=>Plans.uses[e.id]||[], pickOf=id=>id.includes('/')||BOOKS[id]?Plans.quotesOf(id):BANK.filter(e=>e.text===id);
let pickBook='mice', chosen=new Set(), origin='';
// A set from the address: {id, name, L quotes, groups (the quotes of each paragraph, in order), P [essay, paragraph or null], book, home (the page to go back to)}
function setOf(id){
 if(!id) return {id,name:'Today’s review',L:BANK,P:[]};
 let m=id.match(/^pair-(.+)$/); if(m){ const p=Pairs.L.find(p=>p.id===m[1]); if(!p) return null; const groups=p.pts.map(x=>[...x.A,...x.B]); return {id,name:Pairs.name(p),L:groups.flat(),groups,P:[],home:'pair-'+p.id}; }
 m=id.match(/^(mice|inspector|macbeth)-(.+)$/); if(m&&BOOKS[m[1]]){ const P=m[2].split('+').map(x=>{const a=Plans.ps[m[1]+'/'+x];if(a)return [a,null];const k=x.match(/^(.+)-([1-4])$/),b=k&&Plans.ps[m[1]+'/'+k[1]];return b?[b,k[2]-1]:null;}); if(P.every(Boolean)){
  const one=P.length===1, [p,i]=P[0], seen=new Set(), groups=P.flatMap(([p,i])=>p.paras.filter((x,j)=>i===null||i===j)).filter(x=>!seen.has(x.key)&&seen.add(x.key)).map(x=>x.quotes.map(u=>u.e));
  return {id,name:one?p.name+(i===null?'':`, paragraph ${i+1}`):P.length<4?P.map(x=>x[0].name).join(' + '):`${P.length} essays`,L:[...new Set(groups.flat())],groups,P,book:m[1],home:one?Plans.url(p)+(i===null?'':'-'+(i+1)):''}; } }
 return TEXTS[id]?{id,name:TEXTS[id].name,L:pickOf(id),P:[],book:BOOKS[id]?id:null,home:'gym'}:null; }
const sets=()=>[...Object.keys(BOOKS),...POEMS.map(p=>p[0])].map(id=>({id,L:pickOf(id)})).filter(s=>s.L.length);
const due=L=>L.filter(e=>{const s=st(e.id);return s&&s.d<=today();}), fresh=L=>[...L.filter(e=>!st(e.id)&&e.core),...L.filter(e=>!st(e.id)&&!e.core)], solid=L=>L.filter(e=>(st(e.id)?.b||0)>=3).length;
const meter=L=>{const n=[0,0,0];L.forEach(e=>{const b=st(e.id)?.b||0;n[b>=3?0:b?1:2]++;});return `<span class="gm" role="img" aria-label="${n[0]} known well, ${n[1]} being learnt, ${n[2]} new"><i class="a" style="width:${n[0]/L.length*100}%"></i><i class="b" style="width:${n[1]/L.length*100}%"></i></span>`;};
const say=()=>!!Store.data.prefs.sayit;

function home(app){
 const S=sets(), D=due(BANK), bk=BOOKS[pickBook]?pickBook:'', opt=bk?Plans.all(bk).map(p=>({k:p.id,id:`${bk}-${p.id}`,n:p.name,c:p.kind})):Pairs.L.map(p=>({k:p.id,id:'pair-'+p.id,n:Pairs.name(p),c:'p'})),
  opts=c=>`<div class="gl drl">${opt.filter(o=>o.c===c).map(o=>{const L=setOf(o.id).L,a=solid(L);return `<button class="gs2" data-k="${o.k}" aria-pressed="${chosen.has(o.k)}"><b>${o.n}</b>${meter(L)}<small>${a} of ${L.length} quotes known well</small></button>`;}).join('')}</div>`, row=s=>{const d=due(s.L).length,f=fresh(s.L).length;return `<button class="gs" data-t="${s.id}"><b>${TEXTS[s.id].name}</b>${meter(s.L)}<small>${solid(s.L)} of ${s.L.length} known well${d?` · <strong>${d} to review today</strong>`:''}${!d&&!f?' · all learnt for now':''}</small></button>`;};
 app.innerHTML=`<div class="band"><div><h1>Quote gym</h1><p>Choose an essay, and learn its quotes a few at a time. You bring each quote back from memory, because that is what makes it stick.</p>${D.length?`<p class="next"><button id="gd">Review today’s ${D.length} quote${D.length>1?'s':''}</button></p>`:''}</div></div>
 <div class="wrap gym"><ol class="chain"><li><b>Meet</b> a few quotes</li><li><b>Fill</b> the key words</li><li><b>Recall</b> the whole quote</li><li><b>Place</b> it: which point, which essay</li></ol>
 <h2 id="drill">Drill your essays</h2><p class="gn">Choose what you are revising. The gym will use only the quotes in it.</p><div class="pick" id="gbk" role="group" aria-label="Book">${[...Object.keys(BOOKS),''].map(b=>`<button data-b="${b}" aria-pressed="${b===bk}">${b?BOOKS[b][0]:'Poems'}</button>`).join('')}</div>
 ${bk?`<h3>Characters</h3>${opts('c')}<h3>Themes</h3>${opts('t')}`:`<h3>Pairs of poems</h3>${opts('p')}`}<div class="gbar" id="gbar" aria-live="polite"></div>
 <h2>Or a whole book</h2><p class="gn">This is every quote in the book, so it takes weeks and not days. Leave it until you know a few essays.</p><div class="gl">${S.filter(s=>TEXTS[s.id].book).map(row).join('')}</div>
 <h2>Or one poem</h2><p class="gn">You are given a clean copy of the poems in the exam. Practise these so that you know which words to choose and what to say about them.</p><div class="gl">${S.filter(s=>!TEXTS[s.id].book).map(row).join('')}</div>
 <details class="how"><summary>How it decides what to show you</summary><p>A quote you remember comes back after 1 day, then 3, 7, 16 and 35. If you miss it, it comes back in the same round and again the next time you practise. An essay is taught one paragraph at a time. If you choose a whole book, the “Use first” quote of every paragraph comes first.</p></details></div>`;
 $$('.gs').forEach(b=>b.onclick=()=>round(app,b.dataset.t)); if($('#gd')) $('#gd').onclick=()=>round(app,'');
 const bar=()=>{ const C=opt.filter(o=>chosen.has(o.k)), el=$('#gbar'); el.classList.toggle('on',!!C.length); if(!C.length){ el.innerHTML=`<p>Nothing chosen yet. Press ${bk?'one or more essays':'a pair'} above.</p>`; return; }
  const id=bk?`${bk}-${C.map(o=>o.k).join('+')}`:C[0].id, s=setOf(id), left=s.L.filter(e=>!st(e.id)).length; el.innerHTML=`<p><b>${s.name}</b><br>${s.L.length} quotes${left?`, ${left} new`:', all met'}</p><div class="ctl"><a class="golink solid" href="#gym-${id}">${left?'Learn a paragraph':'Practise the weakest'}</a><a class="golink" href="#gym-all-${id}">Test me on all ${s.L.length}</a></div>`;
  $$('a',el).forEach(a=>a.onclick=()=>{origin='gym-choose-'+(bk||'poems');}); };
 $('#gbk').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;pickBook=b.dataset.b||'poems';chosen=new Set();const y=scrollY;home(app);scrollTo(0,y);$(`#gbk [data-b="${b.dataset.b}"]`).focus({preventScroll:true});};
 $$('.gs2').forEach(b=>b.onclick=()=>{const k=b.dataset.k,on=chosen.has(k);if(!bk)chosen.clear();on?chosen.delete(k):chosen.add(k);$$('.gs2').forEach(x=>x.setAttribute('aria-pressed',chosen.has(x.dataset.k)));bar();}); bar();
}
// One round: steps are {k:'meet'|'fill'|'recall'|'which'|'use', e}. Missed steps go back into the queue.
function round(app,id,all){
 const set=setOf(id); if(!set) return home(app);
 const {name,L,P:E}=set, tid=set.book, teach=set.groups?.map(g=>g.filter(e=>!st(e.id))).find(g=>g.length), D=all?[]:mix(due(L)).slice(0,id?6:12), N=!all&&id&&D.length<6?(set.groups?teach||[]:(BOOKS[id]?L.filter(e=>!st(e.id)):fresh(L)).slice(0,4)):[], P=N.filter(e=>used(e).length), R=D.filter(e=>used(e).length), inSet=u=>E.some(([p,i])=>p===u.p&&(i===null||i===u.i));
 let q=[], total, done=0, miss=new Set(), seen=[...N,...D];
 if(all){ seen=mix(L); q=seen.map(e=>({k:'recall',e,drill:true})); }
 else if(!seen.length){ seen=mix(L.filter(e=>st(e.id))).sort((a,b)=>st(a.id).b-st(b.id).b).slice(0,6); q=mix(seen).map(e=>({k:'recall',e,extra:true})); }
 else { for(let i=0;i<N.length;i+=2){const p=N.slice(i,i+2);q.push(...p.map(e=>({k:'meet',e})),...p.map(e=>({k:'fill',e})));} q.push(...mix(N).map(e=>({k:'recall',e,hint:true})),...D.map(e=>({k:'recall',e})),...mix(N).map(e=>({k:isBook(e)?'point':'which',e})),...mix(P).map(e=>({k:'essay',e})),...mix(R).slice(0,4).map((e,i)=>({k:i%2?'essay':'point',e}))); }
 const U=tid?paraQ(E,tid,seen):null; if(U) q.push({k:'use',u:U}); total=q.length;
 const frame=(h,body)=>{app.innerHTML=`<div class="wrap gym run"><div class="grt"><button id="gx">Stop</button><div class="track"><i style="width:${done/total*100}%"></i></div><span>${name}</span></div><p class="cue">${h}</p>${body}</div>`;$('#gx').onclick=()=>leave();scrollTo(0,0);};
 const next=(ok=true)=>{const s=q.shift();if(ok)done++;else q.splice(Math.min(3,q.length),0,{...s,again:true,hint:true});q.length?step():end();};
 const leave=()=>{const to=origin||set.home||'gym';origin='';if(location.hash!=='#'+to)location.hash=to;else home(app);};
 const after=(ok,html)=>{$('#gf').innerHTML=`${html}<button class="main" id="gn">Next</button>`;$('#gn').onclick=()=>next(ok);$('#gn').focus({preventScroll:true});$('#gn').scrollIntoView({block:'nearest'});};
 const fits=e=>isBook(e)?`<div class="fits"><b>Use it to prove:</b><ul>${used(e).map(u=>`<li><a href="#${Plans.url(u.p)}-${u.i+1}">${u.p.name}</a>: ${u.p.kind==='c'?u.p.paras[u.i].point:`paragraph ${u.i+1}`}</li>`).join('')}</ul></div>`:'';
 const zoom=e=>e.text==='mice'?`<p><b>Link:</b> ${inline(e.l)}</p><p><b>Context:</b> ${inline(e.m)}</p>`:`${e.z?`<p><b>Zoom in:</b> ${inline(e.z.replace(/^([^:]+):/,'“$1”:'))}</p>`:''}<p><b>Method:</b> ${inline(e.m)}</p>`, tags=e=>`<p class="gt">${[...e.chars,...e.themes.map(t=>THEMES[t])].map(t=>`<span>${t}</span>`).join('')}</p>`;
 const step=()=>{const s=q[0],e=s.e;
  if(s.k==='meet'){ frame('New quote. Say it out loud once',`<blockquote>“${wb(e.t)}”</blockquote><p class="gw">${who(e)}</p><div class="gp"><b>It proves that…</b><p>${inline(e.p)}</p></div>${zoom(e)}${used(e).length?fits(e):tags(e)}<div class="ctl"><button class="main" id="gn">Got it, hide it</button></div>`); $('#gn').onclick=()=>next(); $('#gn').focus({preventScroll:true}); }
  else if(s.k==='fill'){ // tap the missing key words into place
   const W=words(e.t.replace(/\*\*(.+?)\*\*/g,(m,x)=>x.split(' ').map(w=>w==='/'?w:'§'+w).join(' '))), gaps=W.map((w,i)=>[w,i]).filter(([w])=>w[0]==='§').map(([w,i])=>[w.slice(1),i]), used=new Set(gaps.map(g=>norm(g[0])));
   const other=mix([...new Set(L.filter(x=>x!==e&&x.text===e.text).flatMap(x=>words(x.plain)).map(w=>w.replace(/[^\w’'-]/g,'')).filter(w=>w.length>3&&!used.has(norm(w))))]).slice(0,Math.max(2,5-gaps.length)); let at=0, slips=0;
   const draw=()=>{const g=gaps.map(x=>x[1]);$('#gb').innerHTML=W.map((w,i)=>{const k=g.indexOf(i);return k<0?w:k<at?`<mark>${w.slice(1)}</mark>`:`<span class="gap${k===at?' on':''}">${'&nbsp;'.repeat(9)}</span>`;}).join(' ');};
   frame('Fill the gaps in order',`<blockquote id="gb"></blockquote><p class="gw">${who(e)}</p><p class="gpt">${inline(e.p)}</p><div class="chips">${mix([...gaps.map(g=>g[0].replace(/[.,;:!?]$/,'')),...other]).map(w=>`<button>${w}</button>`).join('')}</div><div id="gf" aria-live="polite"></div>`); draw();
   $('.chips').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled||at>=gaps.length)return;if(norm(b.textContent)===norm(gaps[at][0])){b.disabled=true;b.classList.add('ok');at++;draw();if(at===gaps.length)after(slips<2,`<p class="why"><span class="good">That’s it.</span> Now say the whole quote without looking.</p>`);}else{slips++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500);}}; }
  else if(s.k==='recall'){ let hint=!!s.hint;
   frame(s.again?'Try that one again':hint?'Now the whole quote, from its first letters':'From memory',`<div class="gp"><b>You want to prove that…</b><p>${inline(e.p)}</p></div><p class="gw">${who(e)}</p><p class="clue" id="gc">${hint?clue(e):''}</p><form id="gq">${say()?'':`<input id="gi" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type the quote" aria-label="Type the quote">`}<div class="ctl"><button class="main">${say()?'I’ve said it. Show me':'Check'}</button>${hint?'':'<button type="button" id="gh">First letters</button>'}<button type="button" id="gg">I don’t know</button></div></form><div id="gf" aria-live="polite"></div><label class="flip"><input type="checkbox" id="gy"${say()?' checked':''}> <span>Say quotes instead of typing them</span></label>`);
   if($('#gi')) $('#gi').focus({preventScroll:true}); if($('#gh')) $('#gh').onclick=()=>{hint=true;$('#gc').innerHTML=clue(e);$('#gh').hidden=true;$('#gi')?.focus();};
   $('#gy').onchange=ev=>{Store.save('prefs',{sayit:ev.target.checked});step();};
   const full=`<blockquote>“${wb(e.t)}”</blockquote>${zoom(e)}`, mark=ok=>{if(!ok)miss.add(e.id);const o=st(e.id);if(!s.extra&&!(s.drill&&ok&&o&&o.d>today()))if(ok?!miss.has(e.id):true)put(e.id,ok);}, lock=()=>{$('#gq').hidden=true;$('.flip').hidden=true;$('#gc').innerHTML='';};
   $('#gg').onclick=()=>{lock();mark(false);after(false,`<p class="why"><span class="miss">No problem.</span> Read it aloud. It comes back in a moment.</p>${full}`);};
   $('#gq').onsubmit=ev=>{ev.preventDefault();
    if(say()){lock();$('#gf').innerHTML=`${full}<div class="ctl"><button class="main" id="gyes">I had it</button><button id="gno">Not quite</button></div>`;$('#gyes').onclick=()=>{mark(true);next();};$('#gno').onclick=()=>{mark(false);next(false);};$('#gyes').focus({preventScroll:true});return;}
    const got=$('#gi').value.trim(); if(!got) return; const {n,html}=diff(e.plain,got), W=words(e.plain).length, ok=n===W, near=!ok&&n/W>=.7; lock(); mark(ok||near&&W>4);
    after(ok||near&&W>4,`<p class="why"><span class="${ok||near?'good':'miss'}">${ok?'Word perfect.':near?'Nearly.':'Not yet.'}</span> ${ok?'':'The words you missed are underlined.'}</p>${ok?full:`<blockquote>“${html}”</blockquote>${zoom(e)}`}`);}; }
  else if(s.k==='point'){ const c=used(e), u=mix(c.filter(inSet))[0]||mix(c)[0], a=u.p;
   frame('Which point does it prove?',`<p class="gw">You are writing about <b>${a.name}</b>. Which paragraph would you put this quote in?</p><blockquote>“${e.plain.replace(/ \/ /g,' ')}”</blockquote><div class="opts">${a.paras.map((x,i)=>`<button data-i="${i}"><small>${a.kind==='c'?x.ask:x.char.name}</small>${x.point}</button>`).join('')}</div><div id="gf" aria-live="polite"></div>`);
   $('.opts').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const ok=+b.dataset.i===u.i;$$('.opts button').forEach(x=>{x.disabled=true;if(+x.dataset.i===u.i)x.classList.add('right');});if(!ok)b.classList.add('wrong');after(ok,`<p class="why"><span class="${ok?'good':'miss'}">${ok?'Yes.':'Not this one.'}</span> ${inline(u.x)}</p>`);}; }
  else if(s.k==='essay'){ const c=used(e), u=mix(c)[0], no=mix(Object.values(Plans.ps).filter(p=>p.book===e.text&&!c.some(x=>x.p===p)&&!e.chars.includes(p.name))).slice(0,3), O=mix([u.p,...no]);
   frame('Which essay would you use it in?',`<blockquote>“${e.plain.replace(/ \/ /g,' ')}”</blockquote><p class="gw">${who(e)}</p><div class="opts">${O.map(p=>`<button data-i="${p.key}">${p.name}</button>`).join('')}</div><div id="gf" aria-live="polite"></div>`);
   $('.opts').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const ok=b.dataset.i===u.p.key;$$('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.i===u.p.key)x.classList.add('right');});if(!ok)b.classList.add('wrong');after(ok,`<p class="why"><span class="${ok?'good':'miss'}">${ok?'Yes.':'Not in our plans.'}</span> ${inline(u.x)}</p>${fits(e)}`);}; }
  else if(s.k==='which'){ const same=L.filter(x=>x!==e&&x.text===e.text), O=mix([e,...mix(same.filter(x=>!x.themes.includes(e.themes[0]))).concat(mix(same.filter(x=>x.themes.includes(e.themes[0])))).slice(0,3)]);
   frame('Which quote proves this point best?',`<div class="gp"><p>${inline(e.p)}</p></div><div class="opts">${O.map(o=>`<button data-i="${o.id}">“${o.plain.replace(/ \/ /g,' ')}”</button>`).join('')}</div><div id="gf" aria-live="polite"></div>`);
   $('.opts').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const ok=b.dataset.i===e.id;$$('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.i===e.id)x.classList.add('right');});if(!ok)b.classList.add('wrong');after(ok,`<p class="why"><span class="${ok?'good':'miss'}">${ok?'Yes.':'Not the best fit.'}</span> ${inline(e.m)}</p>${tags(e)}`);}; }
  else { const u=s.u, pick=new Set();
   frame('Use it: a question like the exam',`<p class="stem">${u.q}</p><div class="gp"><b>Your point:</b> ${u.point}</div><p class="gw">Choose the ${u.n} quotes that prove it.</p><div class="opts multi">${u.O.map(o=>`<button data-i="${o.id}" aria-pressed="false">“${o.plain.replace(/ \/ /g,' ')}”</button>`).join('')}</div><div id="gf" aria-live="polite"></div>`);
   $('.opts').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const i=b.dataset.i;pick.has(i)?pick.delete(i):pick.add(i);b.setAttribute('aria-pressed',pick.has(i));if(pick.size<u.n)return;const right=u.O.filter(o=>u.fit(o));$$('.opts button').forEach(x=>{x.disabled=true;if(u.fit(QUOTE[x.dataset.i]))x.classList.add('right');else if(pick.has(x.dataset.i))x.classList.add('wrong');});const n=right.filter(o=>pick.has(o.id)).length;
    after(true,`<p class="why"><span class="good">${n} of ${u.n}.</span> Here is why each one fits:</p><ul>${right.map(o=>`<li><b>“${o.plain.replace(/ \/ /g,' ')}”</b> ${inline(u.why(o))}</li>`).join('')}</ul><p>You could argue for others too. What matters is linking the quote to the question.</p>`);}; }
 };
 const end=()=>{const left=id?fresh(L).length:0,due1=due(id?L:BANK).filter(e=>!seen.includes(e)).length;app.innerHTML=`<div class="wrap gym run"><h1>Round done</h1><p>${N.length?`You learnt ${N.length} new quote${N.length>1?'s':''}`:'You practised '+seen.length+' quotes'}${miss.size?`, and ${miss.size} will come back sooner.`:', all from memory.'}</p><ul class="again">${seen.map(e=>`<li><b>“${e.plain.replace(/ \/ /g,' ')}”</b><span>${inline(e.p)}</span></li>`).join('')}</ul><div class="ctl">${left||due1?`<button class="main" id="ga">${set.groups&&left?'Next paragraph':'Another round'}</button>`:''}${set.groups&&!all?`<button id="gt">Test me on all ${L.length}</button>`:''}<button id="gz"${left||due1?'':' class="main"'}>${!origin&&set.groups&&set.home?`Back to the ${id.startsWith('pair-')?'poems':'essay'}`:'Back to the gym'}</button></div>${left&&!set.groups?'<p class="gn">A break before the next round helps. Tomorrow is ideal.</p>':''}</div>`;if($('#ga'))$('#ga').onclick=()=>round(app,id);if($('#gt'))$('#gt').onclick=()=>round(app,id,true);$('#gz').onclick=()=>leave();scrollTo(0,0);};
 step();
}
// Lines the typed words up with the real ones, so one missing word does not mark the rest wrong.
function diff(real,got){
 const A=words(real),B=words(got.replace(/([,;.!?])(?=\S)/g,'$1 ')),a=A.map(norm),b=B.map(norm),n=a.length,m=b.length,T=Array.from({length:n+1},()=>Array(m+1).fill(0));
 const eq=(x,y)=>x===y||x.replace(/'/g,'')===y.replace(/'/g,'')||x.length>4&&Math.abs(x.length-y.length)<2&&close(x,y);
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)T[i][j]=eq(a[i],b[j])?1+T[i+1][j+1]:Math.max(T[i+1][j],T[i][j+1]);
 let i=0,j=0;const hit=new Set();while(i<n&&j<m){if(eq(a[i],b[j])){hit.add(i);i++;j++;}else if(T[i+1][j]>=T[i][j+1])i++;else j++;}
 return {n:hit.size,html:A.map((w,k)=>hit.has(k)?w:`<u class="mw">${w}</u>`).join(' ')};
}
const close=(x,y)=>{let i=0;while(i<x.length&&x[i]===y[i])i++;const p=x.slice(i),q=y.slice(i);return p.slice(1)===q.slice(1)||p.slice(1)===q||p===q.slice(1)||p[0]===q[1]&&p[1]===q[0]&&p.slice(2)===q.slice(2);};
// A paragraph from one of the essay plans, chosen because it uses quotes just practised: pick the three quotes that belong in it.
function paraQ(E,tid,seen){
 const has=x=>x.quotes.filter(u=>seen.includes(u.e)).length, O=(E.length?E:Plans.all(tid).map(p=>[p,null])).flatMap(([p,i])=>p.paras.filter((x,j)=>i===null||i===j).map(x=>({p,x,n:has(x)})));
 const {p,x}=mix(O).sort((a,b)=>b.n-a.n)[0], own=x.quotes.map(u=>u.e), rest=mix(p.paras.filter(y=>y!==x).flatMap(y=>y.quotes.map(u=>u.e))).slice(0,3);
 return {q:inline(p.q),point:x.point,n:3,fit:e=>own.includes(e),why:e=>x.quotes.find(u=>u.e===e).x,O:mix([...own,...rest])};
}
return {home,round,setOf,choose:(app,k)=>{if(k!==pickBook)chosen=new Set();pickBook=k;home(app);$('#drill').scrollIntoView();},diff,clue,due:()=>due(BANK).length,solid,sets,meter};
})();
