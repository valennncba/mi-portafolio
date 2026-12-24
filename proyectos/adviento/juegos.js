/* Cada juego recibe (caja, ganar, info) y devuelve una función que lo frena. No se puede perder. */
let audio=null;
function bip(f=660,d=.08,v=.05,tipo='square',cuando=0){if(!sonido)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume();const t=audio.currentTime+cuando,o=audio.createOscillator(),g=audio.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d)}catch{}}
const mezclar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(tag,clase,texto)=>{const e=document.createElement(tag);if(clase)e.className=clase;if(texto!=null)e.textContent=texto;return e};
const prueba={}; // solo para probar los juegos

function lienzo(caja,w,h,paso){
 const c=el('canvas','pixel');c.width=w;c.height=h;c.style.aspectRatio=w+'/'+h;c.style.setProperty('--r',w/h);caja.append(c);
 const x=c.getContext('2d');let vivo=true,antes=performance.now(),t=0;
 const f=n=>{if(!vivo)return;const dt=Math.min(.033,Math.max(0,(n-antes)/1000));antes=n;t+=dt;paso(x,dt,t);requestAnimationFrame(f)};
 requestAnimationFrame(f);
 return{c,x,parar(){vivo=false}}}
function fondo(x,w,h,piso,dx=0,cielo=['#16245c','#2c4fa3','#5b86d6']){
 const n=cielo.length;cielo.forEach((k,i)=>{x.fillStyle=k;x.fillRect(0,Math.floor(piso*i/n),w,Math.ceil(piso/n)+1)});
 x.fillStyle='#fff';for(let i=0;i<22;i++)x.fillRect((azar(i)*w-dx*.05%w+w)%w|0,azar(i+50)*piso*.6|0,1,1);
 x.fillStyle='#1d4a45';for(let i=-1;i<w/26+2;i++){const a=i*26-(dx*.35%26);x.fillRect(a|0,piso-14,26,14);x.fillRect((a+3)|0,piso-18,18,5);x.fillRect((a+7)|0,piso-20,9,3)}
 x.fillStyle='#2f8a4c';x.fillRect(0,piso,w,h-piso);x.fillStyle='#4db566';x.fillRect(0,piso,w,2);x.fillStyle='#26723f';for(let i=0;i<w/14+1;i++)x.fillRect((i*14-dx%14)|0,piso+6+(i%3)*4,4,1)}
function mandos(caja,botones,onDir){
 const m=el('div','mandos'),teclas={};
 const pon_=(k,v)=>{if(teclas[k]!==v){teclas[k]=v;onDir?.(k,v)}};
 for(const[k,t,n]of botones){const b=el('button','mando '+k,t);b.setAttribute('aria-label',n);
  b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}pon_(k,true)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>pon_(k,false);b.oncontextmenu=e=>e.preventDefault();m.append(b)}
 caja.append(m);
 const mapa={ArrowLeft:'izq',ArrowRight:'der',ArrowUp:'arr',ArrowDown:'aba',' ':'arr'};
 const dn=e=>{const k=mapa[e.key];if(k){e.preventDefault();pon_(k,true)}},up=e=>{const k=mapa[e.key];if(k)pon_(k,false)};
 addEventListener('keydown',dn);addEventListener('keyup',up);
 return{teclas,parar(){removeEventListener('keydown',dn);removeEventListener('keyup',up)}}}

