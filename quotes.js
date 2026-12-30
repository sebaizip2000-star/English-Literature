// The Quote bank window, opened from the button in the top right corner (it stays there on every page).
// Views: book or poem, theme, character, and "My quotes" (the ones starred). "Hide key words" blanks the bold words so they can be practised.
addEventListener('DOMContentLoaded',()=>{
const d=document.createElement('dialog'); d.id='qb'; d.setAttribute('aria-labelledby','qb-h');
d.innerHTML=`<header><h2 id="qb-h">Quote bank</h2><div class="seg" id="qb-v" role="group" aria-label="List by">${[['text','By book'],['theme','By theme'],['char','By character'],['mine','My quotes']].map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div><button id="qb-x" aria-label="Close the quote bank" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button></header>
<div class="qb-ctl"><input id="qb-q" type="search" placeholder="Search words, characters or methods" aria-label="Search the quote bank" autocomplete="off" spellcheck="false"><select id="qb-t" aria-label="Which text"><option value="">All texts</option>${Object.keys(BOOKS).filter(k=>BANK.some(e=>e.text===k)).map(k=>`<option value="${k}">${TEXTS[k].name}</option>`).join('')}<option value="poems">Anthology poems</option></select><label class="qb-hide"><input type="checkbox" id="qb-hide"> Hide key words</label></div>
<div class="qb-in"><nav id="qb-n" aria-label="Books, themes or characters"></nav><select id="qb-m" aria-label="Books, themes or characters"></select><div id="qb-b" tabindex="-1"></div></div>`;
const bar=document.createElement('div'); bar.id='ptbar'; bar.innerHTML='<div><button id="pt-open" aria-haspopup="dialog" aria-label="Quote bank" title="Quote bank"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5H20V16H11L6 20V16H4z"/><path d="M8 9H16M8 12H13"/></svg><span>Quote bank</span></button></div>';
document.body.append(bar,d);
const $=s=>d.querySelector(s), $$=s=>[...d.querySelectorAll(s)], open=bar.querySelector('button');
let view='text', pick={text:'macbeth',theme:'power',char:'Macbeth'}, q='', from=null, only='', topic='';
const stars=()=>Store.data.stars||{}, starred=e=>!!stars()[e.id];
const kinds=e=>!only||(only==='poems'?!TEXTS[e.text].book:e.text===only), has=(e,v,k)=>v==='text'?e.text===k:v==='theme'?e.themes.includes(k):e.chars.includes(k), txt=e=>[e.plain,e.p,e.m,e.z,e.s,e.c,TEXTS[e.text].name,TEXTS[e.text].by,...e.themes.map(t=>THEMES[t])].join(' ').toLowerCase();
const CHARS={}; BANK.forEach(e=>e.chars.forEach(c=>(CHARS[e.text]??=new Set()).add(c)));
const subs=SPEC.flatMap(s=>s.subs);
const words=t=>inline(t).replace(/<b>(.+?)<\/b>/g,'<span class="kw">$1</span>');
const tab=t=>document.getElementById('app')&&TOPICS[t]?`<a href="#${t}-learn">Notes on this poem</a>`:'';
const card=e=>`<article class="qe" data-id="${e.id}"><p class="qt">“${words(e.t)}”</p><p class="by">${e.core?'<span class="kd">Core</span>':''}${view==='text'&&!q?'':`<b>${TEXTS[e.text].name}</b>, `}${e.s||e.where}</p><p class="us"><b>Proves:</b> ${inline(e.p)}</p><p class="us"><b>${e.text==='mice'?'Context':'Method'}:</b> ${inline(e.m)}</p>${e.z?`<p class="us re"><b>Zoom in:</b> ${inline(e.z.replace(/^([^:]+):/,'“$1”:'))}</p>`:''}<p class="ln">${e.themes.map(t=>`<button class="wh" data-theme="${t}">${THEMES[t]}</button>`).join('')}${tab(e.text)}</p><button class="star" aria-pressed="${starred(e)}" aria-label="${starred(e)?'Remove from':'Add to'} My quotes" title="${starred(e)?'Remove from':'Add to'} My quotes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.800 6.400 20l1.300-6.200L3 9.500l6.300-.7z"/></svg></button></article>`;
function list(){
 let L=BANK.filter(e=>view==='text'&&!q||kinds(e)), head='', sub='';
 if(q){ L=L.filter(e=>q.split(/\s+/).every(w=>txt(e).includes(w))); head=`${L.length} ${L.length===1?'result':'results'}`; sub='Searching every quote.'; }
 else if(view==='mine'){ L=L.filter(starred); head='My quotes'; sub=L.length?`${L.length} starred.`:'Nothing here yet. Press the star on any quote to keep it here.'; }
 else { L=L.filter(e=>has(e,view,pick[view])); L.sort((a,b)=>b.core-a.core); head=view==='text'?TEXTS[pick.text].name:view==='theme'?THEMES[pick.theme]:pick.char; sub=view==='text'&&!TEXTS[pick.text].book?`${TEXTS[pick.text].by}. ${L.length} quotes.`:`${L.length} quotes, the most useful first.`; }
 $('#qb-b').innerHTML=`<h3>${head}</h3><p class="sb">${sub}${$('#qb-hide').checked?' Tap a gap to check it.':''}</p><div class="qg">${L.map(card).join('')}</div>${L.length?'':q||only?'<p>Nothing matches. Clear the search or show all texts.</p>':''}`;
 gaps();
}
const gaps=()=>{const on=$('#qb-hide').checked;$('#qb-b').classList.toggle('hidekw',on);$$('.kw').forEach(k=>{k.tabIndex=on?0:-1;k.classList.remove('show');on?k.setAttribute('aria-label','Hidden, press to reveal'):k.removeAttribute('aria-label');});};
function draw(){
 $$('#qb-v button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===view)); $('#qb-t').hidden=view==='text'; $('#qb-t').value=only;
 const n=k=>BANK.filter(e=>(view==='text'||kinds(e))&&has(e,view,k)).length, T=Object.keys(TEXTS).filter(k=>BANK.some(e=>e.text===k));
 const its=(view==='text'?[['Books and plays',T.filter(k=>TEXTS[k].book).map(k=>[k,TEXTS[k].name])],['Anthology poems',T.filter(k=>!TEXTS[k].book).map(k=>[k,TEXTS[k].name])]]:view==='theme'?[['Themes',Object.entries(THEMES)]]:view==='char'?Object.entries(CHARS).map(([t,S])=>[TEXTS[t].name,[...S].sort().map(c=>[c,c])]):[]).map(([g,L])=>[g,L.filter(([k])=>n(k))]).filter(([,L])=>L.length);
 const all=its.flatMap(([,L])=>L.map(x=>x[0])); if(view!=='mine'&&!all.includes(pick[view])) pick[view]=all[0];
 $('#qb-n').innerHTML=its.map(([g,L])=>`<h4>${g}</h4>${L.map(([k,t])=>`<button data-k="${k}"${!q&&pick[view]===k?' aria-current="true"':''}>${t}<small>${n(k)}</small></button>`).join('')}`).join('');
 $('#qb-m').innerHTML=its.map(([g,L])=>`<optgroup label="${g}">${L.map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</optgroup>`).join(''); $('#qb-m').value=pick[view]||''; $('#qb-n').hidden=$('#qb-m').hidden=view==='mine'; d.dataset.view=view;
 list();
}
const go=(v,k)=>{ view=v; if(k) pick[v]=k; q=''; $('#qb-q').value=''; draw(); $('#qb-b').scrollTop=0; };
$('#qb-v').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.k);};
$('#qb-n').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;go(view,k);$$('#qb-n button').find(x=>x.dataset.k===k)?.focus({preventScroll:true});};
$('#qb-m').onchange=e=>go(view,e.target.value);
$('#qb-t').onchange=e=>{only=e.target.value;draw();$('#qb-b').scrollTop=0;};
$('#qb-q').oninput=e=>{q=e.target.value.trim().toLowerCase();draw();$('#qb-b').scrollTop=0;};
$('#qb-hide').onchange=list;
$('#qb-b').onclick=e=>{
 const s=e.target.closest('.star'); if(s){const id=s.closest('.qe').dataset.id,on=!stars()[id];Store.save('stars',{[id]:on});if(view==='mine'&&!q){list();$('#qb-b').focus({preventScroll:true});}else{s.setAttribute('aria-pressed',on);s.title=(on?'Remove from':'Add to')+' My quotes';s.setAttribute('aria-label',s.title);}return;}
 const w=e.target.closest('.wh'); if(w){go('theme',w.dataset.theme);return;}
 const k=e.target.closest('.kw'); if(k&&$('#qb-hide').checked){k.classList.toggle('show');k.classList.contains('show')?k.removeAttribute('aria-label'):k.setAttribute('aria-label','Hidden, press to reveal');}
};
// Opening and closing never moves the page underneath, and hands the keyboard back. On a topic page it opens at that book or poem.
open.addEventListener('pointerdown',()=>{ from=document.activeElement; });
const best=()=>{const m=location.hash.match(/^#(.+)-(learn|recap|test)$/),t=m&&subs.find(s=>s.id===m[1]);if(!t||t.id===topic)return '';topic=t.id;return TEXTS[t.id]?t.id:t.text||'';};
const show=t=>{ const b=t||best(); if(b) go(THEMES[b]?'theme':'text',b); else draw(); if(!d.open) d.showModal(); $('#qb-x').focus({preventScroll:true}); };
open.onclick=()=>{ const f=document.activeElement; if(f!==open) from=f; show(); };
document.addEventListener('click',e=>{const b=e.target.closest('[data-bank]');if(b){from=b;show(b.dataset.bank);}});
$('#qb-x').onclick=()=>d.close(); d.addEventListener('mousedown',e=>{ if(e.target===d) d.close(); });
d.addEventListener('close',()=>{ (from&&from!==document.body&&from.isConnected?from:open).focus({preventScroll:true}); from=null; });
d.addEventListener('click',e=>{ if(e.target.closest('.ln a')) d.close(); }); addEventListener('hashchange',()=>{ if(d.open) d.close(); });
});
