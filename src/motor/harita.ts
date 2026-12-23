import H from '../data/harita.json';import {COLS,ROWS,YK} from './dunya';import {HATLAR,SEHIRLER,type SehirId,type DevletId} from '../data/veri';
export {COLS,ROWS};export const arazi=H.arazi as string,OLAY_KARE=H.olay as number[];export const SEHIR_KARE=H.sehir as Record<SehirId,number>,LIMAN=H.liman as SehirId[];
export const KARE_SEHIR:Record<number,SehirId>={};
/** Şehrin kapladığı altıgenler. İlki merkezdir. */
export const SEHIR_ALAN=H.alan as Record<SehirId,number[]>;for(const k in SEHIR_ALAN)for(const i of SEHIR_ALAN[k as SehirId])KARE_SEHIR[i]=k as SehirId;
/** Şehrin herhangi bir altıgeni yerine merkezini verir */
export const merkezKare=(i:number)=>KARE_SEHIR[i]?SEHIR_KARE[KARE_SEHIR[i]]:i;
const an=(a:number,b:number)=>a<b?a*10000+b:b*10000+a;
export const YOLLAR=H.yollar as [number,number][];const YOL=new Set(YOLLAR.map(([a,b])=>an(a,b)));
export const YOL_KARE=new Set(YOLLAR.flat());export const yolMu=(a:number,b:number)=>YOL.has(an(a,b));
/** Kare merkezleri, komşular arası uzaklık = 1, dünya ortası (0,0) */
export const konum=(i:number):[number,number]=>{const r=i/COLS|0;return[(i%COLS)+(r&1)/2-COLS/2,r*YK-ROWS*YK/2]};
export const KOMSU:number[][]=Array.from({length:COLS*ROWS},(_,i)=>{const c=i%COLS,r=i/COLS|0,o=r&1;return([[c-1,r],[c+1,r],[c-1+o,r-1],[c+o,r-1],[c-1+o,r+1],[c+o,r+1]]).filter(([a,b])=>a>=0&&b>=0&&a<COLS&&b<ROWS).map(([a,b])=>b*COLS+a)});
export type Mod='kara'|'deve'|'okuz'|'ulak'|'balon';const UYUM:Partial<Record<Mod,string>>={deve:'c',okuz:'a',ulak:'k'};
export const acik=(i:number)=>arazi[i]!=='.'&&((arazi[i]!=='d'&&arazi[i]!=='n')||YOL_KARE.has(i));
/** Her kare 1 hamledir, şehrin içi bedavadır. Dağ ve nehir yalnız yoldan (geçit, köprü) geçilir. Balon rüzgâra bağlıdır. */
export function adimBedeli(a:number,b:number,mod:Mod,ruzgar:number):number{const t=arazi[b];if(t==='.')return Infinity;if(KARE_SEHIR[a]&&KARE_SEHIR[a]===KARE_SEHIR[b])return 0;/* şehir içi */
  if(mod==='balon'){const[x,y]=konum(a),[u,v]=konum(b);const d=(u-x)*Math.cos(ruzgar)+(v-y)*Math.sin(ruzgar);return d>.4?.7:d<-.4?1.5:1}
  if(yolMu(a,b))return 1;return'dn'.includes(t)||'dn'.includes(arazi[a])?Infinity:1}
const KEYIF:Record<string,number>={o:.3,b:.3,a:.7,t:1.1,c:.7,k:.7};
export function rota(a:number,b:number,mod:Mod,ruzgar=0):number[]|null{
  const D=new Float64Array(COLS*ROWS).fill(Infinity),P=new Int32Array(COLS*ROWS).fill(-1);D[a]=0;const Q=new Set([a]);
  while(Q.size){let u=-1,m=Infinity;for(const q of Q)if(D[q]<m){m=D[q];u=q}Q.delete(u);if(u===b)break;
    for(const v of KOMSU[u]){const w=m+adimBedeli(u,v,mod,ruzgar)+(mod==='balon'||yolMu(u,v)?0:UYUM[mod]===arazi[v]?.1:KEYIF[arazi[v]]??0);if(w<D[v]){D[v]=w;P[v]=u;Q.add(v)}}}
  if(D[b]===Infinity)return null;const o=[b];while(o[0]!==a)o.unshift(P[o[0]]);return o}
