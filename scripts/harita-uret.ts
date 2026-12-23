// Kurgu dünyayı altıgen oyun verisine çevirir: npm run harita
import fs from 'node:fs';import {COLS,ROWS,YK,alan,dag,nehirUz,col,orman,kar,iklim} from '../src/motor/dunya.ts';
const id=(c:number,r:number)=>r*COLS+c,mer=(i:number)=>{const r=i/COLS|0;return[(i%COLS)+(r&1)/2,r*YK] as [number,number]};
const komsu=(i:number)=>{const c=i%COLS,r=i/COLS|0,o=r&1;return[[c-1,r],[c+1,r],[c-1+o,r-1],[c+o,r-1],[c-1+o,r+1],[c+o,r+1]].filter(([a,b])=>a>=0&&b>=0&&a<COLS&&b<ROWS).map(([a,b])=>id(a,b))};
const T:string[]=[];for(let i=0;i<COLS*ROWS;i++){const[x,z]=mer(i);let n=0;for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;if(alan(x+Math.cos(a)*.42,z+Math.sin(a)*.42)>0)n++}const f=alan(x,z);if(f<=.02||n<4){T.push(n===0&&f<0?'.':'~');continue}const d=dag(x,z);T.push(nehirUz(x,z)<.34?'n':d>.42?'d':d>.13?'t':col(x,z)>.5?'c':kar(x,z)>.5?'k':orman(x,z)>.5?'a':iklim(x,z)<.5?'b':'o')}
// '~' : kısmen kara, basılamaz kıyı
// Şehir: yaklaşık yeri (46 kare ölçeğinde), liman mı, kaç altıgen kaplar
const S:Record<string,[number,number,number,number]>={nal:[6,6,0,5],kuz:[11.5,3.6,0,3],ard:[3.8,10,1,3],kum:[14.4,5.6,0,3],tuz:[16.6,11.6,1,4],kor:[23.4,5.4,0,4],kar:[28.4,7.4,0,3],sel:[31.4,11.4,1,5],gok:[39.6,4.8,0,4],ipe:[41.4,9,1,4],saf:[10.4,16.8,1,5],bah:[7.6,21.8,0,3],keh:[19.4,21.4,1,3],mer:[27,17.4,1,5],inc:[34.2,16.6,1,1],fen:[40.6,19,1,1],sis:[31,23,1,1],
  vad:[12.6,11.4,0,3],cin:[28.3,3.4,0,3],dor:[37.4,10.6,0,3],zey:[16.4,17.4,1,3],dik:[4.6,14.6,0,1],yos:[25.6,12.4,1,1],akb:[43.6,13.8,1,1],kuy:[37.4,23.8,1,1]};
