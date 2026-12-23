// Kurgu dünyayı altıgen oyun verisine çevirir: npm run harita
import fs from 'node:fs';import {COLS,ROWS,YK,alan,dag,nehirUz,col,orman,kar,iklim} from '../src/motor/dunya.ts';
const id=(c:number,r:number)=>r*COLS+c,mer=(i:number)=>{const r=i/COLS|0;return[(i%COLS)+(r&1)/2,r*YK] as [number,number]};
const komsu=(i:number)=>{const c=i%COLS,r=i/COLS|0,o=r&1;return[[c-1,r],[c+1,r],[c-1+o,r-1],[c+o,r-1],[c-1+o,r+1],[c+o,r+1]].filter(([a,b])=>a>=0&&b>=0&&a<COLS&&b<ROWS).map(([a,b])=>id(a,b))};
const T:string[]=[];for(let i=0;i<COLS*ROWS;i++){const[x,z]=mer(i);let n=0;for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;if(alan(x+Math.cos(a)*.42,z+Math.sin(a)*.42)>0)n++}const f=alan(x,z);if(f<=.02||n<4){T.push(n===0&&f<0?'.':'~');continue}const d=dag(x,z);T.push(nehirUz(x,z)<.34?'n':d>.42?'d':d>.13?'t':col(x,z)>.5?'c':kar(x,z)>.5?'k':orman(x,z)>.5?'a':iklim(x,z)<.5?'b':'o')}
// '~' : kısmen kara, basılamaz kıyı
const S:Record<string,[number,number,number]>={nal:[6,6,0],kuz:[11.5,3.6,0],ard:[3.8,10,1],kum:[14.4,5.6,0],tuz:[16.6,11.6,1],kor:[23.4,5.4,0],kar:[28.4,7.4,0],sel:[31.4,11.4,1],gok:[39.6,4.8,0],ipe:[41.4,9,1],saf:[10.4,16.8,1],bah:[7.6,21.8,0],keh:[19.4,21.4,1],mer:[27,17.4,1],inc:[34.2,16.6,1],fen:[40.6,19,1],sis:[31,23,1]};
const sehir:Record<string,number>={};for(const k in S){const[x,z,l]=S[k];let b=-1,m=1e9;for(let i=0;i<T.length;i++){if('.~dn'.includes(T[i]))continue;if(l&&!komsu(i).some(j=>T[j]==='.'||T[j]==='~'))continue;const[a,c]=mer(i),d=Math.hypot(a-x,c-z);if(d<m){m=d;b=i}}sehir[k]=b;T[b]='o'}
const kenar=new Set<string>(),ek=(a:number,b:number)=>a<b?a+'-'+b:b+'-'+a;
function ara(a:number,b:number,w:(u:number,v:number)=>number){const D=new Map([[a,0]]),P=new Map<number,number>(),Q=new Set([a]);while(Q.size){let u=-1,m=1e9;for(const q of Q)if(D.get(q)!<m){m=D.get(q)!;u=q}Q.delete(u);if(u===b)break;for(const v of komsu(u)){const c=w(u,v);if(!isFinite(c))continue;if(m+c<(D.get(v)??1e9)){D.set(v,m+c);P.set(v,u);Q.add(v)}}}if(!P.has(b))return null;const o=[b];while(o[0]!==a)o.unshift(P.get(o[0])!);return o}
const YOL='nal-kuz,nal-ard,nal-kum,kuz-kum,kum-tuz,kum-kor,kor-kar,kar-sel,kar-gok,gok-ipe,sel-ipe,ard-saf,saf-bah,saf-keh,bah-keh'.split(',');
for(const y of YOL){const[a,b]=y.split('-');const p=ara(sehir[a],sehir[b],(u,v)=>'.~'.includes(T[v])?Infinity:kenar.has(ek(u,v))?.5:T[v]==='d'?4:T[v]==='n'?3:T[v]==='t'?1.6:'ck'.includes(T[v])?1.3:1);if(!p)throw Error('yol yok '+y);for(let i=1;i<p.length;i++)kenar.add(ek(p[i-1],p[i]))}
const yk=[...new Set([...kenar].flatMap(e=>e.split('-').map(Number)))];
// Yol geçen dağ geçittir, yol geçen nehir köprüdür
const liman=Object.keys(S).filter(k=>S[k][2]);const deniz:{a:string;b:string;yol:number[]}[]=[];
for(let i=0;i<liman.length;i++)for(let j=i+1;j<liman.length;j++){const A=sehir[liman[i]],B=sehir[liman[j]];const p=ara(A,B,(u,v)=>v===B?1:T[v]==='.'?(komsu(v).some(k=>T[k]!=='.')?1.5:1):T[v]==='~'?3:Infinity);if(p)deniz.push({a:liman[i],b:liman[j],yol:p})}
let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const uz=(a:number,b:number)=>Math.hypot(mer(a)[0]-mer(b)[0],mer(a)[1]-mer(b)[1]);const olay:number[]=[];
for(const i of [...yk].sort(()=>rnd()-.5))if(olay.length<16&&!'dn'.includes(T[i])&&Object.values(sehir).every(c=>uz(c,i)>1.4)&&olay.every(o=>uz(o,i)>3))olay.push(i);
fs.writeFileSync('src/data/harita.json',JSON.stringify({arazi:T.map(t=>t==='~'?'.':t).join(''),sehir,liman,yollar:[...kenar].map(e=>e.split('-').map(Number)),deniz,olay}));
for(let r=0;r<ROWS;r++){let l=r&1?' ':'';for(let c=0;c<COLS;c++){const i=id(c,r),k=Object.keys(sehir).find(k=>sehir[k]===i);l+=(k?k[0].toUpperCase():olay.includes(i)?'?':yk.includes(i)?'#':T[i]==='.'?' ':T[i])+' '}console.log(l)}
console.log(T.filter(t=>!'.~'.includes(t)).length,'kare',yk.length,'yol',deniz.length,'deniz hattı',olay.length,'olay');
