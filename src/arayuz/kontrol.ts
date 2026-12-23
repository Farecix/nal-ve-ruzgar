import {useSyncExternalStore} from 'react';import * as M from '../motor/motor';import {Sahne} from '../sahne/sahne';import {SEHIR_KARE,KARE_SEHIR,adimBedeli,konum,acik,arazi,merkezKare} from '../motor/harita';import {SEHIRLER,SEHIR_IDLER,MALLAR,type SehirId,type MalId,type Zorluk} from '../data/veri';
import {SORULAR,type Olay,type Secenek,type Sonuc} from '../data/icerik';import {HIKAYE} from '../data/hikaye';import {ses,sesBaslat} from './ses';import * as O from './oda';
export type Modal={tur:'olay';olay:Olay;sonuc?:{ok:boolean;sonuc:Sonuc;zarli:boolean}}|{tur:'soru';i:number;cevap?:number}|{tur:'hikaye';n:number;sonuc?:string}|{tur:'dedikodu';liste:M.Soylenti[];han:boolean}|{tur:'onay';baslik:string;metin:string;tamam:string;f:()=>void}|{tur:'sabotaj';sonuc:string}|{tur:'son'|'yardim'|'posta'|'gundem'|'defter'|'devir'|'ses'|'menu'}|null;
const ANAHTAR='nal-ve-ruzgar-4';let dinle=new Set<()=>void>(),s=0;const bosSepet=():M.Sepet=>({al:{},sat:{}});
export const K={d:null as unknown as M.Durum,sahne:null as Sahne|null,basladi:false,mesgul:false,dur:false,secili:null as number|null,rota:null as number[]|null,gunler:null as number[]|null,modal:null as Modal,duz:false,mal:'ipek' as MalId,uyari:'',bekle:null as null|(()=>void),sepet:bosSepet(),kasa:false,
  oda:null as null|{kod:string;koltuk:number;kurucu:string;sira:string[];v:number;durum:'lobi'|'oyun'|'koptu';koltuklar:O.Koltuk[];ayrilan:string[]},gosterilen:-1};
export const ben=()=>K.d.oyuncular[K.oda&&K.oda.koltuk>=0?K.oda.koltuk:K.d.sira];export const siraBende=()=>!K.oda||K.d.sira===K.oda.koltuk;export const insanlar=()=>K.d.oyuncular.filter(p=>!p.yz);
export function yenile(){s++;dinle.forEach(f=>f());requestAnimationFrame(kaydir);if(K.sahne&&K.d){K.sahne.guncelle(K.d);etiketle()}}
const kaydir=()=>{const S=K.sahne;if(!S)return;const a=document.querySelector('aside:not(.kapali)'),k=innerWidth<=820;const g=document.querySelector('.giris');S.kayH=g?(k?{x:0,y:innerHeight*.26}:{x:-240,y:0}):{x:a&&!k?200:0,y:a&&k?innerHeight*.2:-20}};addEventListener('resize',kaydir);
export const kullan=()=>useSyncExternalStore(f=>(dinle.add(f),()=>dinle.delete(f)),()=>s);
export const kayitVar=()=>{try{return!!localStorage.getItem(ANAHTAR)}catch{return false}};
const kaydet=()=>{if(K.oda)return;try{K.d.bitti===null?localStorage.setItem(ANAHTAR,JSON.stringify(K.d)):localStorage.removeItem(ANAHTAR)}catch{}};
function ac(d:M.Durum){if(d.surum!==4){K.oda&&odaCik();return uyar('Bu oyun eski sürümde başlamış, yeni sürümde açılamıyor.')}K.sahne!.sifirla();K.d=d;K.basladi=true;K.secili=null;K.rota=null;K.modal=null;K.gosterilen=-1;K.sahne!.saat=9.5;K.sahne!.mesafe=innerWidth<800?13:14;yenile();turBasla()}
export function basla(insan:M.Kurulum[],yz:number,zorluk:Zorluk=1){sesBaslat();ac(M.yeniOyun(insan.map((h,i)=>({ad:h.ad.trim()||`Oyuncu ${i+1}`,sehir:h.sehir})),yz,undefined,zorluk));kaydet()}
export function yenidenBasla(){const d=K.d;K.modal=null;K.bekle=null;basla(d.kurulum.insan,d.kurulum.yz,d.zorluk)}
export function anaMenu(){K.modal=null;K.bekle=null;K.basladi=false;K.secili=null;K.kasa=false;K.sahne!.sifirla();K.sahne!.sec(null);K.sahne!.rotaGoster(null,null);for(const e of K.sahne!.etiket.values())e.className='etiket';K.sahne!.mesafe=30;K.d=null as unknown as M.Durum;yenile()}
/** Oyunu bırakır. Başka insan varsa kervanı vekile devreder, yoksa kaydı siler */
export async function terkEt(){const p=ben(),d=K.d;if(K.oda){const o=K.oda;try{if(siraBende()&&d.bitti===null){M.cekil(d,p);M.siraBitir(d);await O.odaYaz(o.kod,o.kurucu,o.sira,o.v+1,d)}else if(d.bitti===null)await O.ayrilYaz(o.kod)}catch{}odaCik();return anaMenu()}
  if(insanlar().length>1){K.modal=null;M.cekil(d,p);M.siraBitir(d);kaydet();yenile();return turBasla()}try{localStorage.removeItem(ANAHTAR)}catch{}anaMenu()}
