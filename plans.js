// Complete essay plans, and the notes built from them: #plans-<book>, #plans-<book>-<id> (whole plan), -intro, -1 to -4 (one paragraph at a time), -test.
// The plans are in plans-mice.js, plans-inspector.js and plans-macbeth.js:
// "=== book/id | c or t (character or theme) | name | question", then L past questions it answers (split by " // "), N topic ids for background notes, A the answer in a line or two,
// and four paragraphs: P point, K context name | how it ties to this point (joins on to the fact in CONTEXT; none for An Inspector Calls), three Q quote id | the point to make in this essay (the first one is "Use first").
// W = paragraph 1 written out, E = events to use if a quote is forgotten, Z = the last sentence.
// Each quote has three points. Two never change, so they are learnt once: Of Mice and Men p and l, the plays m and z (bank.js). The third belongs to the essay.
// Do not rename a plan id: progress is saved under it, in the document "plans".
const KINDS={mice:['It shows','Link','Steinbeck’s point'],inspector:['Method','Word','Priestley’s point'],macbeth:['Method','Word','Link']};
// One introduction for each book. {} is the part that changes; ** marks the words to learn.
const INTRO={
mice:'In the **novella** *Of Mice and Men*, **published in 1937** and **set** on a Californian ranch during the **Great Depression**, John Steinbeck uses {} to show how **hard life was** for people with **no power**.',
inspector:'In the **didactic** play *An Inspector Calls*, **written in 1945** and **set in 1912**, J.B. Priestley uses {} to **challenge a society divided by class**. His characters are **constructs**, and each one **represents** a different part of that society.',
macbeth:'In the **tragedy** *Macbeth*, **written in about 1606** when **James I** was king, William Shakespeare uses {} to show what happens when people **break the natural order** and **kill a king**.'};
const SLOT={'mice/ranch':'life on the ranch','macbeth/witches':'the Witches and the supernatural','macbeth/kings':'the characters of Duncan and Malcolm','inspector/generations':'the conflict between young and old'};
// Key context: fact | what to say about it
const CONTEXT={mice:`
The Great Depression | After the Wall Street Crash of 1929, about one worker in four had no job by 1933. Men were terrified of being sacked.
Migrant workers | Men travelled from ranch to ranch and never stayed long enough to make friends.
The American Dream | This was the belief that anybody could succeed through hard work. For the poor it was almost impossible.
Racism and segregation | Black people were kept apart from white people, by law in some places and by custom in others.
Lynching | In the 1931 Scottsboro case, nine Black teenagers were falsely accused by two white women. Mobs also murdered Black people, and were rarely punished.
Women | Women had few jobs and depended on their husbands. A wife was expected to stay at home and obey.
Old age | The first monthly state pensions were not paid until 1940, and an old worker without savings could starve.
Disability | There was little help, and many disabled people were locked in institutions.
Hollywood | Films were a cheap escape in the 1930s, and they sold a dream of fame.
Soledad | This is a real town in California. Its name is Spanish for loneliness.
Steinbeck himself | He worked on ranches in California as a young man. He knew this life, and he wrote the novel to make readers care about it.`,
macbeth:`
Divine right of kings | People believed that God chose the king. Killing him was a sin against God.
King James I | James became king of England in 1603, and the play was written in about 1606 to please him.
The Gunpowder Plot | In 1605 a group of Catholics tried to blow up the king and Parliament.
Witchcraft | King James had written a book about witches, and most people believed that they were real.
The Great Chain of Being | God put everything in order, with the king above his people. Breaking the order brings chaos.
Women | Women were expected to be gentle and to obey their husbands.
Heaven and hell | People believed that a sinner who did not repent would go to hell for ever.
Banquo’s family | King James believed that he was descended from Banquo.
Equivocation | This means telling the truth in a way that deceives people. It is how the Witches trick Macbeth.
Manhood | Men were admired for courage in battle.`};
const Plans=(()=>{
const SRC={mice:PLANS_MICE,inspector:PLANS_INSPECTOR,macbeth:PLANS_MACBETH}, PRE={mice:'mice-',inspector:'ins-',macbeth:'mac-'}, sec={mice:3,inspector:4,macbeth:5}, marks={mice:40,inspector:30,macbeth:30};
const ps={}, uses={}, facts={}, books=Object.keys(SRC), cap=s=>s[0].toUpperCase()+s.slice(1), low=s=>s.replace(/^(The|A|An|Loneliness|Dreams|Prejudice|Violence|Ambition|Guilt|Betrayal|Responsibility|Class|Reputation) /,m=>m.toLowerCase()).replace(/^(Guilt|Responsibility)$/,m=>m.toLowerCase());
for(const b in CONTEXT) facts[b]=CONTEXT[b].trim().split('\n').map(l=>{const [n,t]=l.split(' | ');return {n,t,at:[]};});
for(const b of books) for(const blk of SRC[b].trim().split(/^=== /m).slice(1)){ const [h,...L]=blk.trim().split('\n'), [key,kind,name,q]=h.split(' | '), p={key,book:b,kind,name,q,paras:[]}; let c;
 for(const l of L){ const k=l[0], t=l.slice(2); if(k==='P') p.paras.push(c={point:t,quotes:[]}); else if(k==='K'){ const [n,tie]=t.split(' | '),F=facts[b].find(x=>x.n===n); if(!F||!tie) throw Error(key+' context '+n); F.at.push(p); c.ctx={n,t:F.t.replace(/\.$/,'')+', '+tie}; }
  else if(k==='Q'){ const [id,x]=t.split(' | '), e=QUOTE[PRE[b]+id]; if(!e||!x) throw Error(key+' quote '+id); c.quotes.push({e,x,n:b==='mice'?[e.p,e.l,x]:[e.m,e.z.replace(/^([^:]+):/,'**“$1”:**'),x]}); (uses[e.id]??=[]).push({p,i:p.paras.length-1,x}); }
  else if(k==='L'||k==='E') p[k]=t.split(' // '); else if(k==='N') p.N=t.split(','); else p[k]=t; }
 if(!p.A||!p.Z||!p.W||!p.L||!p.E||!p.N||p.paras.length!==4||p.paras.some(x=>x.quotes.length!==3||(b!=='inspector')!==!!x.ctx)) throw Error('Plan '+key);
 p.slot=SLOT[key]||(kind==='c'?'the character of '+low(name):`the theme${/ and |,/.test(name)?'s':''} of ${low(name)}`); ps[key]=p; }
const all=b=>Object.values(ps).filter(p=>p.book===b), url=p=>'plans-'+p.key.replace('/','-'), quotesOf=k=>k.includes('/')?ps[k].paras.flatMap(x=>x.quotes.map(q=>q.e)):[...new Set(all(k).flatMap(p=>quotesOf(p.key)))];
const say=e=>`“${e.plain.replace(/ \/ /g,' ')}”`, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const got=p=>Store.data.plans?.[p.key]||{}, put=(p,o)=>Store.save('plans',{[p.key]:{...got(p),...o}}), doneN=p=>[1,2,3,4].filter(i=>got(p)['p'+i]).length;
const rules={mice:'Of Mice and Men is marked on what you know about the novel and its context. There are no marks for naming techniques, so these plans do not name any.',inspector:'An Inspector Calls is marked on the play and Priestley’s methods. There are no marks for context, so these plans leave it out.',macbeth:'Macbeth is marked on the play, Shakespeare’s methods and context. Name the technique, zoom in on a word, and then link it to the rest of the play.'};
let book='mice', view='full';
const press=(sel,f)=>{const el=$(sel);if(el)el.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)f(b);};};

