// Gerçek kıyılardan altıgen harita üretir: npm run harita
import fs from 'node:fs';import {createRequire} from 'node:module';
import {feature} from 'topojson-client';import {geoContains} from 'd3-geo';
const req=createRequire(import.meta.url);
const topo=JSON.parse(fs.readFileSync(req.resolve('world-atlas/land-50m.json')));
const land=feature(topo,topo.objects.land);
const LON0=24.5,LAT0=51.5,KX=Math.cos(30*Math.PI/180),W=2.08,COLS=42,ROWS=30,RH=W*Math.sqrt(3)/2;
const merkez=(c,r)=>[(c+(r&1)/2)*W+W/2,r*RH+RH/2];
const lonlat=(c,r)=>{const[x,y]=merkez(c,r);return[LON0+x/KX,LAT0-y]};
const id=(c,r)=>r*COLS+c;
const bul=(lon,lat,sadeceKara=false)=>{const x=(lon-LON0)*KX,y=LAT0-lat;let b=-1,bd=1e9;for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(sadeceKara&&!T[id(c,r)])continue;const[a,e]=merkez(c,r),d=(a-x)**2+(e-y)**2;if(d<bd){bd=d;b=id(c,r)}}return b};
const komsu=i=>{const c=i%COLS,r=i/COLS|0,o=r&1;return[[c-1,r],[c+1,r],[c-1+o,r-1],[c+o,r-1],[c-1+o,r+1],[c+o,r+1]].filter(([a,b])=>a>=0&&b>=0&&a<COLS&&b<ROWS).map(([a,b])=>id(a,b))};
const T=Array(COLS*ROWS).fill(null);
const col=[[47,23,7,5],[60,40.5,4.5,2],[82,39,5.5,1.6],[105,43.5,8,2.6],[56.5,32.8,3,2.4],[71.5,27.3,2.4,2],[39.5,32.5,2.6,2.2]];
for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const[lo,la]=lonlat(c,r);
 let n=0;for(const[dx,dy]of[[0,0],[.6,0],[-.6,0],[0,.5],[0,-.5]])if(geoContains(land,[lo+dx,la+dy]))n++;
 if(n<3)continue;
 let t='o';if(la>42.5)t='b';if((lo>92&&la<24)||(lo>108&&la<32)||(lo>74&&lo<79&&la<16)||(lo>101&&la<30))t='a';
 if(lo>36&&lo<60&&la<32)t='c';if(lo<38&&la<31)t='c';
 if(col.some(([x,y,a,b])=>((lo-x)/a)**2+((la-y)/b)**2<1))t='c';T[id(c,r)]=t}
const daglar=[[[40,43.6],[48,41.7]],[[74.5,35],[80,31],[88,28.3],[96,28.6]],[[75.5,37],[82,36],[92,36]],[[72,42],[80,42.4],[87,43.2]],[[66,35],[72,36.8]],[[45,36.5],[50,32],[54,29]],[[50,37],[54,36.2]],[[84,32.5],[94,32]],[[87,49.5],[95,46.5]],[[99,31],[101,27]]];
for(const l of daglar)for(let k=0;k<l.length-1;k++)for(let s=0;s<=40;s++){const f=s/40,i=bul(l[k][0]+(l[k+1][0]-l[k][0])*f,l[k][1]+(l[k+1][1]-l[k][1])*f);if(T[i])T[i]='d'}
const S={ist:[29.5,41.1],tbs:[44.8,41.7],bak:[49.6,40.4],bgt:[44.4,33.3],dub:[55.3,25.0],thr:[51.4,35.6],smk:[67,39.7],ksg:[76,39.5],alm:[76.9,43.8],krc:[67.2,25.1],del:[77.2,28.6],bom:[73.2,19.1],bkk:[100.5,14],sin:[103.8,1.4],xia:[108.9,34.3],sha:[120.9,31.2]};
const sehir={};for(const k in S){const i=bul(...S[k]);T[i]=T[i]&&T[i]!='d'?T[i]:'o';sehir[k]=i}
// Boğazlar ve dar kıyılar için kara köprüleri
for(const p of [[32,40.6],[34,39.8],[100,11.5],[99.3,10],[99.5,8.2],[100.5,6.3],[101.7,4.5],[102.7,3]]){const i=bul(...p);T[i]??='a'}
const kenar=new Set(),ek=(a,b)=>a<b?a+'-'+b:b+'-'+a;
function yol(a,b){const D=new Map([[a,0]]),P=new Map(),Q=new Set([a]);while(Q.size){let u=-1,m=1e9;for(const q of Q)if(D.get(q)<m){m=D.get(q);u=q}Q.delete(u);if(u===b)break;for(const v of komsu(u)){if(!T[v])continue;const w=m+(kenar.has(ek(u,v))?.55:T[v]=='d'?3.5:T[v]=='c'?1.3:1);if(w<(D.get(v)??1e9)){D.set(v,w);P.set(v,u);Q.add(v)}}}
 if(!P.has(b)&&a!==b)throw Error('yol yok '+a+' '+b);const o=[b];while(o[0]!==a)o.unshift(P.get(o[0]));for(let i=1;i<o.length;i++)kenar.add(ek(o[i-1],o[i]));return o.length}
