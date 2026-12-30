// Decorative drawings for the page headers. ART.home, and ART[1] to ART[5] for the five sections.
const ART=(()=>{
 const P=(d,c='l')=>`<path d="${d}" class="${c}"/>`, C=(x,y,r,c='l')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`, at=(x,y,b,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${b}</g>`;
 const lens=P('M-80 -50H50V50H-80z','b')+P('M-66 -32H30M-66 -14H12M-66 4H34M-66 22H-10','l')+C(34,14,32,'a')+P('M57 37L84 64','t')+P('M20 6q12 -14 28 -4','x');
 const quill=P('M-84 56H84','t')+P('M-60 56Q-66 10 -34 6H-14Q18 10 12 56z','a')+P('M-34 6V-8H-14V6','b')+P('M-20 -6Q0 -60 70 -72Q66 -20 -8 6','b')+P('M-20 0Q20 -40 62 -66M6 -26L24 -20M22 -40L42 -34','l')+P('M30 48q14 -10 24 0t24 -2','t');
 const ranch=P('M-92 40Q-40 20 0 32T92 22V56H-92z','a')+P('M-50 30V-10L-24 -32L2 -10V30z','b')+P('M-34 28V2H-14V28','l')+C(56,-40,16,'a')+P('M20 40V16M44 36V12M68 34V10M12 24H80M12 34H80','t')+P('M-92 56H92','t');
 const door=P('M-84 56H84','t')+P('M-34 56V-56H34V56z','b')+P('M-24 -46H24V-6H-24zM-24 4H24V46H-24z','l')+C(20,2,4,'a')+P('M0 -78V-56M-14 -62Q0 -78 14 -62z','a')+P('M50 56V10M44 10H56M50 10Q36 -6 50 -22Q64 -6 50 10','t')+C(50,-6,20,'d');
 const crown=P('M-60 20L-70 -40L-32 -10L0 -56L32 -10L70 -40L60 20z','a')+P('M-60 20H60V36H-60z','b')+C(-70,-44,5,'b')+C(0,-60,5,'b')+C(70,-44,5,'b')+P('M-84 62H40M40 52V72M40 62L84 62L74 56M84 62L74 68','t');
 const svg=(w,h,b,c='')=>`<svg viewBox="0 0 ${w} ${h}" class="art ${c}" aria-hidden="true" focusable="false">${b}</svg>`, one=b=>svg(200,150,at(100,80,b));
 return {home:svg(560,250,at(92,170,quill,.95)+at(228,172,ranch,.8)+at(366,168,door,.95)+at(484,186,crown,.72)+P('M10 226H550','t'),'big'),1:one(lens),2:one(quill),3:one(ranch),4:one(door),5:one(crown)};
})();