const sehir:Record<string,number>={},alanlar:Record<string,number[]>={};const dolu=new Map<number,string>();for(const k in S){const l=S[k][2],x=S[k][0]*1.15,z=S[k][1]*1.15;let b=-1,m=1e9;for(let i=0;i<T.length;i++){if('.~dn'.includes(T[i]))continue;if(l&&!komsu(i).some(j=>T[j]==='.'||T[j]==='~'))continue;const[a,c]=mer(i),d=Math.hypot(a-x,c-z);if(d<m){m=d;b=i}}sehir[k]=b;T[b]='o';dolu.set(b,k)}
// Şehirler merkezden dışarı, kıyıya ve araziye uyarak düzensiz büyür
let t0=77;const zar=()=>(t0=(t0*16807)%2147483647)/2147483647;
for(const k in S){const A=[sehir[k]];const[cx,cz]=mer(sehir[k]);while(A.length<S[k][3]){const ad=[...new Set(A.flatMap(komsu))].filter(i=>!dolu.has(i)&&!'.~dnt'.includes(T[i])&&!komsu(i).some(j=>dolu.has(j)&&dolu.get(j)!==k));if(!ad.length)break;const p=(i:number)=>{const[x,z]=mer(i);return komsu(i).filter(j=>A.includes(j)).length*.55-Math.hypot(x-cx,z-cz)*.5+zar()*1.1};const i=ad.map(i=>[p(i),i]).sort((a,b)=>b[0]-a[0])[0][1];A.push(i);dolu.set(i,k);T[i]='o'}alanlar[k]=A}
const kenar=new Set<string>(),ek=(a:number,b:number)=>a<b?a+'-'+b:b+'-'+a;
function ara(a:number,b:number,w:(u:number,v:number)=>number){const D=new Map([[a,0]]),P=new Map<number,number>(),Q=new Set([a]);while(Q.size){let u=-1,m=1e9;for(const q of Q)if(D.get(q)!<m){m=D.get(q)!;u=q}Q.delete(u);if(u===b)break;for(const v of komsu(u)){const c=w(u,v);if(!isFinite(c))continue;if(m+c<(D.get(v)??1e9)){D.set(v,m+c);P.set(v,u);Q.add(v)}}}if(!P.has(b))return null;const o=[b];while(o[0]!==a)o.unshift(P.get(o[0])!);return o}
const YOL='nal-kuz,nal-ard,nal-kum,kuz-kum,kum-vad,vad-tuz,ard-vad,kum-kor,kor-cin,cin-kar,kor-kar,kar-sel,kar-yos,yos-sel,kar-gok,gok-dor,dor-ipe,gok-ipe,sel-dor,ard-dik,dik-saf,saf-zey,saf-bah,zey-keh,bah-keh'.split(',');
for(const y of YOL){const[a,b]=y.split('-');const p=ara(sehir[a],sehir[b],(u,v)=>'.~'.includes(T[v])?Infinity:dolu.has(u)&&dolu.get(u)===dolu.get(v)?.2:dolu.has(v)&&v!==sehir[b]&&![a,b].includes(dolu.get(v)!)?6:kenar.has(ek(u,v))?.5:T[v]==='d'?4:T[v]==='n'?3:T[v]==='t'?1.6:'ck'.includes(T[v])?1.3:1);if(!p)throw Error('yol yok '+y);for(let i=1;i<p.length;i++)kenar.add(ek(p[i-1],p[i]))}
const yk=[...new Set([...kenar].flatMap(e=>e.split('-').map(Number)))];
// Yol geçen dağ geçittir, yol geçen nehir köprüdür
const liman=Object.keys(S).filter(k=>S[k][2]);const deniz:{a:string;b:string;yol:number[]}[]=[];
for(let i=0;i<liman.length;i++)for(let j=i+1;j<liman.length;j++){const A=sehir[liman[i]],B=sehir[liman[j]];const p=ara(A,B,(u,v)=>v===B?1:T[v]==='.'?(komsu(v).some(k=>T[k]!=='.')?1.5:1):T[v]==='~'?3:Infinity);if(p)deniz.push({a:liman[i],b:liman[j],yol:p})}
let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const uz=(a:number,b:number)=>Math.hypot(mer(a)[0]-mer(b)[0],mer(a)[1]-mer(b)[1]);const olay:number[]=[];
for(const i of [...yk].sort(()=>rnd()-.5))if(olay.length<20&&!dolu.has(i)&&!'dn'.includes(T[i])&&Object.values(sehir).every(c=>uz(c,i)>1.4)&&olay.every(o=>uz(o,i)>3))olay.push(i);
fs.writeFileSync('src/data/harita.json',JSON.stringify({arazi:T.map(t=>t==='~'?'.':t).join(''),sehir,alan:alanlar,liman,yollar:[...kenar].map(e=>e.split('-').map(Number)),deniz,olay}));
for(let r=0;r<ROWS;r++){let l=r&1?' ':'';for(let c=0;c<COLS;c++){const i=id(c,r),k=Object.keys(sehir).find(k=>sehir[k]===i);l+=(k?k[0].toUpperCase():dolu.has(i)?'@':olay.includes(i)?'?':yk.includes(i)?'#':T[i]==='.'?' ':T[i])+' '}console.log(l)}
for(const k in S)console.log(k,mer(sehir[k]).map(v=>+(v/1.15).toFixed(1)),alanlar[k].length+'/'+S[k][3]);console.log(T.filter(t=>!'.~'.includes(t)).length,'kare',yk.length,'yol',deniz.length,'deniz hattı',olay.length,'olay');
