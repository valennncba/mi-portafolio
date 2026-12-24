/* Música de fondo estilo jueguito: melodía original, hecha con código. Arranca con el primer toque. */
const Musica=(()=>{
 const PASO=60/100/2; // corcheas a 100 pulsos por minuto
 const AC={C:[48,60,64,67],G:[43,59,62,67],a:[45,57,60,64],F:[41,57,60,65],e:[40,55,59,64]};
 const ACORDES='C G a F C G F G a e F C F G C C'.split(' ');
 // una fila por compás, 8 corcheas; 0 = silencio
 const MEL=[[76,0,79,0,76,74,72,0],[74,0,0,71,74,0,0,0],[72,0,76,0,72,71,69,0],[69,0,72,0,77,0,76,0],[76,0,79,0,84,0,79,0],[79,0,77,76,74,0,0,0],[72,0,69,0,72,0,74,0],[74,0,71,0,67,0,0,0],
 [76,0,0,72,76,0,79,0],[79,0,0,76,71,0,0,0],[77,0,76,0,72,0,69,0],[72,0,0,0,67,0,72,0],[77,0,76,0,77,0,81,0],[79,0,77,0,74,0,71,0],[72,0,0,76,79,0,0,0],[84,0,0,0,0,0,0,0]];
 let sal=null,reloj=null,n=0,cuando=0;
 const hz=m=>440*2**((m-69)/12);
 function nota(m,t,d,v,tipo){const o=audio.createOscillator(),g=audio.createGain();o.type=tipo;o.frequency.value=hz(m);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(sal);o.start(t);o.stop(t+d+.02)}
 function programar(){
  if(audio.state!=='running'){cuando=audio.currentTime+.1;return}
  if(cuando<audio.currentTime)cuando=audio.currentTime+.05;
  while(cuando<audio.currentTime+1.2){const c=(n>>3)%16,p=n%8,a=AC[ACORDES[c]],vuelta=Math.floor(n/128)%2;
   if(p===0||p===4)nota(a[0],cuando,PASO*3.4,.32,'triangle');
   nota(a[1+[0,1,2,1,0,1,2,1][p]],cuando,PASO*1.3,.075,'triangle');
   const m=MEL[c][p];if(m)nota(m-(vuelta?12:0),cuando,PASO*2.4,vuelta?.05:.035,'square');
   cuando+=PASO;n++}}
 return{
  sonando:()=>!!reloj,
  prender(){if(reloj)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume();
   sal=audio.createGain();sal.gain.value=.55;const f=audio.createBiquadFilter();f.type='lowpass';f.frequency.value=2600;sal.connect(f).connect(audio.destination);
   cuando=audio.currentTime+.1;reloj=setInterval(programar,250);programar()}catch{}},
  apagar(){clearInterval(reloj);reloj=null;if(sal){sal.gain.value=0;sal.disconnect();sal=null}},
  pausa(si){if(audio)si?audio.suspend():audio.resume()}
 }})();