// ---- All the plans for one book
function home(app){ const P=all(book), n=quotesOf(book).length, row=p=>{const d=doneN(p),t=got(p).best;return `<li><a href="#${url(p)}"><span>${p.name}<em>${p.L.length>1||p.kind==='t'?'Also answers: '+p.L.map(x=>x.replace(/ \([^)]*\)$/,'')).filter(x=>x!==p.name).slice(0,9).join(', ').replace(/, (?=[A-Z])/g,m=>m).toLowerCase().replace(/\b(mr|mrs|george|lennie|curley|crooks|slim|candy|macbeth|banquo|macduff|duncan|malcolm|sheila|eric|gerald|birling|eva|lady|american|inspector|witches)\b/g,cap):''}</em></span>${d||t!=null?`<small>${d} of 4 learnt${t!=null?`<br>Test ${t}%`:''}</small>`:''}</a></li>`;};
 app.innerHTML=`<div class="band"><div><h1>Essay plans and notes</h1><p>Each essay opens with the whole plan. Then you learn it one paragraph at a time.</p></div></div><div class="wrap plix"><div class="pick" id="pbk" role="group" aria-label="Book">${books.map(b=>`<button data-b="${b}" aria-pressed="${b===book}">${BOOKS[b][0]}</button>`).join('')}<button data-b="">Poems</button></div><p>${rules[book]}</p>
 <div class="plgo"><a href="#plans-${book}-intro"><b>The introduction</b><span>One to learn. It fits every essay on this ${book==='mice'?'book':'play'}.</span></a>${CONTEXT[book]?`<a href="#plans-${book}-context"><b>Key context</b><span>${facts[book].length} facts that do every paragraph.</span></a>`:''}<a href="#gym-${book}"><b>Quote gym</b><span>${n} short quotes cover all ${P.length} essays.</span></a></div>
 <div class="plcols"><section><h2>Characters</h2><ul>${P.filter(p=>p.kind==='c').map(row).join('')}</ul></section><section><h2>Themes</h2><ul>${P.filter(p=>p.kind==='t').map(row).join('')}</ul></section></div>
 <details class="how"><summary>Why these themes?</summary><p>The specification does not list any themes or characters, so these come from the questions Pearson has really set. Almost every past question we have found fits one of these plans. Small themes are folded into a bigger one that uses the same quotes, and each plan shows the past questions it answers.</p></details></div>`;
 press('#pbk',b=>{if(!b.dataset.b){location.hash='essays';return;}location.hash='plans-'+b.dataset.b;}); }