const JUEGOS={
atrapar(caja,ganar,info){
 const W=160,H=190,P=166,META=20;let px=72,dest=72,n=0,cosas=[],prox=.3,mira=false,golpe=0;
 const dibuja=()=>info(`${n} de ${META}`);dibuja();
 const L=lienzo(caja,W,H,(x,dt,t)=>{
  const v=dest-px;px+=Math.sign(v)*Math.min(Math.abs(v),260*dt);if(Math.abs(v)>1)mira=v<0;golpe-=dt;
  if((prox-=dt)<0){prox=Math.max(.42,.85-n*.02);const malo=Math.random()<.17;cosas.push({q:malo?'paloma':['cereza','cereza','helado','rosa','esponja'][Math.random()*5|0],x:4+Math.random()*(W-20),y:-12,v:48+n*1.6+Math.random()*14})}
  cosas=cosas.filter(c=>{c.y+=c.v*dt;if(c.y>P-26&&c.y<P-6&&Math.abs(c.x+6-px-8)<13){if(c.q==='paloma'){n=Math.max(0,n-1);golpe=.35;bip(160,.2)}else{n++;bip(620+n*22)}dibuja();return false}return c.y<P-6});
  prueba.cosas=cosas;prueba.ir=a=>dest=a;
  fondo(x,W,H,P);for(const c of cosas)x.drawImage(IMG[c.q],c.x|0,c.y|0);
  if(golpe<=0||(t*16|0)%2)pon(x,EL[Math.abs(v)>1?paso3(t):0],px,P-23,mira);
  if(n>=META){L.parar();ganar()}});
 const mover=e=>{const r=L.c.getBoundingClientRect();dest=Math.max(0,Math.min(W-16,(e.clientX-r.left)/r.width*W-8))};
 L.c.onpointerdown=e=>{L.c.setPointerCapture(e.pointerId);mover(e)};L.c.onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)mover(e)};
 const k=e=>{if(e.key==='ArrowLeft')dest=Math.max(0,dest-22);if(e.key==='ArrowRight')dest=Math.min(W-16,dest+22)};addEventListener('keydown',k);
 return()=>{L.parar();removeEventListener('keydown',k)}},

pepito(caja,ganar,info){
 const W=180,H=150,P=122,META=12,X=26;let y=0,vy=0,n=0,dx=0,cosas=[],prox=1,golpe=0,turno=0;
 const dibuja=()=>info(`${n} de ${META}`);dibuja();
 const salta=()=>{if(y===0){vy=172;y=.01;bip(420,.1)}};prueba.salta=salta;
 const L=lienzo(caja,W,H,(x,dt,t)=>{
  const v=78+n*2.5;dx+=v*dt;golpe-=dt;
  if(y>0){vy-=430*dt;y+=vy*dt;if(y<=0){y=0;vy=0}}
  if((prox-=dt)<0){prox=1.25+Math.random()*.5;turno++;if(turno%2)cosas.push({q:'croc',x:W,y:P-11});else{const a=Math.random()<.5?P-14:P-40;cosas.push({q:'galleta',x:W,y:a});if(Math.random()<.5)cosas.push({q:'galleta',x:W+15,y:a})}}
  cosas=cosas.filter(c=>{c.x-=v*dt;const abajo=P-y,toca=c.x+(c.q==='croc'?3:0)<X+22&&c.x+(c.q==='croc'?9:12)>X+4&&c.y+(c.q==='croc'?4:0)<abajo-1&&c.y+11>abajo-15;
   if(toca){if(c.q==='croc'){if(golpe<=0){golpe=.9;n=Math.max(0,n-1);bip(150,.22);dibuja()}return true}n++;bip(740,.07);bip(980,.09,.05,'square',.06);dibuja();return false}return c.x>-14});
  prueba.cosas=cosas;
  fondo(x,W,H,P,dx,['#5fb0e8','#8fcdf2','#c4e6f7']);for(const c of cosas)x.drawImage(IMG[c.q],c.x|0,c.y|0);
  if(golpe<=0||(t*16|0)%2)pon(x,PEPITO[y>0?1:paso3(t*1.5)],X,P-15-y);
  if(n>=META){L.parar();ganar()}});
 L.c.onpointerdown=e=>{e.preventDefault();salta()};const k=e=>{if((e.key===' '||e.key==='ArrowUp')&&!e.repeat){e.preventDefault();salta()}};addEventListener('keydown',k);
 return()=>{L.parar();removeEventListener('keydown',k)}},

