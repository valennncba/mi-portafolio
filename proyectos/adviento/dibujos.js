/* Personajes y objetos en pixeles, dibujados con código */
const COL={r:'#d9203f',R:'#8f1230',w:'#fff',g:'#3c9b52',G:'#256b3b',k:'#1a1420',b:'#b3713a',B:'#7c4722',y:'#ffd34d',Y:'#d99a1c',p:'#ffb3c4',P:'#e77a98',c:'#fff1d6',C:'#e3c48f',s:'#aab6cc',S:'#76839e',t:'#d49a5b',o:'#4b4f5c',O:'#2b2d38'};
const MAPAS={
cereza:['......gg....','.....gGgGG..','....g..gGGG.','...g...g....','..g....g....','.rrr...g....','rwrrr.rrr...','rrrrrrwrrr..','rrrrrrrrrr..','.RRR.rrrrr..','......RRR...','............'],
helado:['....pppp....','..ppwpppp...','..pwppppPr..','.pppppppPP..','.cpppcppPc..','..CCCCCCC...','..CbCbCbC...','...CbCbC....','...bCbCb....','....CbC.....','.....C......','............'],
rosa:['...rrrr.....','..rRRrrr....','.rrrRRRr....','.rRrrrRr....','.rrRRrrr....','..RrrrR.....','...RgR......','....g..GG...','.GG.g.GG....','..GGgG......','....g.......','....g.......'],
esponja:['............','..yyyyyyyy..','.yyYyyyyYyy.','.yyyyyYyyyy.','.yYyyyyyyYy.','.yyyyYyyyyy.','.yyYyyyyYyy.','.YyyyyYyyyY.','..YYYYYYYY..','.w..ww..w...','..w....ww...','............'],
paloma:['............','..sss.......','.sksss......','Ysssss......','..Sssss.....','...sssssss..','..sssSSSsss.','..ssssSSSSSS','...ssssssSS.','....sssss...','.....Y.Y....','....YY.YY...'],
galleta:['............','...CCCCCC...','..CCBCCCCC..','.CCCCCCBCCC.','.CBCCCCCCCC.','.CCCCBCCCBC.','.CCCCCCCCCC.','.CCBCCCBCCC.','..CCCCCCCC..','...bbbbbb...','............','............'],
corazon:['............','..rrr..rrr..','.rwwrrrrrrr.','.rwrrrrrrrr.','.rrrrrrrrrr.','.rrrrrrrrrR.','..rrrrrrrR..','...rrrrrR...','....rrrR....','.....rR.....','............','............'],
croc:['............','............','............','......ooo...','....ooOoOo..','..oooooOoOo.','oooOOOoooooo','oOOOOOoOoOoo','oOOOOOoooooo','oooooooooooo','cccccccccccc','............'],
estrella:['.....yy.....','.....yy.....','....yyyy....','yyyyycyyyyyy','.yyyccyyyyY.','..yyyyyyYY..','...yyyyyy...','..yyyyyyyY..','..yyyYYyyY..','.yyYY..YYy..','.YY......YY.','............']};
function hoja(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f((a,b,d,e,k)=>{x.fillStyle=k;x.fillRect(a,b,d,e)},x);return c}
const IMG={};
for(const n in MAPAS)IMG[n]=hoja(12,12,r=>MAPAS[n].forEach((l,j)=>[...l].forEach((q,i)=>COL[q]&&r(i,j,1,1,COL[q]))));