// ---- The frame round every page of one essay
const TABS=[['','Whole plan'],['intro','Introduction'],['1','Paragraph 1'],['2','Paragraph 2'],['3','Paragraph 3'],['4','Paragraph 4'],['test','Test']];
function frame(app,p,at,body){ const g=got(p);
 app.innerHTML=`<div class="band topic"><div><p class="crumb"><a href="#plans-${p.book}">Essay plans</a> · ${BOOKS[p.book][0]}</p><h1>${p.name}</h1><p>${inline(p.q)}</p></div></div><nav class="pltabs" aria-label="Parts of this essay"><div>${TABS.map(([k,t])=>`<a href="#${url(p)}${k?'-'+k:''}"${k===at?' aria-current="page"':''}>${t.replace('Paragraph ','<span class="lg">Paragraph </span>')}${g['p'+k]?'<i aria-label="learnt"> ✓</i>':''}</a>`).join('')}</div></nav><div class="wrap plan1">${body}</div>`; }
const order=p=>TABS.map(t=>t[0]), nextTab=(p,at)=>{const i=order().indexOf(at)+1;return i<TABS.length?`<a class="golink" href="#${url(p)}-${TABS[i][0]}">Next: ${TABS[i][1]}</a>`:'';};
const card=(p,u,i)=>`<div class="pq${i?'':' first'}"><p class="qw">${say(u.e)}${i?'':'<span class="fst">Use first</span>'}</p><p class="by">${u.e.s} (${u.e.where})</p><ol>${u.n.map((t,j)=>`<li><b class="pee">${KINDS[p.book][j]}</b> <span>${inline(t)}</span></li>`).join('')}</ol></div>`;
const ctx=x=>x.ctx?`<div class="ctx"><b>Context: ${x.ctx.n}</b><p>${inline(x.ctx.t)}</p></div>`:'', para=(p,i)=>{const x=p.paras[i];return `<section class="para"><h2><span>${i+1}</span>${x.point}</h2>${ctx(x)}<div class="pqs">${x.quotes.map((u,j)=>card(p,u,j)).join('')}</div></section>`;};
const introOf=(b,slot)=>inline(INTRO[b].replace('{}',`<mark>${slot}</mark>`));
const hide=sel=>$$(sel).forEach(x=>{x.classList.add('hid');x.tabIndex=0;x.setAttribute('role','button');x.setAttribute('aria-label','Hidden. Press to show');const f=()=>{x.classList.remove('hid');x.removeAttribute('aria-label');x.removeAttribute('role');x.removeAttribute('tabindex');};x.onclick=f;x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}};});

