/* Cartas sem pessoa desenhadas em SVG (0, 7, 8, 9, ações e verso).
   Se chegar uma arte em Layouts/, ela substitui o desenho automaticamente. */
(()=>{
const PAL=[{d:'#b92f00',m:'#ee5a08',l:'#ffa01f',k:'#2b0b00'},{d:'#04268a',m:'#0b55dc',l:'#2fb4ff',k:'#020c30'},
{d:'#07520f',m:'#1b9420',l:'#9be81c',k:'#021c05'},{d:'#3d0b86',m:'#7a22d6',l:'#d26bff',k:'#16032f'}];
const F="font-family='Archivo Black,Arial Black,sans-serif'",CR='#fff8ea',IK='#0d0b12';
const txt=(x,y,s,t,o='')=>`<text x='${x}' y='${y}' font-size='${s}' text-anchor='middle' ${F} ${o}>${t}</text>`;
const frame=`<rect x='11' y='11' width='578' height='778' rx='46' fill='none' stroke='${CR}' stroke-width='24'/>`;
const star=(cx,cy,R,r,n)=>Array.from({length:n*2},(_,i)=>{const a=i*Math.PI/n-.2,q=i%2?r:R*(i%4?1:.86);return (cx+q*Math.cos(a)).toFixed(0)+','+(cy+q*Math.sin(a)).toFixed(0)}).join(' ');
const st=`stroke='${IK}' stroke-width='12' stroke-linejoin='round' stroke-linecap='round'`;
const person=(x,y,s,c)=>`<g transform='translate(${x} ${y}) scale(${s})' ${st}><path d='M-70 130c0-70 30-96 70-96s70 26 70 96z' fill='${c}'/><circle cy='-12' r='42' fill='${CR}'/></g>`;
const loop=(c,w)=>`<g fill='none' stroke='${c}' stroke-width='${w}' stroke-linejoin='round' stroke-linecap='round'><path d='M-78 -26A84 84 0 0 1 70 -46M78 26A84 84 0 0 1 -70 46'/><path d='M76 -96V-42H22M-76 96V42H-22'/></g>`;
const ICON={
 0:p=>person(150,335,.95,p.l)+person(450,335,.95,p.l)+person(225,370,1.1,p.m)+person(375,370,1.1,p.m)+person(300,420,1.35,'#ffcf1a'),
 7:p=>`<g ${st}><path d='M130 580c0-130 70-180 170-180s170 50 170 180z' fill='${IK}'/><path d='M270 410l30 44 30-44v150h-60z' fill='${CR}'/><path d='M288 446h24l14 90-26 28-26-28z' fill='${p.l}'/><circle cx='300' cy='300' r='104' fill='${CR}'/><rect x='250' y='232' width='104' height='176' rx='18' fill='${p.l}'/><path d='M372 400c-34-8-46 8-30 30l44 60 60-30z' fill='${CR}'/></g><circle cx='302' cy='266' r='13' fill='${IK}'/><g transform='rotate(5 440 190)'><path d='M330 140h220v84h-130l-34 34v-34h-56z' fill='#ffcf1a' ${st}/>${txt(440,176,25,'SÓ UM')}${txt(440,206,25,'AJUSTINHO')}</g>`,
 8:p=>`<g ${st}><path d='M196 300h130v250a24 24 0 0 1-24 24h-82a24 24 0 0 1-24-24z' fill='${p.l}'/><path d='M212 236h98v64h-98z' fill='${IK}'/><path d='M310 252l40 18' fill='none'/><path d='M196 340c-66 0-66 140 0 140' fill='none' stroke-width='22'/><path d='M196 400h130v70h-130z' fill='${CR}'/><path d='M360 450h104v86a36 36 0 0 1-36 36h-32a36 36 0 0 1-36-36z' fill='${CR}'/><path d='M464 474c46-4 46 64 0 60' fill='none'/></g>${txt(261,447,30,'CAFÉ')}<path d='M388 424c-18-28 18-40 0-70M430 424c-18-28 18-40 0-70' fill='none' stroke='${CR}' stroke-width='13' stroke-linecap='round'/>`,
 9:p=>`<path d='M150 400C120 290 200 270 190 180c60 30 70 70 70 100 20-30 30-80 10-130 90 40 110 100 104 150 16-12 26-34 26-56 60 60 70 110 50 170z' fill='#ff7a00' ${st}/><path d='M210 400c-10-70 40-80 44-120 50 30 50 60 50 80 20-10 30-30 30-50 40 40 46 60 40 90z' fill='#ffcf1a'/><g transform='rotate(-4 300 470)'><rect x='170' y='360' width='260' height='220' rx='20' fill='${CR}' ${st}/><path d='M170 424v-44a20 20 0 0 1 20-20h220a20 20 0 0 1 20 20v44z' fill='#e3202b' ${st}/><path d='M232 336v48M368 336v48' ${st} stroke-width='16'/>${txt(300,528,74,'HOJE')}</g>`,
 skip:p=>`<g ${st}><rect x='165' y='200' width='270' height='360' rx='14' fill='${CR}'/><rect x='195' y='232' width='210' height='130' fill='${p.l}'/></g><path d='M195 350l60-66 46 46 40-34 64 54z' fill='${p.d}'/><path d='M198 396h200M198 430h200M198 464h130M198 510h70' stroke='#b9b2a4' stroke-width='14'/><g transform='rotate(-16 300 400)'><rect x='86' y='342' width='428' height='112' rx='14' fill='${CR}' stroke='#e3202b' stroke-width='14'/><rect x='102' y='358' width='396' height='80' rx='6' fill='none' stroke='#e3202b' stroke-width='5'/>${txt(300,421,58,'REPROVADO',"fill='#e3202b'")}</g>`,
 rev:p=>`<g transform='rotate(6 300 390)'><rect x='165' y='210' width='270' height='350' rx='14' fill='${CR}' ${st}/><path d='M200 260h200M200 300h200M200 340h160M200 470h200M200 510h130' stroke='#b9b2a4' stroke-width='14'/><path d='M196 268c40-30 50 20 90-8s60 14 112-10M200 500c60-26 90 24 190-4' fill='none' stroke='#e3202b' stroke-width='10' stroke-linecap='round'/></g><g transform='translate(300 392) scale(1.75)'>${loop(IK,42)}${loop('#ffcf1a',24)}</g>`,
 d2:p=>`<g transform='rotate(-10 230 350)'><path d='M110 220h230v190l-46 46H110z' fill='#ffcf1a' ${st}/><path d='M340 410h-46v46z' fill='#d19c00' ${st}/>${txt(222,296,32,'AUMENTA')}${txt(222,336,32,'O LOGO')}<path d='M150 372h130' stroke='#e3202b' stroke-width='10' stroke-linecap='round'/></g><g transform='rotate(8 370 470)'><path d='M260 350h230v190l-46 46H260z' fill='#ff8fc4' ${st}/><path d='M490 540h-46v46z' fill='#c9558c' ${st}/>${txt(372,426,32,'MUDA')}${txt(372,466,32,'TUDO')}<path d='M300 502h130' stroke='#e3202b' stroke-width='10' stroke-linecap='round'/></g>`
};
const NAME={0:'SQUAD 1',7:'O CLIENTE',8:'O CAFÉ',9:'O PRAZO',skip:'REPROVADO',rev:'REFAÇÃO',d2:'ALTERAÇÕES'};
function corner(v){
 if(v==='skip')return`<g fill='none'><circle r='46' stroke='${IK}' stroke-width='42'/><circle r='46' stroke='${CR}' stroke-width='20'/><path d='M-32 32L32 -32' stroke='${CR}' stroke-width='20'/></g>`;
 if(v==='rev')return`<g transform='scale(.72)'>${loop(IK,56)}${loop(CR,28)}</g>`;
 const t=v==='d2'?'+2':v,s=v==='d2'?112:172,y=v==='d2'?40:62;
 return`<g transform='skewX(-9)'>${txt(8,y+8,s,t,`fill='${IK}' stroke='${IK}' stroke-width='30' stroke-linejoin='round'`)}${txt(0,y,s,t,`fill='${CR}' stroke='${IK}' stroke-width='14' paint-order='stroke' stroke-linejoin='round'`)}</g>`;
}
window.desenho=c=>{
 const open=`<svg viewBox='0 0 600 800' width='100%' height='100%' aria-hidden='true' style='display:block'>`;
 if(c.t==='back')return open+`<rect width='600' height='800' fill='#121017'/>`+PAL.map((p,i)=>`<path d='M300 400L${[[-80,-80,300,-80],[300,-80,680,-80],[680,880,300,880],[300,880,-80,880]][i].join(' ').replace(/(\S+ \S+) /,'$1L')}z' fill='${p.m}'/>`).join('')+`<polygon points='${star(300,400,330,235,16)}' fill='${IK}'/><g transform='rotate(-8 300 400) skewX(-6)'>${txt(345,395,118,'SQUAD',`fill='${CR}'`)}${txt(345,520,150,'UM',`fill='#ffcf1a'`)}<path d='M180 552q150-26 300-6' fill='none' stroke='#ffcf1a' stroke-width='12' stroke-linecap='round'/></g>`+frame+'</svg>';
 const v=c.t==='n'?c.v:c.t,p=PAL[c.col];if(!ICON[v]||!p)return'';
 const n=NAME[v],fs=n.length>9?38:n.length>8?42:n.length>7?48:58;
 return open+`<rect width='600' height='800' fill='${p.d}'/><path d='M-20 520L620 60v120L-20 660zM-20 760L620 330v60L60 820z' fill='${p.m}'/><path d='M-20 420L620 -20v26L-20 462zM-20 700L620 250v22L-20 734z' fill='${p.l}' opacity='.75'/><polygon points='${star(300,390,290,205,15)}' fill='${p.k}' opacity='.78'/>${ICON[v](p)}<g transform='rotate(-7 270 665)'><path d='M96 620h370l-26 96H70z' fill='${p.k}' stroke='${p.l}' stroke-width='9' stroke-linejoin='round'/>${txt(268,668+fs*.36,fs,n,`fill='${CR}' transform='skewX(-9) translate(88 0)'`)}</g><g transform='translate(112 118)'>${corner(v)}</g><g transform='translate(494 688)'>${corner(v)}</g>`+frame+'</svg>';
};
})();