const ids=Object.keys(SEHIR_KARE) as SehirId[];
export const denizYolu=(a:SehirId,b:SehirId)=>{const d=(H.deniz as {a:string;b:string;yol:number[]}[]).find(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a));return d?d.a===a?d.yol:[...d.yol].reverse():null};
export const denizGun=(a:SehirId,b:SehirId)=>Math.max(1,Math.round((denizYolu(a,b)?.length??99)/8));
/** Şehirler arası yaklaşık gün (kara ve düzenli gemi hatları birlikte) ve ilk durak */
export const GUN={} as Record<SehirId,Record<SehirId,number>>;export const DURAK={} as Record<SehirId,Record<SehirId,{h:SehirId;gemi:boolean}>>;
for(const a of ids){GUN[a]={} as never;DURAK[a]={} as never;for(const b of ids){GUN[a][b]=a===b?0:Infinity;if(a!==b){const r=rota(SEHIR_KARE[a],SEHIR_KARE[b],'kara');if(r){GUN[a][b]=r.slice(1).reduce((t,h,i)=>t+adimBedeli(r[i],h,'kara',0),0)/4.6;DURAK[a][b]={h:b,gemi:false}}}}}
for(const[a,b]of HATLAR){const g=denizGun(a,b)+.4;for(const[x,y]of[[a,b],[b,a]] as [SehirId,SehirId][])if(g<GUN[x][y]){GUN[x][y]=g;DURAK[x][y]={h:y,gemi:true}}}
for(const k of ids)for(const a of ids)for(const b of ids)if(GUN[a][k]+GUN[k][b]<GUN[a][b]-1e-9){GUN[a][b]=GUN[a][k]+GUN[k][b];DURAK[a][b]=DURAK[a][k]}
export const YAKIN={} as Record<SehirId,SehirId[]>;for(const a of ids)YAKIN[a]=ids.filter(b=>b!==a).sort((x,y)=>GUN[a][x]-GUN[a][y]).slice(0,3);
export const enYakinSehir=(i:number)=>{const[x,y]=konum(i);const d=(z:SehirId)=>{const[u,v]=konum(SEHIR_KARE[z]);return Math.hypot(u-x,v-y)};return ids.reduce((m,k)=>d(k)<d(m)?k:m)};
const uzaklik=(i:number,s:SehirId)=>{const[x,y]=konum(i),[u,v]=konum(SEHIR_KARE[s]);return Math.hypot(u-x,v-y)};
/** Karenin ait olduğu ülke. Bağımsız şehirlerin çevresi ve ıssız yerler kimsenin değildir. */
export const devletKare=(i:number):DevletId|null=>{const s=enYakinSehir(i);return uzaklik(i,s)<7?SEHIRLER[s].devlet:null};
/** Aynı bayrak altındaki iki farklı şehir */
export const kardes=(a:SehirId,b:SehirId)=>a!==b&&SEHIRLER[a].devlet!==null&&SEHIRLER[a].devlet===SEHIRLER[b].devlet;
/** Kardeş şehirleri birbirine bağlayan, devriyenin tuttuğu yollar */
export const IC_YOL=new Map<number,DevletId>();for(const a of ids)for(const b of ids)if(a<b&&kardes(a,b)){const r=rota(SEHIR_KARE[a],SEHIR_KARE[b],'kara');if(r&&r.every(h=>YOL_KARE.has(h)||KARE_SEHIR[h])&&r.every(h=>!KARE_SEHIR[h]||SEHIRLER[KARE_SEHIR[h]].devlet===SEHIRLER[a].devlet))for(const h of r)if(!KARE_SEHIR[h])IC_YOL.set(h,SEHIRLER[a].devlet!)}