function whole(app,p){
 frame(app,p,'',`<div class="plbar"><div class="pick" id="plv" role="group" aria-label="View">${[['full','Full plan'],['bones','Quotes only'],['test','Cover it up']].map(([k,t])=>`<button data-v="${k}" aria-pressed="${k===view}">${t}</button>`).join('')}</div><span>${marks[p.book]} marks · 45 minutes</span></div><div data-v="${view}">
 <p class="arg"><b>Introduction</b> ${introOf(p.book,p.slot)} <span class="ans">${inline(p.A)}</span></p>${[0,1,2,3].map(i=>para(p,i)).join('')}<p class="arg"><b>Last sentence, if you have time</b> ${inline(p.Z)}</p>
 <section class="wout"><h2>If you forget a quote</h2><p>Describe one of these moments instead.${p.book==='mice'?' In this exam an event counts as evidence, and exact quotes are not required.':''}</p><ul>${p.E.map(e=>`<li>${inline(e)}</li>`).join('')}</ul></section>
 <section class="wout"><h2>Past questions this plan answers</h2><ul>${p.L.map(l=>`<li>${l}</li>`).join('')}</ul><p>For a slightly different question, keep the paragraphs and change the first sentence of each one so that it uses the words of the question.</p></section>
 <section class="wout"><h2>Background notes</h2><p>${p.N.map(id=>`<a href="#${id}-learn">${SPEC.flatMap(s=>s.subs).find(s=>s.id===id).name}</a>`).join(' · ')}</p></section></div><p class="ctl">${nextTab(p,'')}</p>`);
 press('#plv',b=>{view=b.dataset.v;const y=scrollY;whole(app,p);scrollTo(0,y);}); if(view==='test') hide('.pq .qw,.pq li,.ctx p,.arg .ans'); }

// ---- The introduction: the same for every essay on a book, apart from one phrase
function intro(app,p){ let pick=p||all(book)[0], lvl=0; const b=pick.book;
 const body=()=>{ const t=INTRO[b].replace('{}',pick.slot), words=t.replace(/\*/g,''), hints=lvl===1?inline(INTRO[b].replace(/\*\*(.+?)\*\*/g,(m,x)=>x.split(' ').map(w=>`${w[0]}<u>${'_'.repeat(Math.max(1,w.length-1))}</u>`).join(' ')).replace('{}',`<mark>${pick.slot}</mark>`)):lvl===2?`<span class="by">The question is about <b>${pick.slot}</b>. Write the whole introduction.</span>`:introOf(b,pick.slot);
  return `<p>Learn this once. Only the coloured words change from essay to essay. It takes two or three minutes to write, and it shows the examiner that you know the ${b==='mice'?'book':'play'}.</p>${p?'':`<p><label>Try it with a different essay <select id="isl">${all(b).map(x=>`<option value="${x.key}"${x===pick?' selected':''}>${x.name}</option>`).join('')}</select></label></p>`}<div class="pick" id="ilv" role="group" aria-label="How much to show">${['Read it','First letters','From memory'].map((t,i)=>`<button data-i="${i}" aria-pressed="${i===lvl}">${t}</button>`).join('')}</div><blockquote class="introq">${hints}</blockquote>
  ${lvl?`<label for="itx" class="by">Type it here</label><textarea id="itx" rows="5" spellcheck="false"></textarea><div class="ctl"><button class="main" id="ick">Check</button></div><div id="ifb" aria-live="polite"></div>`:''}<h2>Then add your answer</h2><p>The next sentence answers the question, and it is different in each essay. For this one:</p><blockquote class="introq">${inline(pick.A)}</blockquote><p class="gn">The Paper 2 examiners’ reports say that an introduction is not required, but that it helps you to stay on the question. Keep it short.</p>`; };
 const draw=()=>{ if(p) frame(app,p,'intro',body()+`<p class="ctl">${nextTab(p,'intro')}</p>`); else app.innerHTML=`<div class="band topic"><div><p class="crumb"><a href="#plans-${b}">Essay plans</a> · ${BOOKS[b][0]}</p><h1>The introduction</h1><p>One introduction for every essay on ${BOOKS[b][0]}.</p></div></div><div class="wrap plan1">${body()}</div>`;
  if($('#isl')) $('#isl').onchange=e=>{pick=ps[e.target.value];draw();}; press('#ilv',x=>{lvl=+x.dataset.i;const y=scrollY;draw();scrollTo(0,y);});
  if($('#ick')) $('#ick').onclick=()=>{const t=INTRO[b].replace('{}',pick.slot).replace(/\*/g,''), v=$('#itx').value.trim(); if(!v) return; const r=Gym.diff(t,v), all=t.split(/\s+/).length, pc=Math.round(r.n/all*100); $('#ifb').innerHTML=`<p class="why"><span class="${pc>=80?'good':'miss'}">${pc>=95?'You know it.':pc>=80?'Nearly there.':'Keep going.'}</span> The words you missed are underlined. Small differences do not matter in the exam.</p><blockquote class="introq">${r.html}</blockquote>`;}; };
 draw(); }

