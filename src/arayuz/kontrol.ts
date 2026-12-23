import {useSyncExternalStore} from 'react';import * as M from '../motor/motor';import {Sahne} from '../sahne/sahne';import {SEHIR_KARE,KARE_SEHIR,adimBedeli,konum} from '../motor/harita';import {SEHIRLER,SEHIR_IDLER,MALLAR,MAL_IDLER,type SehirId,type MalId} from '../data/veri';
import {SORULAR,type Olay,type Secenek,type Sonuc} from '../data/icerik';import {HIKAYE} from '../data/hikaye';import {ses,sesBaslat} from './ses';
export type Modal={tur:'olay';olay:Olay;sonuc?:{ok:boolean;sonuc:Sonuc;zarli:boolean}}|{tur:'soru';i:number;cevap?:number}|{tur:'hikaye';n:number;sonuc?:string}|{tur:'son'}|{tur:'yardim'}|null;
const ANAHTAR='nal-ve-ruzgar-1';let dinle=new Set<()=>void>(),s=0;
export const K={d:null as unknown as M.Durum,sahne:null as Sahne|null,basladi:false,mesgul:false,dur:false,secili:null as number|null,rota:null as number[]|null,modal:null as Modal,duz:false,mal:'ipek' as MalId,panel:true,uyari:'',bekle:null as null|(()=>void)};
export const ben=()=>K.d.oyuncular[0];
export function yenile(){s++;dinle.forEach(f=>f());requestAnimationFrame(kaydir);if(K.sahne&&K.d){K.sahne.guncelle(K.d);etiketle()}}
const kaydir=()=>{const S=K.sahne;if(!S)return;const a=document.querySelector('aside:not(.kapali)'),k=innerWidth<=820;const g=document.querySelector('.giris');S.kayH=g?(k?{x:0,y:innerHeight*.26}:{x:-240,y:0}):{x:a&&!k?200:0,y:a&&k?innerHeight*.2:-20}};addEventListener('resize',kaydir);
export const kullan=()=>useSyncExternalStore(f=>(dinle.add(f),()=>dinle.delete(f)),()=>s);
export const kayitVar=()=>{try{return!!localStorage.getItem(ANAHTAR)}catch{return false}};
const kaydet=()=>{try{K.d.bitti===null?localStorage.setItem(ANAHTAR,JSON.stringify(K.d)):localStorage.removeItem(ANAHTAR)}catch{}};
export function basla(ad:string,sehir:SehirId,devam=false){sesBaslat();let d:M.Durum|null=null;if(devam)try{d=JSON.parse(localStorage.getItem(ANAHTAR)!)}catch{}K.d=d??M.yeniOyun(ad.trim()||'Melih',sehir);K.basladi=true;K.secili=null;K.rota=null;K.modal=null;K.panel=true;K.sahne!.saat=9.5;yenile();K.sahne!.mesafe=innerWidth<800?13:14;K.sahne!.odak(ben().yer);if(ben().sefer)void yolaCik()}
let uy=0;export function uyar(m:string){K.uyari=m;clearTimeout(uy);uy=window.setTimeout(()=>{K.uyari='';yenile()},3200);yenile()}
/** Bir işlemi dener, sesini çalar, ekranı tazeler */
export function yap(f:()=>unknown,cal:keyof typeof ses='para',hata='Şu an yapılamıyor.'){if(K.mesgul)return;const r=f();if(r===false||r===0||r===null){ses.kotu();uyar(hata)}else{(ses[cal] as(t:string)=>void)('');rotaTaze();kaydet();yenile();if(K.d.bitti!==null)bitir()}return r}
const bitir=()=>{K.modal={tur:'son'};ses.can();kaydet();yenile()};
export function rotaTaze(){const p=ben();K.rota=K.secili!==null&&K.secili!==p.yer&&!p.sefer?M.rotaBul(K.d,p,K.secili):null;K.sahne?.sec(K.secili);K.sahne?.rotaGoster(K.rota,p.kalan,M.hiz(p),M.mod(p),K.d.ruzgar)}
export function sec(i:number){if(!K.basladi||K.mesgul||K.modal)return;K.secili=i===K.secili||i===ben().yer?null:i;K.panel=true;rotaTaze();if(K.secili!==null&&!K.rota)uyar('Oraya karadan yol yok. Bir limandan gemiye binebilir ya da balonla geçebilirsin.');if(K.secili!==null){const[x,z]=konum(ben().yer),[u,v]=konum(K.secili),S=K.sahne!;S.uc={x:(x+u)/2,z:(z+v)/2};S.mesafe=Math.min(34,Math.max(S.mesafe,Math.hypot(u-x,v-z)*(innerWidth<820?1.9:1.35)+4))}ses.kagit();yenile()}
export function gorunum(){K.duz=!K.duz;K.sahne!.duzHedef=K.duz?1:0;yenile()}
const bekleModal=()=>new Promise<void>(r=>{K.bekle=r});
export function modalKapat(){const m=K.modal;K.modal=null;const b=K.bekle;K.bekle=null;yenile();b?.();if(m?.tur!=='son'&&K.d?.bitti!==null&&K.d?.bitti!==undefined&&!K.mesgul)bitir()}
async function goster(o:Olay){K.modal={tur:'olay',olay:o};ses.can();yenile();await bekleModal()}
export function olaySecim(x:Secenek){const m=K.modal;if(m?.tur!=='olay'||m.sonuc)return;const r=M.secenekUygula(K.d,ben(),x);m.sonuc={...r,zarli:!!x.zar};r.ok?ses.iyi():ses.kotu();yenile()}
export function soruAc(){const i=M.soruCek(K.d,ben());if(i===null)return uyar('Bugünkü soruyu cevapladın. Yarın yenisi var.');K.modal={tur:'soru',i};ses.kagit();yenile()}
export function soruCevap(c:number){const m=K.modal;if(m?.tur!=='soru'||m.cevap!==undefined)return;m.cevap=c;M.soruCevap(K.d,ben(),m.i,c)?ses.iyi():ses.kotu();kaydet();yenile()}
export function hikayeSecim(i:number){const m=K.modal;if(m?.tur!=='hikaye'||m.sonuc)return;m.sonuc=M.hikayeIlerle(K.d,i).sonuc;ses.iyi();kaydet();yenile()}
export async function hikayeBak(){if(!M.hikayeVar(K.d))return;K.modal={tur:'hikaye',n:K.d.hikaye};if(K.d.hikaye===HIKAYE.length-1)ses.motor();else ses.can();yenile();await bekleModal()}
async function gunGec(){const S=K.sahne!,p=ben();const sf=p.sefer?{...p.sefer}:null,g0=K.d.gun;const iz=M.gunBitir(K.d);const uzun=Math.max(0,...iz.map(z=>z.yol.length-1)),sn=S.saat;
  const yz=iz.map(async z=>{for(const h of z.yol.slice(1))await S.yuru(z.id,h,Math.min(150,900/Math.max(1,uzun)),false)});
  if(sf){const T=sf.varis-sf.cikis;await S.sefer(sf.tur,sf.nereden,sf.nereye,(g0-sf.cikis)/T,(g0+1-sf.cikis)/T,p.renk)}else await S.anim(1100,t=>{S.saat=sn+t*(24-sn+6.5)});
  await Promise.all(yz);S.saat=sf?9:6.5;kaydet();yenile()}