memotest(caja,ganar,info){
 const F=['pepi','cumple','raton','bar','boca','plaza'],G=el('div','memo');let abiertas=[],pares=0,jug=0,vivo=true;
 mezclar([...F,...F]).forEach((f,i)=>{const b=el('button','carta');b.dataset.f=f;b.setAttribute('aria-label','Carta '+(i+1));
  b.onclick=()=>{if(abiertas.length>1||b.classList.contains('vuelta'))return;b.classList.add('vuelta');b.style.backgroundImage=`url(${f}.jpg)`;abiertas.push(b);bip(520);
   if(abiertas.length===2){jug++;const[a,c]=abiertas;if(a.dataset.f===c.dataset.f){pares++;abiertas=[];a.classList.add('par');c.classList.add('par');bip(880,.15,.05,'square',.08);if(pares===F.length)setTimeout(()=>vivo&&ganar(),800)}
    else setTimeout(()=>{for(const q of[a,c]){q.classList.remove('vuelta');q.style.backgroundImage=''}abiertas=[]},850);info(`${pares} de ${F.length} pares, ${jug} ${jug===1?'intento':'intentos'}`)}};G.append(b)});
 caja.append(G);info('0 de 6 pares');return()=>{vivo=false}},

crucigrama(caja,ganar,info,guarda){
 const AN=10,AL=13,cel={},pal=PISTAS.lista.map(([w,r,c,v])=>({w,v,cs:[...w].map((_,i)=>[r+(v?i:0),c+(v?0:i)].join())}));
 pal.forEach(p=>p.cs.forEach((k,i)=>cel[k]={ok:p.w[i],v:'',fija:false}));
 const ini=[...new Set(pal.map(p=>p.cs[0]))].sort((a,b)=>{const[r,c]=a.split(',').map(Number),[s,d]=b.split(',').map(Number);return r-s||c-d});
 const G=el('div','cruci');G.style.setProperty('--n',AN);
 for(let r=0;r<AL;r++)for(let c=0;c<AN;c++){const k=[r,c].join(),q=cel[k];if(!q){G.append(el('i'));continue}
  const b=el('button');b.append(el('span'));const n=ini.indexOf(k);if(n>=0)b.append(el('small','',n+1));q.b=b;b.setAttribute('aria-label',`Fila ${r+1}, columna ${c+1}`);b.onclick=()=>tocar(k);G.append(b)}
 const pista=el('p','pista'),T=el('div','teclado');
 for(const f of['QWERTYUIOP','ASDFGHJKLÑ','ZXCVBNM']){const d=el('div');[...f].forEach(l=>{const b=el('button','',l);b.onclick=()=>poner(l);d.append(b)});if(f[0]==='Z'){const b=el('button','ancha','Borrar');b.onclick=borrar;d.append(b)}T.append(d)}
 const ay=el('button','suave','Dame una letra');ay.onclick=()=>{let k=sel;if(cel[k].fija||cel[k].v===cel[k].ok)k=act.cs.find(q=>cel[q].v!==cel[q].ok);if(!k)return;sel=k;poner(cel[k].ok)};
 caja.append(G,pista,T,ay);
 let act=pal.find(p=>p.w==='FUNCIONAL'),sel=act.cs[0],listo=false;
 const viejo=guarda.leer();for(const k in viejo)if(cel[k])cel[k].v=viejo[k];
 function tocar(k){const op=pal.filter(p=>p.cs.includes(k));if(k===sel&&op.length>1)act=op.find(p=>p!==act);else if(!op.includes(act))act=op.find(p=>p.cs.some(q=>!cel[q].fija))||op[0];sel=k;ver()}
 function poner(l){if(!cel[sel].fija)cel[sel].v=l;bip(500,.04);revisar();const i=act.cs.indexOf(sel),sig=act.cs.slice(i+1).find(k=>!cel[k].fija);
  if(act.cs.every(k=>cel[k].fija)){const p=pal.find(p=>p.cs.some(k=>!cel[k].fija));if(p){act=p;sel=p.cs.find(k=>!cel[k].fija)}}else if(sig)sel=sig;ver()}
 function borrar(){if(!cel[sel].fija&&cel[sel].v)cel[sel].v='';else{const i=act.cs.indexOf(sel);if(i>0){sel=act.cs[i-1];if(!cel[sel].fija)cel[sel].v=''}}ver()}
 function revisar(){for(const p of pal)if(!p.ok&&p.cs.every(k=>cel[k].v===cel[k].ok)){p.ok=true;p.cs.forEach(k=>cel[k].fija=true);bip(880,.12)}
  if(!listo&&pal.every(p=>p.ok)){listo=true;setTimeout(()=>ganar(),700)}}
 function ver(){for(const k in cel){const q=cel[k];q.b.firstChild.textContent=q.v;q.b.className=(q.fija?'fija ':'')+(k===sel?'sel ':'')+(act.cs.includes(k)?'act':'')}
  pista.textContent=`${ini.indexOf(act.cs[0])+1} ${act.v?'vertical':'horizontal'}: ${PISTAS[act.w]} (${act.w.length} letras)`;info(`${pal.filter(p=>p.ok).length} de ${pal.length} palabras`);
  const o={};for(const k in cel)if(cel[k].v)o[k]=cel[k].v;guarda.poner(o)}
 const tk=e=>{const l=e.key.toUpperCase();if(/^[A-ZÑ]$/.test(l)&&!e.ctrlKey&&!e.metaKey)poner(l);else if(e.key==='Backspace'){e.preventDefault();borrar()}};addEventListener('keydown',tk);
 prueba.pal=pal;prueba.tocar=(p)=>{act=p;sel=p.cs[0];ver()};prueba.poner=poner;prueba.cel=cel;
 revisar();ver();return()=>removeEventListener('keydown',tk)},