// ---- One paragraph: read it, choose the quotes, remember them, explain them, write it
const STEPS=['Read','Choose','Remember','Explain','Write'];
function paragraph(app,p,i){ const x=p.paras[i], at=String(i+1); let s=0;
 const go=n=>{s=n;draw();const t=$('.pltabs');if(t&&scrollY>t.offsetTop)scrollTo(0,t.offsetTop);};
 const draw=()=>{ const next=`<div class="ctl">${s<4?`<button class="main" id="pnx">Next: ${STEPS[s+1].toLowerCase()}</button>`:''}</div>`, h=`<h2 class="ptt"><span>${at}</span>${x.point}</h2>`; let b;
  if(s===0) b=para(p,i)+`<p class="gn">Read it aloud. Then hide it and see what you can bring back.</p>`+next;
  else if(s===1) b=h+`<p>Which three quotes prove this point? The others belong in different paragraphs of this essay.</p><div class="opts multi">${mix([...x.quotes,...mix(p.paras.filter(y=>y!==x).flatMap(y=>y.quotes)).slice(0,3)]).map(u=>`<button data-i="${u.e.id}" aria-pressed="false">${say(u.e)}</button>`).join('')}</div><div id="pfb" aria-live="polite"></div>`;
  else if(s===2) b=h+`<p>Type each quote, or say it aloud and then press Show.</p>${x.quotes.map((u,j)=>`<div class="prq" data-j="${j}"><p class="by">${u.e.s} (${u.e.where})</p><p class="clue">${Gym.clue(u.e)}</p><form><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Quote ${j+1}"><button class="main">Check</button><button type="button" data-show>Show</button></form><div aria-live="polite"></div></div>`).join('')}${next}`;
  else if(s===3) b=h+`<p>Say three things about each quote${x.ctx?', and one piece of context,':''} before you uncover them. Press a covered line to check.</p>${ctx(x)}<div class="pqs">${x.quotes.map((u,j)=>card(p,u,j)).join('')}</div>${next}`;
  else b=h+`<p>Write this paragraph in about ten minutes. Start with the point, then use your quotes${x.ctx?' and your context':''}. If time is short, write about the “Use first” quote and one other.</p><textarea rows="9" aria-label="Your paragraph"></textarea><div class="ctl"><button class="main" id="pck">Check it against the plan</button></div><div id="pfb"></div>`;
  frame(app,p,at,`<div class="pick steps5" id="pst" role="group" aria-label="Steps">${STEPS.map((t,j)=>`<button data-s="${j}" aria-pressed="${j===s}">${j+1}. ${t}</button>`).join('')}</div>${b}`);
  press('#pst',b=>go(+b.dataset.s)); if($('#pnx')) $('#pnx').onclick=()=>go(s+1);
  if(s===1){ const pick=new Set(), ok=id=>x.quotes.some(u=>u.e.id===id); press('.opts',b=>{const id=b.dataset.i;pick.has(id)?pick.delete(id):pick.add(id);b.setAttribute('aria-pressed',pick.has(id));if(pick.size<3)return;$$('.opts button').forEach(y=>{y.disabled=true;if(ok(y.dataset.i))y.classList.add('right');else if(pick.has(y.dataset.i))y.classList.add('wrong');});const n=[...pick].filter(ok).length;$('#pfb').innerHTML=`<p class="why"><span class="${n===3?'good':'miss'}">${n} of 3.</span> Here is why each one fits:</p><ul>${x.quotes.map(u=>`<li><b>${say(u.e)}</b> ${inline(u.x)}</li>`).join('')}</ul>${next}`;$('#pnx').onclick=()=>go(2);}); }
  if(s===2) $$('.prq').forEach(d=>{const u=x.quotes[d.dataset.j], f=d.querySelector('form'), out=d.lastElementChild, show=h=>{f.hidden=true;d.querySelector('.clue').hidden=true;out.innerHTML=h;}; f.querySelector('[data-show]').onclick=()=>show(`<blockquote>${say(u.e)}</blockquote>`); f.onsubmit=e=>{e.preventDefault();const v=f.querySelector('input').value.trim();if(!v)return;const r=Gym.diff(u.e.plain,v),n=u.e.plain.replace(/ \/ /g,' ').split(/\s+/).length;show(`<p class="why"><span class="${r.n===n?'good':'miss'}">${r.n===n?'Word perfect.':'The words you missed are underlined.'}</span></p><blockquote>“${r.html}”</blockquote>`);};});
  if(s===3) hide('.pq li,.ctx p');
  if(s===4) $('#pck').onclick=()=>{$('#pck').hidden=true;$('#pfb').innerHTML=`<h3>Does your paragraph have…</h3><ul class="chk">${[`the point in the first sentence: ${x.point}`,...(x.ctx?[`context: ${x.ctx.n.replace(/^The /,'the ')}`]:[]),...x.quotes.map(u=>`${say(u.e)}, with two or three points about it`),`a last sentence about what ${{mice:'Steinbeck',inspector:'Priestley',macbeth:'Shakespeare'}[p.book]} wants us to think`].map(t=>`<li><label><input type="checkbox"> <span>${inline(t)}</span></label></li>`).join('')}</ul>${i===0?`<h3>One way to write it</h3><p class="model">${inline(p.W)}</p>`:`<p>You can see a paragraph written out in full in <a href="#${url(p)}-1">Paragraph 1</a>, under “Write”.</p>`}<div class="ctl"><button class="main" id="pdn">${got(p)['p'+at]?'Learnt ✓':'Mark this paragraph as learnt'}</button>${nextTab(p,at)}</div>`;$('#pdn').onclick=()=>{put(p,{['p'+at]:got(p)['p'+at]?0:1});$('#pdn').textContent=got(p)['p'+at]?'Learnt ✓':'Mark this paragraph as learnt';};}; };
 draw(); }

