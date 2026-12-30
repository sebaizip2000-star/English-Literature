// Charts, diagrams and other infographics, used from the notes as "@name args". Each returns an HTML string.
{
const T=(x,y,t,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}" ${c&&`class="${c}"`}>${t}</text>`;
const svg=(w,h,b,max=w,label='Diagram')=>`<svg viewBox="0 0 ${w} ${h}" width="${Math.round(max)}" style="max-width:${max}px" class="dg" role="img" aria-label="${label.replace(/["*]/g,'')}">${b}</svg>`;
const rows=b=>b.split('\n').map(x=>x.trim()).filter(Boolean), num=s=>{const n=parseFloat(s.replace(/,/g,''));if(isNaN(n))throw Error('Not a number: '+s);return n;};
const split=b=>{const L=rows(b);return [L.filter(x=>x[0]!=='>'),L.filter(x=>x[0]==='>').map(x=>`<figcaption>${inline(x.slice(1).trim())}</figcaption>`).join('')];};

// @bars Title | unit <<   "label | number | text shown (optional)" per line, "> how to use it in an essay"   >>
DIAGRAM.bars=(a,body)=>{const [t,u='']=a.split(' | '),[L,cap]=split(body),R=L.map(l=>l.split(' | ')),m=Math.max(...R.map(r=>num(r[1])));
 return `<figure class="chart"><h5>${inline(t)}${u?` <small>${u}</small>`:''}</h5><div class="bars">${R.map(r=>`<div><span>${inline(r[0])}</span><div><i style="width:calc((100% - 7.5em) * ${(num(r[1])/m).toFixed(4)})"></i><b>${r[2]||r[1]}</b></div></div>`).join('')}</div>${cap}</figure>`;};

// @lines Title | unit <<  "x | 1928 | 1930 ...", then "Name | 12 | 107 ..." (a dash for no figure), "> caption"  >>
DIAGRAM.lines=(a,body)=>{const [t,u='']=a.split(' | '),[L,cap]=split(body),R=L.map(l=>l.split(' | ')),xs=R[0].slice(1),S=R.slice(1).map(r=>[r[0],r.slice(1).map(v=>v==='-'?null:num(v))]),raw=S.flatMap(s=>s[1]).filter(v=>v!=null),hi=Math.max(...raw),st=[1,2,2.5,5,10].map(k=>k*10**Math.floor(Math.log10(hi/4))).find(k=>hi/k<=5)||hi/4,top=Math.ceil(hi/st)*st;
 // Years are placed to scale when every label starts with one.
 const yr=xs.map(x=>+(x.match(/\d{4}/)||[NaN])[0]+(/Nov|Dec/.test(x)?.85:/Jul|Sep/.test(x)?.6:/Mar/.test(x)?.2:0)),ok=yr.every(v=>!isNaN(v))&&yr.every((v,i)=>!i||v>yr[i-1]),W=640,x0=54,x1=W-(S.length>1?24+Math.max(...S.map(s=>s[0].length))*8.2:44),X=i=>ok?x0+(yr[i]-yr[0])/(yr.at(-1)-yr[0])*(x1-x0):x0+i/(xs.length-1)*(x1-x0),Y=v=>236-v/top*200,fmt=v=>v.toLocaleString('en-GB');
 let b='';for(let v=0;v<=top+1e-9;v+=st)b+=`<path d="M${x0} ${Y(v)}H${x1}" class="grid"/>`+T(x0-8,Y(v)+5,fmt(+v.toFixed(2)),'end','sm');
 let lx=-99;xs.forEach((x,i)=>{const w=x.length*4.6;if(X(i)-w<lx)return;lx=X(i)+w;b+=T(X(i),260,x,'middle','sm');});
 // End labels are nudged apart so that they never overlap.
 const E=S.map(([n,v],k)=>{let i=v.length-1;while(v[i]==null)i--;return {k,n,i,y:Y(v[i])};}).sort((p,q)=>p.y-q.y);E.forEach((e,i)=>{if(i&&e.y<E[i-1].y+19)e.y=E[i-1].y+19;});
 S.forEach(([n,v],k)=>{const p=v.map((y,i)=>y==null?null:[X(i),Y(y)]).filter(Boolean);b+=`<path d="M${p.map(q=>q.map(z=>z.toFixed(1))).join('L')}" class="sl" data-h="${k+1}"/>`+v.map((y,i)=>y==null?'':`<g class="pt2" data-h="${k+1}" tabindex="0"><circle cx="${X(i)}" cy="${Y(y)}" r="5"/><circle cx="${X(i)}" cy="${Y(y)}" r="16" class="hitc"/>${S.length===1?T(X(i),Y(y)-12,fmt(y),'middle','sm bd2'):''}<title>${n}, ${xs[i]}: ${fmt(y)}${u?' '+u:''}</title></g>`).join('');});
 if(S.length>1)E.forEach(e=>b+=T(x1+12,e.y+5,e.n,'start','sm bd2'));
 return `<figure class="chart"><h5>${inline(t)}${u?` <small>${u}</small>`:''}</h5>${S.length>1?`<p class="lg2">${S.map(([n],k)=>`<span data-h="${k+1}"><i></i>${n}</span>`).join('')}</p>`:''}<div class="wide">${svg(W,272,b,W,t)}</div><details><summary>Show the figures as a table</summary><div class="scroll"><table><thead><tr><th></th>${xs.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${S.map(([n,v])=>`<tr><th>${n}</th>${v.map(y=>`<td>${y==null?'–':fmt(y)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>${cap}</figure>`;};

// @stats <<  "big figure | what it is"  >>
DIAGRAM.stats=(a,b)=>`<div class="tiles2">${rows(b).map(l=>{const [n,t]=l.split(' | ');return `<div><b>${n}</b><span>${inline(t)}</span></div>`;}).join('')}</div>`;
// @chain cause > step > result
DIAGRAM.chain=a=>`<ol class="chain">${a.split(' > ').map(s=>`<li>${inline(s.trim())}</li>`).join('')}</ol>`;
// @web Middle <<  "Heading | short explanation"  >>: the factors behind one event
DIAGRAM.web=(a,b)=>`<figure class="web"><figcaption>${inline(a)}</figcaption><div>${rows(b).map((l,i)=>{const [n,t]=l.split(' | ');return `<div data-h="${i%5+1}"><b>${inline(n)}</b><span>${inline(t||'')}</span></div>`;}).join('')}</div></figure>`;
// @versus Left heading | Right heading <<  "left | right"  >>
DIAGRAM.versus=(a,b)=>{const [l,r]=a.split(' | '),R=rows(b).map(x=>x.split(' | '));return `<div class="versus">${[l,r].map((h,i)=>`<div><h5>${inline(h)}</h5><ul>${R.filter(x=>x[i]).map(x=>`<li>${inline(x[i])}</li>`).join('')}</ul></div>`).join('')}</div>`;};
// @steps Title | meter name (optional) <<  "label | what happened | 0 to 10 (optional)"  >>: one step at a time
DIAGRAM.steps=(a,b)=>{const [t,m]=a.split(' | '),R=rows(b).map(l=>l.split(' | '));return `<div class="steps2" data-steps><h5>${inline(t)}</h5><div class="dots" role="group" aria-label="${t}">${R.map((r,i)=>`<button data-i="${i}">${r[0]}</button>`).join('')}</div>${m?`<div class="gauge"><span>${m}</span><div><i></i></div></div>`:''}<div class="panes">${R.map((r,i)=>`<div data-p="${i}"${r[2]?` data-v2="${r[2]}"`:''}><b>${inline(r[0])}</b><p>${inline(r[1])}</p></div>`).join('')}</div><div class="ctl"><button data-go="-1">Back</button><button class="main" data-go="1">Next</button></div></div>`;};
// @q ids: quote cards. Each shows the words, the point, the method and a word to zoom in on
DIAGRAM.q=a=>`<div class="qcs">${a.trim().split(/\s+/).map(i=>{const e=QUOTE[i];if(!e)throw Error('No quote '+i);return `<div class="qc" data-core="${e.core?1:''}"><p class="qw">“${inline(e.t)}”</p><small>${e.s||e.where}</small><p>${inline(e.p)}</p><p class="qm"><b>${e.text==='mice'?'Context':'Method'}:</b> ${inline(e.m)}</p>${e.z?`<p class="qm"><b>Zoom in:</b> ${inline(e.z.replace(/^([^:]+):/,'“$1”:'))}</p>`:''}</div>`;}).join('')}</div>`;
// @say ids: only the words of the quotes, in a line, as a reminder of which ones to use
DIAGRAM.say=a=>`<p class="says">${a.trim().split(/\s+/).map(i=>{const e=QUOTE[i];if(!e)throw Error('No quote '+i);return `<span>“${e.plain.replace(/ \/ /g,' ')}”</span>`;}).join('')}</p>`;
// @asked <<  "what the question was about | session"  >>: real past questions, in our own words
DIAGRAM.asked=(a,b)=>`<div class="asked"><h5>${a||'How it has been asked'}</h5><ul>${rows(b).map(l=>{const [q,y]=l.split(' | ');return `<li>${inline(q)} <small>${y}</small></li>`;}).join('')}</ul></div>`;
// @gym: a link to the quote gym
DIAGRAM.gym=a=>`<p class="tlink"><a href="#gym">${a||'Learn these in the quote gym'}</a></p>`;
// @poem Title | poet <<  the lines, blank line between stanzas  >>: only for poems out of copyright or written for this site
DIAGRAM.poem=(a,b)=>{const [t,by]=a.split(' | ');let n=0;return `<figure class="poem"><h5>${t}<small>${by}</small></h5>${b.trim().split(/\n\s*\n/).map(s=>`<p>${s.split('\n').map(l=>{n++;return `<span data-n="${n%5?'':n}">${inline(l.trim())}</span>`;}).join('')}</p>`).join('')}</figure>`;};
// @bank theme Button text: opens the quote bank at a theme
DIAGRAM.bank=a=>{const [t,...x]=a.split(' ');if(!THEMES[t])throw Error('No theme '+t);return `<p class="tlink"><button data-bank="${t}">${x.join(' ')||'Quotes on '+THEMES[t].toLowerCase()}</button></p>`;};
// @scale Title | left end | right end <<  "Who | 0 to 100 | what they say"  >>: where different views sit between two ends
DIAGRAM.scale=(a,b)=>{const [t,l,r]=a.split(' | '),[L,cap]=split(b);return `<figure class="chart scale"><h5>${inline(t)}</h5><div class="sc-h"><span>${l}</span><span>${r}</span></div>${L.map(x=>{const [n,v,s]=x.split(' | ');return `<div class="sc-r"><b>${inline(n)}</b><div class="sc-l"><i style="left:${num(v)}%"></i></div><p>${inline(s)}</p></div>`;}).join('')}${cap}</figure>`;};
}