trivia(caja,ganar,info){
 let i=0,bien=0;const D=el('div','trivia');caja.append(D);
 const ver=()=>{const[q,op,exp]=TRIVIA[i];info(`Pregunta ${i+1} de ${TRIVIA.length}`);D.replaceChildren(el('h3','',q));const res=el('p','pista');
  mezclar(op).forEach(o=>{const b=el('button','opcion',o);b.onclick=()=>{D.querySelectorAll('.opcion').forEach(z=>{z.disabled=true;if(exp&&z.textContent===op[0])z.classList.add('bien')});
    const si=!exp||o===op[0];if(si)bien++;else b.classList.add('mal');bip(si?880:200,.15);res.textContent=exp?(si?'¡Sí! ':'No. ')+exp:INOCENTE;
    const s=el('button','boton',i<TRIVIA.length-1?'Siguiente':'Ver el premio');s.onclick=()=>{if(++i<TRIVIA.length)ver();else ganar(`Acertaste ${bien} de ${TRIVIA.length}.`)};D.append(s);s.scrollIntoView({block:'nearest'})};D.append(b)});D.append(res)};
 ver();return()=>{}},

rompecabezas(caja,ganar,info){
 const C=3,F=4,N=C*F,G=el('div','rompe');let ord=mezclar([...Array(N).keys()]),sel=-1,mov=0,fin=false;
 while(ord.filter((v,i)=>v===i).length>1)ord=mezclar(ord);
 const bs=ord.map((_,i)=>{const b=el('button');b.setAttribute('aria-label','Pieza '+(i+1));b.onclick=()=>{if(fin||ord[i]===i)return;if(sel<0)sel=i;else{if(sel!==i){[ord[i],ord[sel]]=[ord[sel],ord[i]];mov++;bip(ord[i]===i||ord[sel]===sel?880:480)}sel=-1}ver()};G.append(b);return b});
 function ver(){bs.forEach((b,i)=>{const p=ord[i];b.style.backgroundPosition=`${p%C/(C-1)*100}% ${(p/C|0)/(F-1)*100}%`;b.className=(sel===i?'sel ':'')+(p===i?'ok':'')});const o=ord.filter((v,i)=>v===i).length;info(`${o} de ${N} piezas en su lugar`);if(o===N&&!fin){fin=true;G.classList.add('lista');setTimeout(()=>ganar(),1000)}}
 prueba.ord=()=>ord;caja.append(G);ver();return()=>{}},