// ---- The whole essay: the four points, then every quote into its paragraph
function test(app,p){ let Q=mix(p.paras.flatMap((x,i)=>x.quotes.map(u=>({u,i})))), n=0, ok=0, bad=[];
 const start=()=>{ const b=got(p).best; frame(app,p,'test',`<h2>First, the skeleton</h2><p>Say the four points aloud, and then uncover them. If you know these four sentences, you can start the essay.</p><ol class="skel">${p.paras.map(x=>`<li>${x.point}</li>`).join('')}</ol><h2>Then, the quotes</h2><p>Put all twelve quotes into the right paragraph.${b!=null?` Your best score is <b>${b}%</b>.`:''}</p><div class="ctl"><button class="main" id="tgo">Start</button></div><h2>Learn the words</h2><p>The gym will teach you only the quotes in this essay, a few at a time.</p><p><a class="golink" href="#gym-${p.key.replace('/','-')}">Practise these twelve quotes in the gym</a></p>`); hide('.skel li'); $('#tgo').onclick=ask; };
 const ask=()=>{ const {u,i}=Q[n]; frame(app,p,'test',`<div class="track"><i style="width:${n/12*100}%"></i></div><p class="by">Quote ${n+1} of 12. Which paragraph does it belong in?</p><blockquote>${say(u.e)}</blockquote><div class="opts">${p.paras.map((x,j)=>`<button data-j="${j}">${j+1}. ${x.point}</button>`).join('')}</div><div id="pfb" aria-live="polite"></div>`);
  press('.opts',b=>{const y=+b.dataset.j===i;$$('.opts button').forEach(z=>{z.disabled=true;if(+z.dataset.j===i)z.classList.add('right');});if(y)ok++;else{b.classList.add('wrong');bad.push(Q[n]);}$('#pfb').innerHTML=`<p class="why"><span class="${y?'good':'miss'}">${y?'Yes.':'Not this time.'}</span> ${inline(u.x)}</p><button class="main" id="tnx">${n<11?'Next quote':'See your score'}</button>`;$('#tnx').onclick=()=>{n++;n<12?ask():end();};$('#tnx').focus({preventScroll:true});}); };
 const end=()=>{ const pc=Math.round(ok/12*100); if(!(got(p).best>=pc)) put(p,{best:pc}); frame(app,p,'test',`<p class="stem">You placed ${ok} out of 12.</p>${bad.length?`<p>Look at these again:</p><ul>${bad.map(({u,i})=>`<li><b>${say(u.e)}</b> Paragraph ${i+1}: ${p.paras[i].point}</li>`).join('')}</ul>`:'<p>Every quote is in the right place.</p>'}<div class="ctl"><button class="main" id="tag">Take it again</button><a class="golink" href="#gym-${p.key.replace('/','-')}">Learn the words in the gym</a></div>`); $('#tag').onclick=()=>test(app,p); };
 start(); }