export async function yolaCik(){const p=ben(),S=K.sahne!;if(K.mesgul)return;if(!p.sefer){if(K.secili===null||!K.rota)return;p.hedef=K.secili}K.mesgul=true;K.dur=false;K.panel=false;sesBaslat();yenile();
  while(p.sefer&&K.d.bitti===null){ses[p.sefer.tur==='tren'?'duduk':'can']();const v=p.sefer.varis;await gunGec();if(K.d.gun>=v)await vardi()}
  while(p.hedef!==null&&!K.dur&&K.d.bitti===null){const y=M.rotaBul(K.d,p,p.hedef);if(!y||y.length<2)break;const m=M.mod(p),bdl=adimBedeli(y[0],y[1],m,K.d.ruzgar);
    if(bdl>p.kalan){await gunGec();if(p.kalan<bdl){uyar('Hayvanlar çok yorgun. Bir gün dinlen.');break}continue}
    for(const h of y.slice(1)){if(K.dur||!M.adim(K.d,p,h))break;ses.nal(p.birimler[0].tur);S.saat=Math.min(19.5,S.saat+1.9);const bas=S.saat-1.9;void S.anim(400,t=>{S.saat=bas+1.9*t});await S.yuru(0,h,430,true);yenile();
      if(h!==p.hedef){const o=M.kareOlayi(K.d,p);if(o){await goster(o);yenile()}}if(K.d.bitti!==null)break}
    if(K.d.bitti!==null)break;
    if(p.yer===p.hedef){if(KARE_SEHIR[p.yer]){M.sehreVar(K.d,p);p.kalan=0;await vardi()}else p.hedef=null;break}
    if(K.dur)break;const o=M.geceOlayi(K.d,p);if(o)await goster(o);if(K.d.bitti===null)await gunGec();K.sahne!.rotaGoster(M.rotaBul(K.d,p,p.hedef!),p.kalan,M.hiz(p),M.mod(p),K.d.ruzgar)}
  if(K.dur)p.hedef=null;if(p.yer===K.secili)K.secili=null;K.mesgul=false;K.panel=true;rotaTaze();kaydet();yenile();if(K.d.bitti!==null)bitir()}
async function vardi(){ses.iyi();K.secili=null;K.sahne!.odak(ben().yer);yenile();await hikayeBak()}
export async function bekleGun(otelde=false){if(K.mesgul)return;if(otelde&&!M.otel(K.d,ben())){ses.kotu();return uyar('Otel için paran yetmiyor.')}K.mesgul=true;yenile();const o=M.geceOlayi(K.d,ben());if(o)await goster(o);if(K.d.bitti===null)await gunGec();K.mesgul=false;rotaTaze();yenile();if(K.d.bitti!==null)bitir()}
export const sefer=(h:SehirId,t:string)=>{if(yap(()=>M.seferBin(K.d,ben(),h,t),'can','Bilet için paran yetmiyor.'))void yolaCik()};
function etiketle(){const p=ben(),bur=M.sehirde(p),S=K.sahne!;for(const id of SEHIR_IDLER){const e=S.etiket.get(id)!,b=p.bilgi[id],i=MAL_IDLER.indexOf(K.mal);const f=b?.fiyat[K.mal],o=f?f/MALLAR[K.mal].taban:1,g=b?K.d.gun-b.gun:0;const is=p.sozlesmeler.some(x=>x.nereye===id);void i;
  e.className='etiket'+(id===bur?' burada':'')+(SEHIR_KARE[id]===K.secili?' secili':'')+(is?' is':'')+(g>8?' eski':'')+(o<.85?' ucuz':o>1.2?' pahali':'');e.lastElementChild!.textContent=f?String(f):'?';e.setAttribute('aria-label',`${SEHIRLER[id].ad}, ${MALLAR[K.mal].ad} ${f} kredi, ${g} gün önce`)}}
Object.assign(window,{oyun:K,motor:M});
export {SORULAR,HIKAYE,M};