laberinto(caja,ganar,info){
 const A=11,B=13,S=16,m=Array.from({length:B},()=>Array(A).fill(1)),D={izq:[-1,0],der:[1,0],arr:[0,-1],aba:[0,1]};
 const pila=[[1,1]];m[1][1]=0;while(pila.length){const[x,y]=pila.at(-1),o=mezclar(Object.values(D)).find(([a,b])=>m[y+b*2]?.[x+a*2]===1);if(!o){pila.pop();continue}m[y+o[1]][x+o[0]]=0;m[y+o[1]*2][x+o[0]*2]=0;pila.push([x+o[0]*2,y+o[1]*2])}
 const libre=(x,y)=>m[y]?.[x]===0,sal=(x,y)=>Object.values(D).filter(([a,b])=>libre(x+a,y+b)).length;
 const meta=[A-2,B-2],puntas=[];for(let y=1;y<B;y+=2)for(let x=1;x<A;x+=2)if(!(x===1&&y===1)&&!(x===meta[0]&&y===meta[1]))puntas.push([x,y,sal(x,y)]);
 const rosas=mezclar(puntas).sort((a,b)=>a[2]-b[2]).slice(0,3).map(([x,y])=>({x,y}));
 let x=1,y=1,px=1,py=1,dir=null,mira=false,fin=false;const dib=()=>info(rosas.length?`Te faltan ${rosas.length} ${rosas.length===1?'rosa':'rosas'}`:'Ya las tenés. Vení');dib();
 const ir=k=>{if(!dir&&!fin){const d=D[k];if(d&&libre(x+d[0],y+d[1])){dir=d;x+=d[0];y+=d[1];if(d[0])mira=d[0]<0}}};
 const L=lienzo(caja,A*S,B*S,(c,dt,t)=>{
  if(dir){const v=8.5*dt;px+=Math.sign(x-px)*Math.min(v,Math.abs(x-px));py+=Math.sign(y-py)*Math.min(v,Math.abs(y-py));
   if(Math.abs(px-x)+Math.abs(py-y)<1e-6){px=x;py=y;const i=rosas.findIndex(r=>r.x===x&&r.y===y);if(i>=0){rosas.splice(i,1);bip(880,.12);dib()}
    const d=dir;dir=null;if(x===meta[0]&&y===meta[1]&&!rosas.length)fin=true;else if(libre(x+d[0],y+d[1])&&sal(x,y)<3){dir=d;x+=d[0];y+=d[1]}}}
  c.fillStyle='#8fcf7a';c.fillRect(0,0,A*S,B*S);
  for(let j=0;j<B;j++)for(let i=0;i<A;i++)if(m[j][i]){c.fillStyle='#1f6b45';c.fillRect(i*S,j*S,S,S);c.fillStyle='#2f8f5b';c.fillRect(i*S+1,j*S,S-2,S-5);c.fillStyle='#4db573';c.fillRect(i*S+3,j*S+2,3,2);c.fillRect(i*S+9,j*S+6,3,2)}
  for(const r of rosas)c.drawImage(IMG.rosa,r.x*S+2,r.y*S+1+Math.round(Math.sin(t*4)));
  const o=[[py,()=>pon(c,ELLA[dir?paso3(t):0],px*S,py*S-7,mira)],[meta[1],()=>pon(c,EL[0],meta[0]*S,meta[1]*S-10)]].sort((a,b)=>a[0]-b[0]);o.forEach(q=>q[1]());
  if(!rosas.length)c.drawImage(IMG.corazon,meta[0]*S+2,meta[1]*S-22+Math.round(Math.sin(t*5)*2));
  prueba.lab={x,y,rosas,meta,libre,ir,quieta:!dir};
  if(fin){L.parar();bip(990,.2);ganar()}});
 let s=null;L.c.onpointerdown=e=>{L.c.setPointerCapture(e.pointerId);s=[e.clientX,e.clientY]};
 L.c.onpointermove=e=>{if(!s||!(e.buttons||e.pointerType==='touch'))return;const a=e.clientX-s[0],b=e.clientY-s[1];if(Math.max(Math.abs(a),Math.abs(b))>16){ir(Math.abs(a)>Math.abs(b)?a<0?'izq':'der':b<0?'arr':'aba');s=[e.clientX,e.clientY]}};L.c.onpointerup=()=>s=null;
 const M=mandos(caja,[['izq','◀','Izquierda'],['arr','▲','Arriba'],['aba','▼','Abajo'],['der','▶','Derecha']],(k,v)=>v&&ir(k));
 return()=>{L.parar();M.parar()}},