export function devam(){sesBaslat();try{ac(JSON.parse(localStorage.getItem(ANAHTAR)!))}catch{uyar('Kayıt okunamadı.')}}
let uy=0;export function uyar(m:string){K.uyari=m;clearTimeout(uy);uy=window.setTimeout(()=>{K.uyari='';yenile()},3400);yenile()}
/** Bir işlemi dener, sesini çalar, ekranı tazeler */
export function yap(f:()=>unknown,cal:keyof typeof ses='para',hata='Şu an yapılamıyor.'){if(K.mesgul||!siraBende())return;const r=f();if(r===false||r===0||r===null){ses.kotu();uyar(hata)}else{(ses[cal] as(t:string)=>void)('');rotaTaze();kaydet();yenile();if(K.d.bitti!==null)bitir()}return r}
export const onayla=(baslik:string,metin:string,tamam:string,f:()=>void)=>{K.modal={tur:'onay',baslik,metin,tamam,f};ses.kagit();yenile()};
export const pencere=(t:'yardim'|'posta'|'gundem'|'defter'|'ses'|'menu')=>{if(K.modal)return;K.modal={tur:t};ses.kagit();yenile()};
const bitir=()=>{K.modal={tur:'son'};ses.can();kaydet();yenile()};
/* sepet */
export const sepetTemizle=()=>{K.sepet=bosSepet();K.kasa=false};
export function sepetDegis(tur:'al'|'sat',m:MalId,n:number){const o=tur==='al'?'sat':'al',v=Math.max(0,(K.sepet[tur][m]??0)+n);if(v)K.sepet[tur][m]=v;else delete K.sepet[tur][m];if(v)delete K.sepet[o][m];ses.kagit();yenile()}
/* harita */
export function rotaTaze(){const p=ben();K.rota=K.secili!==null&&K.secili!==p.yer&&!p.sefer?M.rotaBul(K.d,p,K.secili):null;K.gunler=K.rota?M.rotaPlan(K.d,p,K.rota):null;K.sahne?.sec(K.secili);K.sahne?.rotaGoster(K.rota,K.gunler)}
export function sec(i:number){if(!K.basladi||K.mesgul||K.modal||i<0)return;i=merkezKare(i);K.secili=i===K.secili||i===merkezKare(ben().yer)?null:i;if(K.secili!==null&&!acik(i)&&M.mod(ben())!=='balon'){uyar(arazi[i]==='d'?'Sıradağ geçit vermez. Yolun geçtiği yerden aşabilirsin.':'Nehir köprüsüz geçilmez.');K.secili=null}rotaTaze();
  if(K.secili!==null&&!K.rota&&KARE_SEHIR[i]===undefined)uyar('Oraya karadan yol yok. Bir limandan gemiye binmelisin.');
  if(K.secili!==null){const[x,z]=konum(ben().yer),[u,v]=konum(K.secili),S=K.sahne!;S.uc={x:(x+u)/2,z:(z+v)/2};S.mesafe=Math.min(38,Math.max(S.mesafe,Math.hypot(u-x,v-z)*(innerWidth<820?1.9:1.35)+4))}ses.kagit();yenile()}
