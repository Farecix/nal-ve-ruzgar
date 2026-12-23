import H from '../data/harita.json';import type {SehirId} from '../data/veri';
export const {COLS,ROWS,arazi,olay:OLAY_KARE}=H;export const SEHIR_KARE=H.sehir as Record<SehirId,number>;
export const KARE_SEHIR:Record<number,SehirId>={};for(const k in SEHIR_KARE)KARE_SEHIR[SEHIR_KARE[k as SehirId]]=k as SehirId;
const an=(a:number,b:number)=>a<b?a*10000+b:b*10000+a;
export const YOLLAR=H.yollar as [number,number][];const YOL=new Set(YOLLAR.map(([a,b])=>an(a,b)));
export const YOL_KARE=new Set(YOLLAR.flat());export const yolMu=(a:number,b:number)=>YOL.has(an(a,b));
/** Kare merkezleri, komşular arası uzaklık = 1 */
export const konum=(i:number):[number,number]=>{const r=i/COLS|0;return[(i%COLS)+(r&1)/2-COLS/2,(r-ROWS/2)*Math.sqrt(3)/2]};
export const KOMSU:number[][]=Array.from({length:COLS*ROWS},(_,i)=>{const c=i%COLS,r=i/COLS|0,o=r&1;return([[c-1,r],[c+1,r],[c-1+o,r-1],[c+o,r-1],[c-1+o,r+1],[c+o,r+1]]).filter(([a,b])=>a>=0&&b>=0&&a<COLS&&b<ROWS).map(([a,b])=>b*COLS+a)});
export type Mod='kara'|'deve'|'balon';
export function adimBedeli(a:number,b:number,mod:Mod,ruzgar:number):number{
  const t=arazi[b];if(t==='.')return Infinity;
  if(mod==='balon'){const[x,y]=konum(a),[u,v]=konum(b);const d=(u-x)*Math.cos(ruzgar)+(v-y)*Math.sin(ruzgar);return d>.4?.65:d<-.4?1.5:1}
  if(yolMu(a,b))return 1;if(t==='d')return Infinity;return mod==='deve'?1:2}
export function rota(a:number,b:number,mod:Mod,ruzgar=0):number[]|null{
  const D=new Float64Array(COLS*ROWS).fill(Infinity),P=new Int32Array(COLS*ROWS).fill(-1);D[a]=0;const Q=new Set([a]);
  while(Q.size){let u=-1,m=Infinity;for(const q of Q)if(D[q]<m){m=D[q];u=q}Q.delete(u);if(u===b)break;
    for(const v of KOMSU[u]){const w=m+adimBedeli(u,v,mod,ruzgar)+(mod!=='balon'&&!yolMu(u,v)?.05:0);if(w<D[v]){D[v]=w;P[v]=u;Q.add(v)}}}
  if(D[b]===Infinity)return null;const o=[b];while(o[0]!==a)o.unshift(P[o[0]]);return o}
export const bedel=(y:number[],mod:Mod,r=0)=>{let t=0;for(let i=1;i<y.length;i++)t+=adimBedeli(y[i-1],y[i],mod,r);return t};
/** Şehirler arası yol uzunluğu ve en yakın üç komşu */
export const UZAKLIK={} as Record<SehirId,Record<SehirId,number>>;const ids=Object.keys(SEHIR_KARE) as SehirId[];
for(const a of ids){UZAKLIK[a]={} as Record<SehirId,number>;for(const b of ids)UZAKLIK[a][b]=UZAKLIK[b]?.[a]??(a===b?0:bedel(rota(SEHIR_KARE[a],SEHIR_KARE[b],'kara')!,'kara'))}
export const YAKIN={} as Record<SehirId,SehirId[]>;for(const a of ids)YAKIN[a]=ids.filter(b=>b!==a).sort((x,y)=>UZAKLIK[a][x]-UZAKLIK[a][y]).slice(0,3);
export const enYakinSehir=(i:number)=>{const[x,y]=konum(i);return ids.reduce((m,k)=>{const d=(z:SehirId)=>{const[u,v]=konum(SEHIR_KARE[z]);return Math.hypot(u-x,v-y)};return d(k)<d(m)?k:m})};