function context(app){ app.innerHTML=`<div class="band topic"><div><p class="crumb"><a href="#plans-${book}">Essay plans</a> · ${BOOKS[book][0]}</p><h1>Key context</h1><p>Learn these ${facts[book].length} facts. Put at least one in every paragraph, next to the point that it explains.</p></div></div><div class="wrap plan1"><div class="ctl"><button id="chd">Cover the facts</button></div><div class="plctx">${facts[book].map(f=>`<article><h2>${f.n}</h2><p class="cf">${inline(f.t)}</p><p class="by"><b>Use it for:</b> ${f.at.length?[...new Set(f.at)].map(p=>`<a href="#${url(p)}">${p.name}</a>`).join(', '):'any essay'}</p></article>`).join('')}</div></div>`; $('#chd').onclick=()=>hide('.cf'); }

return {ps,uses,quotesOf,for:id=>Object.values(ps).filter(p=>p.N.includes(id)),url,
 pages:()=>[...books.flatMap(b=>['plans-'+b,`plans-${b}-intro`,...(CONTEXT[b]?[`plans-${b}-context`]:[])]),...Object.values(ps).flatMap(p=>TABS.map(([k])=>url(p)+(k?'-'+k:'')))],
 name:h=>{const m=h.match(/^plans-(mice|inspector|macbeth)-(.+?)(?:-(intro|test|[1-4]))?$/), p=m&&ps[m[1]+'/'+m[2]];return p?p.name:'Essay plans';},
 draw(app,h){ const m=h.match(/^plans-(mice|inspector|macbeth)(?:-(.+))?$/); if(m) book=m[1]; app.dataset.sec=sec[book]; const r=m?.[2]; if(!r) return home(app); if(r==='intro') return intro(app); if(r==='context'&&CONTEXT[book]) return context(app);
  const t=r.match(/^(.+?)-(intro|test|[1-4])$/), p=ps[book+'/'+(t?t[1]:r)]; if(!p) return home(app); const k=t?t[2]:''; k===''?whole(app,p):k==='intro'?intro(app,p):k==='test'?test(app,p):paragraph(app,p,k-1); }};
})();