const Y=[['ist',[33,40],'tbs'],['tbs','bak'],['ist',[33,40],[38.5,37.2],'bgt'],['bak',[49,37.7],'thr'],['bgt','thr'],['bgt',[47.5,30.3],[49.8,26.6],[52,24],'dub'],['thr',[59.6,36.3],'smk'],['smk','ksg'],['ksg',[83,41],[89,42.3],[94.7,40.1],[103.8,36],'xia'],['smk',[69.3,41.5],'alm'],['alm',[82,44.6],[88,44],[89,42.3]],['xia','sha'],['thr',[54.5,31.9],[57,30.2],[61,28.5],'krc'],['krc',[73,26.3],'del'],['del','bom'],['smk',[69.2,34.5],[74.3,31.5],'del'],['del',[83,25.3],[88.4,23],[92.5,24.5],[96.1,21.9],'bkk'],['bkk',[99.5,9],[101.7,3.6],'sin'],[[96.1,21.9],[102.7,25],[104,30.6],'xia'],[[102.7,25],[113.3,23.6],'sha']];
for(const l of Y){const p=l.map(x=>typeof x=='string'?sehir[x]:bul(...x,true));for(let i=1;i<p.length;i++)yol(p[i-1],p[i])}
// Ana karaya bağlı olmayan kareler oynanamaz ama çizilir
const bagli=new Set([sehir.ist]),q=[sehir.ist];while(q.length)for(const v of komsu(q.pop()))if(T[v]&&!bagli.has(v)){bagli.add(v);q.push(v)}
for(const k in sehir)if(!bagli.has(sehir[k]))throw Error('kopuk '+k);
// Olay kareleri: birbirinden ve şehirlerden uzak
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const yolK=[...new Set([...kenar].flatMap(e=>e.split('-').map(Number)))];
const pos=i=>merkez(i%COLS,i/COLS|0),uz=(a,b)=>Math.hypot(pos(a)[0]-pos(b)[0],pos(a)[1]-pos(b)[1])/W;const olay=[];
for(const i of [...yolK].sort(()=>rnd()-.5))if(olay.length<24&&Object.values(sehir).every(c=>uz(c,i)>1.4)&&olay.every(o=>uz(o,i)>3.4))olay.push(i);
fs.writeFileSync('src/data/harita.json',JSON.stringify({COLS,ROWS,LON0,LAT0,KX,W,arazi:T.map(t=>t??'.').join(''),sehir,yollar:[...kenar].map(e=>e.split('-').map(Number)),olay,kopuk:T.map((t,i)=>t&&!bagli.has(i)?i:-1).filter(i=>i>=0)}));
for(let r=0;r<ROWS;r++){let l=r&1?' ':'';for(let c=0;c<COLS;c++){const i=id(c,r),k=Object.keys(sehir).find(k=>sehir[k]===i);l+=(k?k[0].toUpperCase():olay.includes(i)?'?':yolK.includes(i)?'#':T[i]??' ')+' '}console.log(l)}
console.log(T.filter(Boolean).length,'kara',yolK.length,'yol',olay.length,'olay')
