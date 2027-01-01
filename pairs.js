// The poems, two at a time: #pairs and #pair-<id>. Each page is a set of notes on two poems with the same four headings every time, so the page is easy to picture in the exam.
// FACT: poem | who speaks | what happens | form | feeling.
// PAIRS: "=== id | poem A | poem B | the questions it suits", S how they are alike, D the big difference, then four points (1 situation, 2 images, 3 form, 4 ending):
// "1 point", "A quote ids" and "B quote ids" (bank.js), with "a" and "b" for a fact about the form or the ending, and "= the comparison". W = the first point written out as a paragraph.
// Do not rename ids: learnt pages are saved under them in the document "pairs".
const PAIRFACT=`
if | A father, to his son | He lists everything that a good man must be able to do. | One sentence of 32 lines, in four equal stanzas | Calm and sure
prayer | A child who has not been born | It begs for protection from the world that adults have made. | Stanzas that mostly get longer, until a last line of three words | Frightened and desperate
blessing | Somebody watching, who speaks to us | A water pipe bursts in a poor, dry place, and everyone runs to collect the water. | Four uneven stanzas with no regular rhyme | Worried, then joyful
tongue | Somebody who has moved to an English-speaking country | The speaker is afraid of losing Gujarati, and it grows back in a dream. | Free verse, with Gujarati in the centre | Worried, then hopeful
half-past | An adult, looking back at a small boy | The boy is kept in until half-past two, but nobody has taught him to tell the time. | Three-line stanzas with no regular rhyme | Gentle and funny
piano | A man, remembering his childhood | A woman’s singing takes him back to his mother’s piano. | Three stanzas of long rhyming couplets | Full of longing
hide | A voice inside the game, telling the child what to do | A child hides so well that the others give up and leave. | One long stanza in the present tense | Excited, then lonely
sonnet | A speaker who wants to define love | The speaker argues that true love never changes. | A Shakespearean sonnet | Certain
belle | A stranger, and then a sick knight | The knight meets a beautiful lady, falls asleep and wakes up alone. | A ballad that ends where it began | Haunted
thirty-nine | A woman whose father has died | Everyday jobs remind her of what he taught her. | Very short lines with no rhyme | Sad, then proud
war | A narrator, describing “he” | A photographer develops pictures of war in the safety of England. | Four equal stanzas with a regular rhyme | Bitter
tyger | A speaker amazed by a tiger | The speaker asks what kind of god could have made it. | Rhyming couplets with a strong beat, made almost entirely of questions | Full of wonder and fear
duchess | A duke, to a visitor | He shows off a portrait of his last wife, and hints that he had her killed. | A dramatic monologue in one long stanza | Proud and cold
half-caste | A man of mixed race, to anyone who uses the word | He shows how foolish the insult is. | Short lines in dialect, with hardly any punctuation | Funny, then serious
gentle | A son, to his dying father | He tells his father to fight against death. | A villanelle, with two lines that keep returning | Desperate
remember | A woman who expects to die, to the person she loves | She asks to be remembered, and then says that they may forget her. | A Petrarchan sonnet with a turning point | Gentle and calm`;
const PAIRTEXT=`
=== piano-nine | piano | thirty-nine | Parents // Memories // Feelings towards another person
S In both poems an adult remembers a parent with love, and something ordinary brings the memory back.
D Lawrence is broken by his memories, whereas Walker is made stronger by hers.
1 Both speakers miss a parent from long ago.
A piano-feet,piano-dusk
B nine-miss,nine-tired
= Lawrence remembers his mother as a small child would, through touch and sound, whereas Walker remembers her father as an adult who understands how hard his life was.
2 Both poets use images to show how powerful memory is.
A piano-insidious,piano-flood
B nine-dancing,nine-sharing
= Lawrence’s memories attack him and sweep him away, whereas Walker’s are warm and full of movement, and she enjoys them.
3 Both poets make the shape of the poem sound like remembering.
a The long lines and rhyming couplets flow like the song he is listening to.
A piano-boom
b The very short lines have no rhyme, so her memories seem to come one at a time.
B nine-escape,nine-beating
= Lawrence’s form carries him along against his will, whereas Walker’s stops and starts, as if she is choosing what to say.
4 Both poems end by showing what the memory has done to the speaker.
A piano-manhood,piano-weep
B nine-woman
= Lawrence ends as a weeping child who is stuck in the past, whereas Walker ends in the present, as the woman her father helped to make.
W Both speakers miss a parent from long ago. Lawrence remembers sitting under the piano and touching “the small, poised feet of a mother”. This precise detail is at a child’s height, so we see her as he did. The adjective “poised” makes her sound elegant and calm, and it shows how much he admired her. The poem opens “Softly, in the dusk”, and the soft s sounds are like the start of a dream. Walker’s loss is stated much more simply. “How I miss my father” is a plain sentence that anyone could say, and it comes back later with an exclamation mark, as if the feeling has grown while she was writing. She also remembers that he was “so tired”. This is a very short line, and it sounds worn out itself. Lawrence remembers as a small child would, whereas Walker looks back as an adult who understands how hard her father’s life was.

=== past-hide | half-past | hide | Childhood // Memories // A moment in time // Learning something
S In both poems a child is left alone and forgotten, and learns something about other people.
D Fanthorpe’s boy finds a magical kind of freedom, whereas Scannell’s child finds out what loneliness is.
1 Both poets put us inside the mind of a child.
A past-wrong
B hide-loud,hide-salty
= Fanthorpe’s boy begins the poem frightened of an adult, whereas Scannell’s child begins it excited and sure of winning. The two poems then move in opposite directions.
2 Both poets use the senses to make time slow down.
A past-click,past-nail
B hide-bites,hide-garden
= Silence is peaceful for Fanthorpe’s boy, whereas everything around Scannell’s child seems to turn against him.
3 Both poets use form to copy how the child feels.
a The three-line stanzas are as simple as the boy’s thoughts, and the brackets let an adult voice smile at the memory.
A past-forget
b It is one long stanza with no breaks, so we are shut in with the child and there is no escape.
B hide-dumb
= Fanthorpe’s brackets remind us that the boy grew up safely, whereas Scannell’s present tense keeps us trapped in the moment.
4 Both poems end with a child who has been forgotten.
A past-clockless,past-scuttle
B hide-where
= Fanthorpe’s boy is fetched and remembers the experience with wonder, whereas nobody comes for Scannell’s child, and the poem stops on a question.

=== if-prayer | if | prayer | Advice // The future // Strong opinions // A difficult world
S Both poets look at a young life in a hard world.
D Kipling trusts his son to cope, whereas MacNeice’s child is certain that the world will destroy it.
1 Both poets show that the world is dangerous for somebody young.
A if-head,if-impostors
B prayer-lies,prayer-light
= Kipling’s father gives advice because he believes that his son can succeed, whereas MacNeice’s child has to beg for help because it cannot protect itself.
2 Both poets use images of power and control.
A if-dream,if-tools
B prayer-robot,prayer-cog
= In Kipling’s images a person stays in charge, even with “worn-out tools”, whereas in MacNeice’s images the person becomes the tool and somebody else is in charge.
3 Both poets build up pressure through repetition.
a “If” is repeated through one sentence of 32 lines, so we have to be patient to reach the end.
A if-hold
b Nearly every stanza opens in the same way, like a prayer, and most of them get longer as the fear grows.
B prayer-born
= Kipling’s four equal stanzas are as steady as the man he describes, whereas MacNeice’s uneven lines look as if they are falling down the page.
4 Both poets save their most important idea for the last line.
A if-minute,if-son
B prayer-kill
= Kipling ends with a warm reward for everything that the son has done, whereas MacNeice ends with a demand that shocks us, because the child would rather die than be used.

=== gentle-remember | gentle | remember | Death // Loss // Loving relationships // Parents
S Both poets speak directly to somebody they love about death.
D Thomas wants his father to fight death, whereas Rossetti accepts it and tries to comfort the person she will leave behind.
1 Both speakers find it hard to let go of somebody they love.
A gentle-burn
B rem-hand,rem-day
= Thomas gives orders, because he is the one who will be left behind, whereas Rossetti asks quietly, because she is the one who is leaving.
2 Both poets use images to show what they think death is.
A gentle-lightning,gentle-blinding
B rem-silent
= Thomas uses light and fire, so life is something to hold on to, whereas Rossetti’s death is only a quiet place that is far away.
3 Both poets use a strict form to hold in strong feelings.
a The villanelle brings back the same two lines again and again, because he cannot accept what is happening.
A gentle-light,gentle-rage
b The sonnet turns at line 9, and this is the moment when she stops thinking of herself.
B rem-turn,rem-yet
= Thomas’s form goes round in circles and never moves on, whereas Rossetti’s form lets her change her mind.
4 Both poems end with love.
A gentle-father,gentle-curse
B rem-smile
= Thomas would accept even a curse from his father, as long as he is still alive, whereas Rossetti would accept being forgotten, as long as the person she loves is happy.

=== sonnet-remember | sonnet | remember | Love // Loving relationships // Time
S Both poets believe that true love is stronger than time and death.
D Shakespeare is completely certain about what love is, whereas Rossetti changes her mind because she cares about somebody’s feelings.
1 Both poets show that love joins two people closely.
A son-minds,son-alters
B rem-hand
= Shakespeare defines love for the whole world, whereas Rossetti speaks to one person and describes one pair of hands.
2 Both poets use images to show what love has to survive.
A son-mark,son-tempests
B rem-silent,rem-day
= Shakespeare’s images are huge, like storms and the sea, whereas Rossetti’s are small and private, and this makes her love feel more real.
3 Both poets choose a sonnet, which is the traditional form for love.
a Each group of four lines gives a bigger image, so the sonnet works like an argument.
A son-fool,son-doom
b The eight lines and the six lines do different jobs. The first part asks, and the second part gives.
B rem-yet
= Shakespeare’s sonnet grows more and more certain, whereas Rossetti’s sonnet turns round at “Yet”.
4 Both poems end with a strong statement about love.
a The last two lines rhyme, so they sound like a confident last word.
A son-writ
B rem-smile
= Shakespeare ends by daring anyone to say that he is wrong, whereas Rossetti ends by giving up what she wanted, and her kindness proves her love.

=== duchess-belle | duchess | belle | Power and control // Telling a story // Relationships between men and women
S In both poems a man tells his own version of a story about a woman who is not there to answer.
D The Duke has all the power, whereas the knight has lost all of his.
1 Both speakers describe a woman whom they do not understand.
A duke-last,duke-glad
B belle-wild,belle-strange
= The Duke speaks as if he owned his wife, whereas the knight speaks as if the lady had owned him. In both poems we hear only the man’s side.
2 Both poets use symbols to show who has the power.
A duke-curtain,duke-alive
B belle-lily,belle-thrall
= The Duke has turned a woman into an object that he can cover up, whereas Keats turns the man into the prisoner.
3 Both poets use the way the story is told to make us doubt the speaker.
a Only the Duke speaks, in one long stanza that nobody can interrupt, and the murder is one short moment in the middle.
A duke-stoop,duke-commands
b It is a ballad, like an old song, and the last line of each stanza is short, as if something has been cut off.
B belle-loiter
= We doubt the Duke because he is so calm, whereas we doubt the knight because he is so ill and lost.
4 Both endings show that nothing has been put right.
A duke-neptune
B belle-birds,belle-hill
= The Duke goes on to his next marriage without any punishment, whereas the knight cannot move on at all.

=== tyger-belle | tyger | belle | Power // Mystery // Beauty and danger // Strong feelings
S Both poets are fascinated by something that is beautiful and dangerous.
D Blake is amazed by power and wants to know where it comes from, whereas Keats shows us what it does to its victim.
1 Both poets describe something that is beautiful and frightening at the same time.
A tyger-bright,tyger-symmetry
B belle-wild
= Blake’s danger is easy to see because it burns in the dark, whereas the knight notices it only when it is too late.
2 Both poets use images to show how strong this power is.
A tyger-hammer,tyger-grasp
B belle-lily,belle-thrall
= Blake’s images are about strength and making things, whereas Keats’s are about sickness and slavery.
3 Both poets use rhythm to cast a kind of spell.
a The short lines and strong, regular beat sound like a hammer or a heartbeat.
A tyger-skies
b The ballad moves slowly, and the last line of each stanza is short, like a breath that runs out.
B belle-loiter
= Blake’s rhythm is full of energy, whereas Keats’s rhythm sounds tired and empty.
4 Both poems go back to their beginning, so the mystery is never solved.
A tyger-lamb,tyger-dare
B belle-birds,belle-pale
= Blake changes one word, and the question becomes more frightening, whereas in Keats nothing has changed, and the knight is only the latest victim.

=== war-blessing | war | blessing | Suffering // War // Powerful images // Difficult situations
S Both poets show real suffering to readers who live in comfort.
D Duffy is angry with us because we do not care, whereas Dharker wants us to share a moment of joy.
1 Both poets make us look at people who suffer.
A war-alone,war-spools
B blessing-pod
= Duffy shows us suffering through one lonely man and his photographs, whereas Dharker shows a whole community that lives with it every day.
2 Both poets use religious images to show how serious the subject is.
A war-grass,war-ghost
B blessing-god,blessing-crowd
= Duffy’s religion belongs to a funeral, whereas Dharker’s belongs to a celebration, in which water is a gift from God.
3 Both poets match the shape of the poem to its subject.
a The four stanzas are equal and the rhyme is regular, because the photographer is trying to put horror in order.
A war-rows
b The first stanza is short and dry. Then the lines run on and pour out, like the water.
B blessing-silver
= Duffy’s form is tightly controlled, whereas Dharker lets hers burst open when the pipe does.
4 Both endings leave us feeling uncomfortable.
A war-agonies,war-care
B blessing-hands,blessing-bones
= Duffy blames the reader directly, whereas Dharker shows us happy children, and then reminds us how small and weak they are.

=== caste-tongue | half-caste | tongue | Identity // Language // Cultural issues // Strong opinions
S Both poets defend a part of themselves that other people do not understand.
D Agard is confident and attacks other people’s ignorance, whereas Bhatt is afraid of losing something inside herself.
1 Both speakers talk to “you”, and make us think about who they are.
A caste-leg,caste-explain
B tongue-lost
= Agard makes fun of the listener and gives orders, whereas Bhatt asks the listener to imagine her problem.
2 Both poets use images to explain what it feels like.
A caste-weather,caste-shadow
B tongue-rot,tongue-stump
= Agard’s images are silly on purpose, to prove that the insult makes no sense, whereas Bhatt’s are living things that can die or grow.
3 Both poets break the rules of standard English.
a He uses dialect, and hardly any punctuation or capital letters.
A caste-mind
b She puts Gujarati in the centre of the poem, so English readers feel shut out, as she has felt.
B tongue-knots
= Agard changes the English language to fit his own voice, whereas Bhatt puts another language right in the middle of it.
4 Both poems end with the speaker feeling stronger.
A caste-story
B tongue-bud,tongue-blossoms
= Bhatt’s problem is solved, because her language flowers again, whereas Agard keeps half of his story back until the listener learns to respect him.
`;
const Pairs=(()=>{
const HEAD=['The situation','The images','Form and structure','The ending'], F={}, L=[], $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], say=e=>`“${e.plain.replace(/ \/ /g,' / ')}”`;
for(const l of PAIRFACT.trim().split('\n')){ const [id,...x]=l.split(' | '); if(!TEXTS[id]||x.length!==4) throw Error('Pair fact '+l); F[id]=x; }
for(const c of PAIRTEXT.trim().split(/^=== /m).filter(Boolean)){ const [h,...R]=c.trim().split('\n'), [id,a,b,when]=h.split(' | '), p={id,a,b,when:when.split(' // '),pts:[]}; let x; const Q=(t,k)=>t.split(',').map(i=>{if(QUOTE[i]?.text!==k) throw Error(id+' quote '+i);return QUOTE[i];});
 for(const l of R){ const k=l[0], t=l.slice(2); if(/[1-4]/.test(k)) p.pts.push(x={point:t,A:[],B:[]}); else if(k==='A') x.A=Q(t,a); else if(k==='B') x.B=Q(t,b); else if(k==='a'||k==='b') x[k]=t; else if(k==='=') x.cmp=t; else if(k) p[k]=t; }
 const all=p.pts.flatMap(x=>[...x.A,...x.B]); if(!F[a]||!F[b]||!p.S||!p.D||p.pts.length!==4||p.pts.some(x=>!x.A.length||!x.B.length||!x.cmp||x.A.length+x.B.length+(x.a?1:0)+(x.b?1:0)<3)||new Set(all).size!==all.length) throw Error('Pair '+id); L.push(p); }
const name=p=>`${TEXTS[p.a].name} and ${TEXTS[p.b].name}`, done=p=>!!(Store.data.pairs||{})[p.id]; let view='full';
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const wordy=e=>e.z?`<li><b class="pee">Word</b> <span>${inline(e.z.replace(/^([^:]+):/,'<b>“$1”:</b>'))}</span></li>`:`<li><b class="pee">It shows</b> <span>${inline(e.p)}</span></li>`;
const q=e=>`<div class="pq"><p class="qw">${say(e)}</p><ol><li><b class="pee">Method</b> <span>${inline(e.m)}</span></li>${wordy(e)}</ol></div>`;
function home(app){ app.innerHTML=`<div class="band"><div><h1>Poems in pairs</h1><p>The anthology question always asks you to compare two poems. Learn them together, one pair to a page.</p></div></div><div class="wrap plix"><div class="pick" id="pbk" role="group" aria-label="Book">${Plans.books.map(b=>`<button data-b="${b}" aria-pressed="false">${BOOKS[b][0]}</button>`).join('')}<button data-b="" aria-pressed="true">Poems</button></div>
 <ol class="path"><li><a href="#comparing-learn"><b>How to compare</b><span>What earns the 30 marks</span></a></li><li><a href="#pairs" data-to="pl"><b>The pairs</b><span>${L.filter(done).length} of ${L.length} learnt</span></a></li><li><a href="#gym"><b>Quote gym</b><span>Which words to choose</span></a></li><li><a href="#essays"><b>Practice questions</b><span>Try one, then see a plan</span></a></li></ol>
 <section id="pl"><h2>The pairs</h2><p>Every page has the same four points in the same order: <b>the situation, the images, form and structure,</b> and <b>the ending</b>. That is your four paragraphs, whatever the question is.</p><div class="thl">${L.map(p=>`<a href="#pair-${p.id}"><b>${name(p)}</b><span>${p.when.join(', ')}</span>${done(p)?'<small>Learnt ✓</small>':''}</a>`).join('')}</div></section>
 <section><h2>If the exam names one poem</h2><p>You choose the second poem. Use this list, and you will not have to decide under pressure.</p><div class="tablewrap"><table><thead><tr><th>Poem in the question</th><th>Compare it with</th></tr></thead><tbody>${POEMS.map(([id,n])=>`<tr><td><a href="#${id}-learn">${n}</a></td><td>${L.filter(p=>p.a===id||p.b===id).map(p=>`<a href="#pair-${p.id}">${TEXTS[p.a===id?p.b:p.a].name}</a>`).join(' or ')}</td></tr>`).join('')}</tbody></table></div></section></div>`;
 $('#pbk').onclick=e=>{const b=e.target.closest('button');if(b?.dataset.b)location.hash='plans-'+b.dataset.b;}; $('[data-to]').onclick=e=>{e.preventDefault();$('#pl').scrollIntoView();}; }
function page(app,p){ const A=TEXTS[p.a], B=TEXTS[p.b], i=L.indexOf(p), nx=L[i+1];
 const col=(t,f,Q)=>`<div class="pcol"><p class="pn">${t.name}</p>${f?`<p class="ff"><b>Form:</b> ${f}</p>`:''}${Q.map(q).join('')}</div>`;
 app.innerHTML=`<div class="band topic"><div><p class="crumb"><a href="#pairs">Poems in pairs</a></p><h1>${name(p)}</h1><p>Use this page for questions about ${p.when.map(x=>x[0].toLowerCase()+x.slice(1)).join(', ').replace(/, ([^,]*)$/,' or $1')}.</p></div></div><div class="wrap plan1 pairp"><div class="plbar"><div class="pick" id="plv" role="group" aria-label="View">${[['full','Everything'],['bones','Points and quotes'],['test','Cover it up']].map(([k,t])=>`<button data-v="${k}" aria-pressed="${k===view}">${t}</button>`).join('')}</div><span>30 marks, 40 minutes.</span></div>
 <div data-v="${view}"><section class="pf"><h2>Quick facts</h2><table class="pft"><thead><tr><td></td><th>${A.name}<small>${A.by}</small></th><th>${B.name}<small>${B.by}</small></th></tr></thead><tbody>${['Who speaks','What happens','Form','Feeling'].map((h,k)=>`<tr><th>${h}</th><td>${F[p.a][k]}</td><td>${F[p.b][k]}</td></tr>`).join('')}</tbody></table>
 <div class="sd"><p><b>Alike:</b> ${p.S}</p><p><b>Different:</b> ${p.D}</p></div><p class="gn">Put these two sentences together and you have your introduction.</p></section>
 ${p.pts.map((x,k)=>`<section class="para"><div class="ph"><span>${k+1}</span><div><p class="askq">${HEAD[k]}</p><h2>${x.point}</h2></div></div><div class="pcols">${col(A,x.a,x.A)}${col(B,x.b,x.B)}</div><p class="cmp"><b>Compare:</b> ${x.cmp}</p></section>`).join('')}
 ${p.W?`<section class="wout"><h2>The first point as a paragraph</h2><p class="model">${p.W}</p></section>`:`<p class="wout">To see a point written out as a full paragraph, look at the end of <a href="#pair-piano-nine">Piano and Poem at Thirty-Nine</a>.</p>`}</div>
 <section id="ptest"><h2>Test yourself</h2><p>Which point does each quote belong to? You will have the poems in the exam, so what matters is knowing where to look.</p><div class="ctl"><button class="main" id="tgo">Start</button><button id="pdn">${done(p)?'Learnt ✓':'Mark this page as learnt'}</button></div></section>
 <p class="tlink"><b>More on each poem:</b> <a href="#${p.a}-learn">${A.name}</a> · <a href="#${p.b}-learn">${B.name}</a></p><p class="ctl">${nx?`<a class="golink" href="#pair-${nx.id}">Next pair: ${name(nx)}</a>`:'<a class="golink" href="#essays">Now try a practice question</a>'}</p></div>`;
 $('#plv').onclick=e=>{const b=e.target.closest('button');if(!b)return;view=b.dataset.v;const y=scrollY;page(app,p);scrollTo(0,y);}; if(view==='test') Plans.hide('.pq .qw,.pq li,.cmp,.ff,.ph h2,.pft tbody td,.sd p');
 $('#pdn').onclick=()=>{Store.save('pairs',{[p.id]:done(p)?0:1});$('#pdn').textContent=done(p)?'Learnt ✓':'Mark this page as learnt';};
 $('#tgo').onclick=()=>{ const Q=mix(p.pts.flatMap((x,k)=>[...x.A,...x.B].map(e=>({e,k,x})))), box=$('#ptest'); let n=0, ok=0; const miss=[];
  const ask=()=>{const {e,k,x}=Q[n];box.innerHTML=`<h2>Test yourself</h2><div class="track"><i style="width:${n/Q.length*100}%"></i></div><p class="by">Quote ${n+1} of ${Q.length}, from ${TEXTS[e.text].name}</p><blockquote>${say(e)}</blockquote><div class="opts">${p.pts.map((y,j)=>`<button data-j="${j}"><small>${HEAD[j]}</small>${y.point}</button>`).join('')}</div><div id="pfb" aria-live="polite"></div>`;
   box.querySelector('.opts').onclick=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const y=+b.dataset.j===k;box.querySelectorAll('.opts button').forEach(z=>{z.disabled=true;if(+z.dataset.j===k)z.classList.add('right');});if(y)ok++;else{b.classList.add('wrong');miss.push(Q[n]);}$('#pfb').innerHTML=`<p class="why"><span class="${y?'good':'miss'}">${y?'Yes.':'Not this time.'}</span> ${inline(e.m)}</p><p><b>Compare:</b> ${x.cmp}</p><button class="main" id="tnx">${n<Q.length-1?'Next quote':'See your score'}</button>`;$('#tnx').onclick=()=>{n++;n<Q.length?ask():end();};$('#tnx').focus({preventScroll:true});$('#tnx').scrollIntoView({block:'nearest'});};};
  const end=()=>{box.innerHTML=`<h2>Test yourself</h2><p class="stem">You placed ${ok} out of ${Q.length}.</p>${miss.length?`<ul>${miss.map(({e,k})=>`<li><b>${say(e)}</b> ${HEAD[k]}</li>`).join('')}</ul>`:''}<div class="ctl"><button class="main" id="tag">Back to the page</button></div>`;$('#tag').onclick=()=>{page(app,p);$('#ptest').scrollIntoView();};}; ask(); }; }
return {L,name,done,for:id=>L.filter(p=>p.a===id||p.b===id),pages:()=>['pairs',...L.map(p=>'pair-'+p.id)],title:h=>{const p=L.find(p=>'pair-'+p.id===h);return p?name(p):'Poems in pairs';},draw(app,h){app.dataset.sec=2;const p=L.find(p=>'pair-'+p.id===h);p?page(app,p):home(app);}};
})();
