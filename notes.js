// Turns the plain-text notes in topics/ into pages. The format, by example:
//   learn:  "## id | menu name | 1.1, 1.2" starts a section, "# Title", "### Subheading", "- bullet", "1. step", "| table | row |",
//           "@name args" draws a diagram or animation, "!!! Title" ... "!!!" is an orange exam box, "M. point" is a marking point,
//           "~ " in front of a line, or "~~~" around several, marks it as extra (hidden by "Essentials only").
//   **bold**, [text](#link).
// exam: "# marks | title @spec point", then any introduction, "(q) the question", "I. the argument in one or two sentences",
//   "P. " for each paragraph of the plan, "point // evidence // why it matters" (30 mark poetry: "point // this poem // the other poem"),
//   "J. conclusion", "(a) part of a top answer", "- something a top answer has", "> watch out". CHECK adds the usual checklist for each kind of question.
const TOPICS={};
const EXAMS='https://qualifications.pearson.com/content/dam/pdf/International-GCSE/English-Literature/2016/Exam-materials/4et1-0';
const SERIES={'23':['20230824','June 2023'],'25j':['20250123','November 2024'],'25':['20250821','June 2025'],'26':['20260122','November 2025']};
// "@src r1-25 m2-26": r = examiner report, m = mark scheme, then the paper and the series.
const srcLink=s=>{const m=s.match(/^([mr])([12])-(\w+)$/);if(!m||!SERIES[m[3]])throw Error('Bad source '+s);const [,k,p,y]=m,[d,n]=SERIES[y];return `<a href="${EXAMS}${p}-${k==='m'?'rms':'pef'}-${d}.pdf">${k==='m'?'mark scheme':'examiner report'}, ${n} (Paper ${p})</a>`;};
const CHECK={20:['Quotes from the start, middle and end of the poem','Language, form and structure, analysed together','The effect on the reader every time','The question’s key word in every paragraph'],30:['Both poems in every main paragraph','Language, form and structure, analysed together','Short quotes, each one explained','Words such as “whereas” and “similarly” to compare','The question’s key word in every paragraph'],31:['Moments from the beginning, middle and end','Short quotes, each one explained','Stagecraft: directions, entrances, dramatic irony','Priestley’s purpose and the effect on the audience','The question’s key word in every paragraph'],32:['Moments from the beginning, middle and end','Short quotes, each one explained','Context inside the paragraphs, not at the start','Shakespeare’s methods and the effect on the audience','The question’s key word in every paragraph'],40:['Moments from the beginning, middle and end','Context inside the paragraphs, not at the start','Events or short quotes as proof','A personal view, with reasons','The question’s key word in every paragraph']}; // 31 and 32 are the two 30 mark questions on Paper 2
const chem=s=>s; 
const inline=s=>chem(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*([^*\n]+)\*/g,'<i>$1</i>').replace(/\[([^\]]+)\]\((.+?)\)/g,'<a href="$2">$1</a>');
const BODY=new Set(['poem','asked','bars','lines','stats','web','versus','steps','scale']); // these read the lines below them, up to ">>"
const DIAGRAM={}; // name -> function(args, text block) returning HTML
function blocks(src){
 const L=src.split('\n'); let out='', i=0, list=null;
 const close=()=>{ if(list){ out+=`</${list==='ms'?'ol':list}>`; list=null; } };
 const item=(k,t)=>{ if(list!==k){ close(); out+=k==='ms'?'<ol class="ms">':`<${k}>`; list=k; } const x=t.startsWith('~ '); out+=`<li${x?' class="extra"':''}>${inline(x?t.slice(2):t)}</li>`; };
 for(;i<L.length;i++){ let s=L[i].trim(), m; if(!s){ close(); continue; }
  if(m=s.match(/^- (.*)/)){ item('ul',m[1]); continue; } if(m=s.match(/^\d+\. (.*)/)){ item('ol',m[1]); continue; } if(m=s.match(/^M\. (.*)/)){ item('ms',m[1]); continue; }
  close();
  const until=end=>{ const b=[]; for(i++;i<L.length&&L[i].trim()!==end;i++) b.push(L[i]); return b.join('\n'); };
  if(s==='~~~'){ out+=`<div class="extra">${blocks(until('~~~'))}</div>`; continue; }
  if(m=s.match(/^!!! (.*)/)){ out+=`<aside class="exam"><h4>${inline(m[1])}</h4>${blocks(until('!!!'))}</aside>`; continue; }
  let x=''; if(s.startsWith('~ ')){ x=' class="extra"'; s=s.slice(2); }
  if(m=s.match(/^(#{1,4}) (.*)/)){ const n=[0,2,2,3,5][m[1].length]; out+=`<h${n}${x}>${inline(m[2])}</h${n}>`; continue; }
  if(m=s.match(/^@src (.*)/)){ out+=`<p class="src">Based on: ${m[1].split(/\s+/).map(srcLink).join(', ')}</p>`; continue; }
  if(m=s.match(/^@(\w+) ?(.*)/)){ let args=m[2], body=''; if(BODY.has(m[1])||args.endsWith('<<')){ args=args.replace(/<<$/,'').trim(); body=until('>>'); } const d=DIAGRAM[m[1]]; if(!d) throw Error('No diagram '+m[1]); out+=x?`<div${x}>${d(args,body)}</div>`:d(args,body); continue; }
  if(s.startsWith('|')){ const R=[]; for(;i<L.length&&L[i].trim().startsWith('|');i++) R.push(L[i].trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim())); i--;
   const row=(r,t)=>{const y=r[0].startsWith('~ ');return `<tr${y?' class="extra"':''}>${r.map((c,j)=>`<${t}>${inline(j||!y?c:c.slice(2))}</${t}>`).join('')}</tr>`;};
   out+=`<div class="scroll"><table${R[0].length>2?' class="stack"':''}><thead>${row(R[0],'th')}</thead><tbody>${R.slice(1).map(r=>row(r,'td')).join('')}</tbody></table></div>`; continue; }
  out+=`<p${x}>${inline(s)}</p>`;
 }
 close(); return out;
}
function topic(id,t){
 const cut=(s,re)=>s.trim().split(re).filter(x=>x.trim());
 const sections=cut(t.learn,/^## /m).map(s=>{const n=s.indexOf('\n'),[sid,nav,spec]=s.slice(0,n).split('|').map(x=>x.trim());return {id:sid,nav,spec:spec.split(/,\s*/).filter(Boolean),html:blocks(s.slice(n+1))};});
 const recap=cut(t.recap,/^# /m).map(s=>{const [h,...r]=s.trim().split('\n');return [inline(h),[],r.filter(x=>x.trim()).map(x=>inline(x.trim().replace(/^- /,'')))];});
 const quiz=cut(t.quiz,/^\? /m).map(s=>{const L=s.trim().split('\n').map(x=>x.trim()),[q,sp]=L[0].split(/ @(?=[A-Z]\d+[a-z]$)/);const g=c=>L.filter(x=>x.startsWith(c+' ')).map(x=>inline(x.slice(2)));const o=[...g('='),...g('-')];if(!sp||o.length<3||g('=').length!==1||!g('>').length||new Set(o).size!==o.length)throw Error(id+' quiz: '+q);return [inline(q),o,g('>').join(' '),sp];});
 const exam=cut(t.exam,/^# /m).map(s=>{const L=s.trim().split('\n').map(x=>x.trim()),[head,spec]=L[0].split(' @'),[mk,title]=head.split(' | '),e={kind:+mk,marks:+mk===31||+mk===32?30:+mk,title:inline(title||''),spec,intro:'',q:'',open:'',steps:[],judge:'',model:[],list:[],warn:''};let on='';
  for(const x of L.slice(1)){
   if(x.startsWith('(q) ')){e.q=inline(x.slice(4));on='q';} else if(!on) e.intro+=x+'\n'; else if(!x) continue;
   else if(x.startsWith('P. ')){const p=x.slice(3).split(' // ');if(p.length!==3)throw Error(id+' plan: '+x);e.steps.push(p.map(inline));}
   else if(x.startsWith('J. ')) e.judge=inline(x.slice(3)); else if(x.startsWith('I. ')) e.open=inline(x.slice(3)); else if(x.startsWith('(a) ')) e.model.push(inline(x.slice(4))); else if(x.startsWith('- ')) e.list.push(inline(x.slice(2))); else if(x.startsWith('> ')) e.warn=inline(x.slice(2)); else throw Error(id+' exam: '+x); }
  e.intro=blocks(e.intro); if(!CHECK[e.kind]||!spec||!e.q||!e.open||e.steps.length<3||!e.judge||!e.model.length) throw Error(id+' exam: '+title); e.list.push(...CHECK[e.kind]); return e; });
 TOPICS[id]={paper:t.paper||'',lead:t.lead,sections,recap,quiz,exam};
}