export function gorunum(){K.duz=!K.duz;K.sahne!.duzHedef=K.duz?1:0;if(K.duz)K.sahne!.mesafe=Math.max(K.sahne!.mesafe,22);yenile()}
const bekleModal=()=>new Promise<void>(r=>{K.bekle=r});
export function modalKapat(){const m=K.modal;K.modal=null;const b=K.bekle;K.bekle=null;if(m?.tur==='posta')for(const x of K.d.mektuplar)if(x.kime===ben().id&&x.durum==='bekliyor'&&!M.teklifMi(x)&&siraBende())x.durum='okundu';yenile();b?.();if(m?.tur!=='son'&&K.d&&K.d.bitti!==null&&!K.mesgul)bitir()}
async function goster(m:Modal){K.modal=m;ses.can();yenile();await bekleModal()}
export function olaySecim(x:Secenek){const m=K.modal;if(m?.tur!=='olay'||m.sonuc)return;const r=M.secenekUygula(K.d,ben(),x);m.sonuc={...r,zarli:!!x.zar};r.ok?ses.iyi():ses.kotu();yenile()}
export function soruAc(){const i=M.soruCek(K.d,ben());if(i===null)return uyar('Bugünkü soruyu cevapladın. Yarın yenisi var.');K.modal={tur:'soru',i};ses.kagit();yenile()}
export function soruCevap(c:number){const m=K.modal;if(m?.tur!=='soru'||m.cevap!==undefined)return;m.cevap=c;M.soruCevap(K.d,ben(),m.i,c)?ses.iyi():ses.kotu();kaydet();yenile()}
export function hikayeSecim(i:number){const m=K.modal;if(m?.tur!=='hikaye'||m.sonuc)return;m.sonuc=M.hikayeIlerle(K.d,ben(),i).sonuc;ses.iyi();kaydet();yenile()}
export async function hikayeBak(){const p=ben();if(!M.hikayeVar(p))return;const n=p.hikaye;K.modal={tur:'hikaye',n};if(n===HIKAYE.length-1)ses.motor();else ses.can();yenile();await bekleModal()}
/* --- tur akışı --- */
/** Sıra bir oyuncuya geldiğinde: aynı bilgisayarda birden çok kişi varsa önce perde iner */
function turBasla(){sepetTemizle();K.secili=null;rotaTaze();const p=ben();if(!K.oda&&insanlar().length>1&&K.gosterilen!==p.id&&K.d.bitti===null){K.gosterilen=p.id;K.modal={tur:'devir'};ses.can();yenile();return}K.gosterilen=p.id;K.sahne!.odak(p.yer);yenile();if(K.d.bitti!==null)return bitir();if(siraBende())void akis()}
export function devirAl(){K.modal=null;K.sahne!.odak(ben().yer);yenile();void akis()}
async function turBitir(){const S=K.sahne!,p=ben(),d=K.d,sn=S.saat,sf=p.sefer?{...p.sefer}:null,g0=d.gun;if(K.oda)for(const c of K.oda.ayrilan){const i=K.oda.sira.indexOf(c);if(i>=0&&i!==K.oda.koltuk&&d.oyuncular[i])M.cekil(d,d.oyuncular[i])}const iz=M.siraBitir(d);
  if(sf){const T=sf.varis-sf.cikis;await S.sefer(sf.nereden,sf.nereye,(g0-sf.cikis)/T,(g0+1-sf.cikis)/T,p.renk);S.gemiKaldir()}
  if(iz){const uz=Math.max(0,...iz.map(z=>z.yol.length-1));const h=iz.map(async z=>{for(const k of z.yol.slice(1))await S.yuru(z.id,k,Math.min(150,900/Math.max(1,uz)),false)});if(!sf)await S.anim(1100,t=>{S.saat=sn+t*(24-sn+6.5)});await Promise.all(h);S.saat=sf?9:6.5}else S.saat=9;
  if(K.oda){K.oda.v++;try{await O.odaYaz(K.oda.kod,K.oda.kurucu,K.oda.sira,K.oda.v,d)}catch{K.oda.durum='koptu';uyar('Hamlen odaya yazılamadı. Bağlantını ve düzenleme iznini kontrol et.')}}
  kaydet();yenile()}