historia(caja,ganar,info){
 const W=180,H=140,P=112,FIN=1330,pisos=[[-40,190],[214,420],[446,640],[666,820],[844,1000],[1026,1450]];
 const plat=[[96,84,34],[250,82,34],[350,80,30],[500,84,40],[590,72,26],[740,82,40],[900,84,34],[946,64,30],[1090,82,36],[1150,62,34]];
 const cor=[[60,96],[108,70],[200,74],[262,68],[360,66],[432,72],[514,70],[598,58],[654,74],[754,68],[832,74],[912,70],[956,50],[1012,74],[1104,68],[1162,48],[1240,96]].map(([x,y])=>({x,y}));
 const TOT=cor.length;let x=20,y=P-22,vx=0,vy=0,suelo=true,mira=false,n=0,cp=20,rastro=[],cartelN=-1,buf=0,coy=0,fin=false,opac=1;
 const cartel=el('p','pista cartel');caja.append(cartel);
 const dib=()=>info(`${n} de ${TOT} corazones`);dib();
 const L=lienzo(caja,W,H,(c,dt,t)=>{
  const k=M.teclas;vx=(k.der?1:0)-(k.izq?1:0);if(vx)mira=vx<0;x=Math.max(-20,Math.min(FIN+40,x+vx*72*dt));
  buf-=dt;coy=suelo?.1:coy-dt;if(buf>0&&coy>0){vy=-182;suelo=false;buf=coy=0;bip(420,.1)}
  if(!k.arr&&vy<-70)vy=-70;
  const pie=y+22;vy+=520*dt;y+=vy*dt;suelo=false;
  const enc=(a,b)=>x+12>a&&x+4<b;
  if(vy>=0){for(const[a,b]of pisos)if(enc(a,b)&&pie<=P+3&&y+22>=P){y=P-22;vy=0;suelo=true;cp=Math.min(b-24,Math.max(a+4,x))}
   for(const[a,h,w]of plat)if(enc(a,a+w)&&pie<=h+2&&y+22>=h){y=h-22;vy=0;suelo=true}}
  if(y>H+20){x=cp-(cp>30?8:0);y=P-60;vy=0;bip(160,.2);rastro=[]}
  for(let i=cor.length-1;i>=0;i--){const q=cor[i];if(Math.abs(q.x-x-2)<12&&Math.abs(q.y-y-6)<16){cor.splice(i,1);n++;bip(700+n*20);dib()}}
  let ci=0;HISTORIA.forEach((h,i)=>{if(x>=h[0])ci=i});if(ci!==cartelN){cartelN=ci;cartel.textContent=HISTORIA[ci][1]}
  rastro.push([x,y,mira,vx]);if(rastro.length>17)rastro.shift();
  const juntos=x<330||x>=700;opac+=((juntos?1:0)-opac)*Math.min(1,dt*3);
  const dx=Math.max(-10,Math.min(FIN-120,x-70));
  const gris=x>=330&&x<560;fondo(c,W,H,P,dx,gris?['#3c4256','#5a6178','#7d8498']:x>=1210?['#1a1650','#4a2a86','#b8508f']:x<700?['#4a8fd8','#79b4ea','#b4dbf5']:['#e0719a','#f2a08f','#ffd29a']);
  let ant=-60;for(const[a,b]of pisos){c.fillStyle='#17356e';c.fillRect((ant-dx)|0,P,a-ant,H-P);c.fillStyle='#2f62b8';c.fillRect((ant-dx)|0,P+8,a-ant,2);ant=b}
  for(const[a,h,w]of plat){c.fillStyle='#8a4b2b';c.fillRect((a-dx)|0,h,w,6);c.fillStyle='#d98a4e';c.fillRect((a-dx)|0,h,w,2)}
  HISTORIA.forEach(([a])=>{const s=(a+30-dx)|0;c.fillStyle='#6b3a22';c.fillRect(s+7,P-12,2,12);c.fillStyle='#fff1d6';c.fillRect(s,P-22,16,11);c.fillStyle='#6b3a22';c.fillRect(s+2,P-19,12,1);c.fillRect(s+2,P-16,9,1)});
  for(const q of cor)c.drawImage(IMG.corazon,(q.x-dx)|0,(q.y+Math.sin(t*4+q.x)*1.5)|0);
  c.drawImage(IMG.estrella,FIN-dx|0,P-34+Math.round(Math.sin(t*3)*2));pon(c,PEPITO[(t*4|0)%2],FIN+14-dx,P-15,true);
  const s=rastro[0];if(s&&opac>.05){c.globalAlpha=opac;pon(c,EL[s[3]?paso3(t+.1):0],Math.min(s[0],x+30)-dx-(vx||s[3]?0:mira?-14:14)*0-(Math.abs(s[0]-x)<14?(mira?-14:14)-(mira?s[0]-x:x-s[0]):0),s[1]-3,s[2]);c.globalAlpha=1}
  pon(c,ELLA[!suelo?1:vx?paso3(t):0],x-dx,y,mira);
  prueba.his={x,y,suelo,pisos};
  if(x>=FIN-12&&!fin){fin=true;L.parar();bip(990,.25);ganar(`Juntaste ${n} de ${TOT} corazones.`)}});
 const M=mandos(caja,[['izq','◀','Izquierda'],['der','▶','Derecha'],['arr','Saltar','Saltar']],(k,v)=>{if(k==='arr'&&v)buf=.13});
 return()=>{L.parar();M.parar()}},