const PIEL='#efbf9c',PELO='#17121c';
// Él: pelo ondulado, camiseta azul y amarilla, pantalón claro
const EL=[0,1,2].map(p=>hoja(16,25,r=>{
 r(4,0,7,2,PELO);r(3,1,10,4,PELO);r(2,3,2,4,PELO);r(12,3,2,3,PELO);r(11,0,1,1,PELO);
 r(4,4,8,7,PIEL);r(3,7,1,2,PIEL);r(12,7,1,2,PIEL);r(4,4,3,2,PELO);r(8,4,2,1,PELO);r(10,4,2,2,PELO);r(5,2,2,1,'#3b3145');r(9,1,2,1,'#3b3145');
 r(6,7,1,2,'#1c1418');r(9,7,1,2,'#1c1418');r(7,10,2,1,'#b5575a');
 r(7,11,2,1,PIEL);r(3,12,10,7,'#1b2f7d');r(3,14,10,3,'#ffc72c');r(3,12,1,1,'#ffc72c');r(12,12,1,1,'#ffc72c');
 r(2,12,1,3,'#1b2f7d');r(13,12,1,3,'#1b2f7d');r(2,15,1,3,PIEL);r(13,15,1,3,PIEL);
 r(4,19,8,2,'#cdbb92');
 const a=[0,1,-1][p];r(4+(a<0?-1:0),20,3,3-(a>0?1:0),'#cdbb92');r(9+(a>0?1:0),20,3,3-(a<0?1:0),'#b9a67c');
 r(4+(a<0?-1:0),23-(a>0?1:0),4,2,'#22222b');r(9+(a>0?1:0),23-(a<0?1:0),4,2,'#22222b')}));
// Ella: más petisa, pelo negro lacio y largo, anteojos, vestido azul, zapatillas negras
const ELLA=[0,1,2].map(p=>hoja(16,22,r=>{
 r(4,0,8,2,PELO);r(3,1,10,4,PELO);r(2,3,3,12,PELO);r(11,3,3,12,PELO);r(5,0,3,1,'#3b3145');
 r(4,4,8,6,PIEL);r(4,3,3,2,PELO);r(10,3,2,2,PELO);
 r(4,5,8,1,'#120d16');r(7,6,2,1,'#120d16');r(4,6,1,2,'#120d16');r(11,6,1,2,'#120d16');r(5,6,2,2,'#eaf4ff');r(9,6,2,2,'#eaf4ff');r(6,6,1,2,'#3a2418');r(9,6,1,2,'#3a2418');
 r(6,8,4,1,PIEL);r(7,9,2,1,'#d0364f');
 r(7,10,2,1,PIEL);r(5,11,6,5,'#2e5fd0');r(4,15,8,2,'#2e5fd0');r(4,17,8,1,'#1f459f');r(6,12,1,4,'#6f9bf5');r(4,11,1,5,PIEL);r(11,11,1,5,PIEL);
 const a=[0,1,-1][p];r(5+(a<0?-1:0),18,2,2,PIEL);r(9+(a>0?1:0),18,2,2,PIEL);
 r(5+(a<0?-1:0),20-(a>0?1:0),3,1,'#1c1a22');r(5+(a<0?-1:0),21-(a>0?1:0),3,1,'#fff');r(9+(a>0?1:0),20-(a<0?1:0),3,1,'#1c1a22');r(9+(a>0?1:0),21-(a<0?1:0),3,1,'#fff')}));
// Pepito: marrón clarito, hocico negro, pecho blanco, collar azul
const PEPITO=[0,1,2].map(p=>hoja(24,16,r=>{
 r(0,2,2,4,'#c98f52');r(1,5,3,2,'#c98f52');
 r(3,6,13,6,'#d9a566');r(3,6,12,1,'#e8bd84');r(11,9,5,3,'#fbe9cd');
 r(14,1,7,8,'#d9a566');r(15,1,5,1,'#e8bd84');r(19,5,5,3,'#4a3029');r(22,4,2,2,'#1b1216');r(18,7,3,2,'#6b4636');
 r(13,1,3,6,'#a9683a');r(13,6,2,1,'#a9683a');r(18,3,1,2,'#1b1216');r(13,8,4,1,'#2b6cff');r(13,9,3,1,'#2b6cff');
 const a=[0,1,-1][p];for(const [x,k,q] of [[4,'#d9a566',1],[7,'#b98247',-1],[11,'#d9a566',-1],[14,'#b98247',1]])r(x+a*q,12,2,4,k)}));
function pon(x,im,px,py,izq){px=Math.round(px);py=Math.round(py);if(!izq)return x.drawImage(im,px,py);x.save();x.translate(px+im.width,py);x.scale(-1,1);x.drawImage(im,0,0);x.restore()}
const paso3=t=>[0,1,0,2][Math.floor(t*9)%4];
const azar=i=>{const v=Math.sin(i*127.1+11)*43758.5;return v-Math.floor(v)};
