// The "Quick learn" pages, made from bank.js and words.js: the quotes for each text, and the lists in LISTS. Each page has a self-test.
const FACTS=[], FPAGES=[];
{
const slug=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const add=(id,name,why,lead,heads,pages)=>{ const x={id,name,short:name,why,lead,pages:[],groups:[],flip:true};
 for(const [t,rows,key] of pages){ if(!rows.length) continue; const g={t,was:t,heads,say:[],rows:rows.map(c=>({c}))}, y={id:x.id+'-'+(key||slug(t)),name:t,set:x,groups:[g],flip:true}; x.groups.push(g); x.pages.push(y); FPAGES.push(y); }
 if(x.pages.length) FACTS.push(x); };
const q=e=>'“'+e.plain.replace(/ \/ /g,' ')+'”';
for(const L of (typeof LISTS==='undefined'?[]:LISTS)) add(...L);
for(const [id,[n]] of Object.entries(BOOKS)){ const L=BANK.filter(e=>e.text===id); if(L.length) add('q-'+id,n+' quotes','The most useful quotes first, then the rest','Quotes stick better in the quote gym. Use these lists for a quick look.',['Quote','What it proves','Zoom in'],[['The core quotes',L.filter(e=>e.core).map(e=>[q(e),e.p,e.z]),'core'],['More quotes',L.filter(e=>!e.core).map(e=>[q(e),e.p,e.z]),'more']]); }
add('q-poems','Anthology quotes','What each poem’s best phrases prove','You are given the poems in the exam. Learn which words to choose and why.',['Quote','What it proves','Method'],POEMS.map(([id,n])=>[n,BANK.filter(e=>e.text===id).map(e=>[q(e),e.p,e.m]),id]));
}