/** Sırası gelen oyuncunun bekleyen yolculuğunu sürdürür, karar gerekince durur */
async function akis(){if(K.mesgul)return;K.mesgul=true;const S=K.sahne!;yenile();
  while(K.d.bitti===null&&siraBende()){const d=K.d,p=ben();
    if(K.dur){K.dur=false;p.hedef=null}
    if(p.sefer){ses.can();const o=M.geceOlayi(d,p);if(o)await goster({tur:'olay',olay:o});if(d.bitti!==null)break;await turBitir();if(!devret(p))break;if(!p.sefer){ses.iyi();S.odak(p.yer);yenile();await hikayeBak();break}continue}
    if(p.hedef===null)break;const y=M.rotaBul(d,p,p.hedef);if(!y||y.length<2){p.hedef=null;break}const m=M.mod(p);
    if(adimBedeli(y[0],y[1],m,d.ruzgar)>p.kalan){const o=M.geceOlayi(d,p);if(o)await goster({tur:'olay',olay:o});if(d.bitti!==null)break;await turBitir();if(!devret(p))break;continue}
    for(const h of y.slice(1)){if(K.dur||!M.adim(d,p,h))break;ses.nal(p.birimler[0].tur);const bas=S.saat;void S.anim(400,t=>{S.saat=Math.min(19.5,bas+1.9*t)});await S.yuru(p.id,h,430,true);yenile();if(h!==p.hedef){const o=M.kareOlayi(d,p);if(o){await goster({tur:'olay',olay:o});yenile()}}if(d.bitti!==null)break}
    if(d.bitti!==null)break;
    if(p.yer===p.hedef){p.hedef=null;if(KARE_SEHIR[p.yer]){M.sehreVar(d,p);p.kalan=0;ses.iyi();S.odak(p.yer);yenile();await hikayeBak()}break}
    if(!K.dur){const yy=M.rotaBul(d,p,p.hedef);S.rotaGoster(yy,yy&&M.rotaPlan(d,p,yy))}}
  K.mesgul=false;K.dur=false;if(ben().yer===K.secili)K.secili=null;rotaTaze();kaydet();yenile();if(K.d.bitti!==null)bitir()}
/** Gün bitince sıra başkasına geçtiyse akışı durdurur. true: aynı oyuncu devam ediyor */
function devret(p:M.Oyuncu){if(K.d.bitti!==null)return false;if(siraBende()&&ben()===p)return true;K.mesgul=false;if(!K.oda)queueMicrotask(turBasla);return false}
export function yolaCik(){const p=ben();if(K.mesgul||!siraBende()||K.secili===null||!K.rota)return;p.hedef=K.secili;sepetTemizle();sesBaslat();void akis()}
export const sefer=(h:SehirId)=>{sepetTemizle();if(yap(()=>M.seferBin(K.d,ben(),h),'can','Bu hat şu an kapalı.'))void akis()};
export async function gunBitirme(on?:()=>void){if(K.mesgul||!siraBende())return;sepetTemizle();on?.();K.mesgul=true;yenile();const p=ben(),o=M.geceOlayi(K.d,p);if(o)await goster({tur:'olay',olay:o});if(K.d.bitti===null){await turBitir();K.mesgul=false;if(devret(p)){rotaTaze();yenile();if(p.hedef!==null||p.sefer)void akis()}}K.mesgul=false;yenile();if(K.d.bitti!==null)bitir()}
export async function handaKal(){const p=ben(),l=M.handaKal(K.d,p);if(!l){ses.kotu();return uyar('Han için paran yetmiyor.')}await goster({tur:'dedikodu',liste:l,han:true});await gunBitirme()}
export function ismarla(){const y=M.ismarla(K.d,ben());if(!y){ses.kotu();return uyar('Bugün ısmarladın ya da paran yetmiyor.')}K.modal={tur:'dedikodu',liste:[y],han:false};ses.kagit();kaydet();yenile()}
/* --- online oda --- */
let birak:(()=>void)[]=[];
async function odayaGir(kod:string){birak.forEach(f=>f());const o=await O.odaVar(kod);if(!o)throw Error('Bu kodla bir oda yok.');K.oda={kod,koltuk:-1,kurucu:o.kurucu,sira:[],v:-1,durum:'lobi',koltuklar:[],ayrilan:[]};const kop=()=>{if(K.oda){K.oda.durum='koptu';uyar('Oda bağlantısı koptu. Sayfayı yenileyip kodla geri dönebilirsin.')}};
  birak=[O.ayrilDinle(kod,c=>{if(K.oda)K.oda.ayrilan=c},()=>{}),O.koltukDinle(kod,k=>{if(K.oda){K.oda.koltuklar=k;yenile()}},kop),O.odaDinle(kod,function al(o){if(!K.oda||K.oda.kod!==kod||o.durum!=='oyun'||!o.veri||o.v<=K.oda.v)return;/* Kendi hamlemiz bitmeden geleni uygulamak akışı koparır, biraz bekle */if(K.mesgul){setTimeout(()=>al(o),60);return}let d:M.Durum;try{d=JSON.parse(o.veri)}catch{return}const ilk=K.oda.v<0;K.oda.v=o.v;K.oda.sira=o.sira??[];K.oda.durum='oyun';K.oda.koltuk=K.oda.sira.indexOf(O.cid);if(K.oda.koltuk<0||K.oda.ayrilan.includes(O.cid)){uyar('Bu oyunda koltuğun yok.');return}if(ilk)ac(d);else{K.d=d;if(siraBende())ses.can();turBasla()}},kop)];yenile()}