deseos(caja,ganar,info){
 const W=180,H=220,P=196;let ch=[],coh=[],n=0,espera=0,cierre=null;const d=el('p','pista cartel','Tocá el cielo');caja.append(d);const dib=()=>info(`${n} de ${DESEOS.length} deseos`);dib();
 const L=lienzo(caja,W,H,(x,dt,t)=>{espera-=dt;
  coh=coh.filter(c=>{c.y-=170*dt;if(c.y>c.m)return true;const k=['#ffd34d','#ff6b8b','#8fd3ff','#fff','#b6f27c'][Math.random()*5|0],cz=Math.random()<.45;for(let i=0;i<54;i++){const a=i/54*Math.PI*2;let vx,vy;if(cz){vx=16*Math.sin(a)**3*3.4;vy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*3.4}else{const v=26+(i%3)*18;vx=Math.cos(a)*v;vy=Math.sin(a)*v}ch.push({x:c.x,y:c.y,vx,vy,l:1.5,k:cz?'#ff5577':k})}bip(110,.35,.09,'triangle');return false});
  fondo(x,W,H,P,0,['#0b1033','#141d55','#22307a','#3d4a9c']);
  ch=ch.filter(p=>(p.l-=dt)>0);for(const p of ch){p.vx*=.985;p.vy=p.vy*.985+14*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l>.4||(t*20|0)%2){x.fillStyle=p.k;x.fillRect(p.x|0,p.y|0,2,2)}}
  x.fillStyle='#ffe9a8';for(const c of coh)x.fillRect(c.x|0,c.y|0,2,4);
  pon(x,EL[0],70,P-23);pon(x,ELLA[0],86,P-20);pon(x,PEPITO[(t*4|0)%2],108,P-14,true);x.drawImage(IMG.corazon,80,P-38+Math.round(Math.sin(t*3)*2))});
 L.c.onpointerdown=e=>{const r=L.c.getBoundingClientRect(),q=(e.clientX-r.left)/r.width*W,m=Math.max(24,Math.min(130,(e.clientY-r.top)/r.height*H));coh.push({x:q,y:P-10,m});bip(300,.2,.03,'sine');
  if(espera<=0&&n<DESEOS.length){espera=1.1;d.textContent=DESEOS[n++];dib();if(n===DESEOS.length)cierre=setTimeout(ganar,3200)}};
 return()=>{L.parar();clearTimeout(cierre)}}
};