export async function odaKur(ad:string,sehir:SehirId){if(!await O.dbAl())throw Error('Bu sayfada online için claude.ai girişi gerekiyor. Girişsiz oynamak için farecix.github.io/nal-ve-ruzgar adresini aç.');const kod=O.yeniKod();await O.odaKur(kod,{ad:ad.trim()||'Kurucu',sehir,cid:O.cid,t:Date.now()});await odayaGir(kod)}
export async function odaKatil(kod:string,ad:string,sehir:SehirId){if(!await O.dbAl())throw Error('Bu sayfada online için claude.ai girişi gerekiyor. Girişsiz oynamak için farecix.github.io/nal-ve-ruzgar adresini aç.');kod=kod.trim().toUpperCase();if(!/^[A-Z0-9]{5}$/.test(kod))throw Error('Oda kodu 5 karakterdir.');const o=await O.odaVar(kod);if(!o)throw Error('Bu kodla bir oda yok.');if(o.durum==='lobi')await O.koltukAl(kod,{ad:ad.trim()||'Misafir',sehir,cid:O.cid,t:Date.now()});await odayaGir(kod)}
export async function odaBasla(yz:number,zorluk:Zorluk){const o=K.oda!;const k=o.koltuklar;const d=M.yeniOyun(k,Math.min(yz,4-k.length),undefined,zorluk);await O.odaYaz(o.kod,o.kurucu,k.map(x=>x.cid),1,d)}
export const odaCik=()=>{birak.forEach(f=>f());birak=[];K.oda=null;O.hatKapat();yenile()};
/** Oyun başlamadan ayrılan koltuğunu boşaltır, yoksa sıra hiç gelmeyen birini bekler. */
export async function lobidenCik(){const o=K.oda!,k=o.koltuklar.find(x=>x.cid===O.cid);if(k)try{await O.koltukAl(o.kod,{...k,t:Date.now(),yok:true})}catch{}odaCik()}
function etiketle(){if(!K.basladi)return;const p=ben(),bur=M.sehirde(p),S=K.sahne!;for(const id of SEHIR_IDLER){const e=S.etiket.get(id)!,b=p.bilgi[id],f=b?.fiyat[K.mal],o=f?f/MALLAR[K.mal].taban:1,g=b?K.d.gun-b.gun:0;
  e.className='etiket'+(id===bur?' burada':'')+(SEHIR_KARE[id]===K.secili?' secili':'')+(p.sozlesmeler.some(x=>x.nereye===id)?' is':'')+(M.savasta(K.d,id)?' savas':'')+(g>8?' eski':'')+(o<.85?' ucuz':o>1.2?' pahali':'');e.lastElementChild!.textContent=f?String(f):'?';e.setAttribute('aria-label',`${SEHIRLER[id].ad}, ${MALLAR[K.mal].ad} ${f} sikke, ${g} gün önce`)}}
Object.assign(window,{oyun:K,motor:M,yenile});
export {SORULAR,HIKAYE,M,O};
