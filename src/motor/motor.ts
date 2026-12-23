// Oyun kuralları. Görüntüden tamamen bağımsız: tarayıcı olmadan da çalışır ve test edilir.
import {AYAR,MALLAR,MAL_IDLER,ARACLAR,ARAC_IDLER,SEHIRLER,SEHIR_IDLER,ORTAMLAR,KITAPLAR,HUYLAR,KIYAFETLER,SEFERLER,type MalId,type AracId,type SehirId,type KiyafetId,type KitapId,type HuyId} from '../data/veri';
import {OLAYLAR,SORULAR,YOLDAS_ADLARI,HAYVAN_ADLARI,RAKIP_LAFLARI,type Beceri,type Etki,type Olay,type Secenek} from '../data/icerik';
import {HIKAYE} from '../data/hikaye';
import {SEHIR_KARE,KARE_SEHIR,OLAY_KARE,UZAKLIK,YAKIN,YOL_KARE,arazi,adimBedeli,rota,bedel,enYakinSehir,yolMu,type Mod} from './harita';
export interface Birim{id:number;tur:AracId;ad:string;yas:number;saglik:number;yorgun:number}
export interface Sozlesme{id:number;nereden:SehirId;nereye:SehirId;mal:MalId;adet:number;odul:number;puan:number;son:number;ozel?:boolean}
export interface Yoldas{ad:string;huylar:HuyId[];ucret:number;sadakat:number}
export interface Oyuncu{id:number;ad:string;renk:string;yz:boolean;kredi:number;puan:number;yer:number;kalan:number;birimler:Birim[];yuk:Partial<Record<MalId,{adet:number;ort:number;ucuz?:string}>>;erzak:number;
  beceri:Record<Beceri,number>;xp:Record<Beceri,number>;kitaplar:KitapId[];okunan:{id:KitapId;gun:number}|null;dolap:KiyafetId[];giysi:KiyafetId;bakim:number;itibar:Record<SehirId,number>;gezilen:SehirId[];
  sozlesmeler:Sozlesme[];bilgi:Partial<Record<SehirId,{gun:number;fiyat:Record<MalId,number>}>>;yoldas:Yoldas|null;sefer:{tur:'gemi'|'tren';nereden:SehirId;nereye:SehirId;cikis:number;varis:number}|null;
  hedef:number|null;pazarlik:{sehir:SehirId;gun:number;oran:number}|null;yolda:boolean;kaynak:Record<string,number>}
export interface SehirD{stok:Record<MalId,number>;dalga:Record<MalId,number>;hayvan:Partial<Record<AracId,number>>;isler:Sozlesme[];proje:number|null;adaylar:Yoldas[]}
export interface Piyasa{sehir:SehirId;mal:MalId;carpan:number;bas:number;bit:number}
export interface Haber{gun:number;metin:string;tur:'haber'|'soylenti'|'iyi'|'kotu'|'rakip'}
export interface Durum{surum:1;rng:number;gun:number;ruzgar:number;oyuncular:Oyuncu[];sehirler:Record<SehirId,SehirD>;piyasa:Piyasa[];merkezler:{kare:number;sahip:number;gun:number}[];haberler:Haber[];
  guvercin:{sehir:SehirId;varis:number;kayip:boolean}[];kareGun:Record<number,number>;sonOlaylar:string[];sorulan:number[];soruGun:string;hanGun:string;sayac:number;bitti:number|null;hikaye:number;motor:null|'duyur'|'sakla'}
export const sans=(d:Durum)=>{d.rng=(d.rng+0x6D2B79F5)|0;let t=Math.imul(d.rng^d.rng>>>15,1|d.rng);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sec=<T,>(d:Durum,a:readonly T[])=>a[Math.floor(sans(d)*a.length)];const sinir=(x:number,a:number,b:number)=>Math.max(a,Math.min(b,x));
const kayit=<K extends string,V>(k:readonly K[],f:(k:K)=>V)=>Object.fromEntries(k.map(x=>[x,f(x)])) as Record<K,V>;
export const haber=(d:Durum,metin:string,tur:Haber['tur']='haber')=>{d.haberler.unshift({gun:d.gun,metin,tur});d.haberler.length=Math.min(d.haberler.length,40)};
export const tarih=(gun:number)=>new Date(Date.UTC(2026,2,gun)).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const puanVer=(d:Durum,p:Oyuncu,n:number,k:string)=>{p.puan+=n;p.kaynak[k]=(p.kaynak[k]??0)+n;if(p.puan>=AYAR.hedefPuan&&d.bitti===null)d.bitti=p.id};

export function yeniBirim(d:Durum,tur:AracId):Birim{return{id:++d.sayac,tur,ad:sec(d,HAYVAN_ADLARI),yas:3+Math.floor(sans(d)*9),saglik:85+Math.floor(sans(d)*16),yorgun:0}}
export function yeniOyun(ad:string,bas:SehirId='ist',tohum=Date.now()|0):Durum{
  const d={surum:1,rng:tohum,gun:1,ruzgar:0,oyuncular:[],piyasa:[],merkezler:[],haberler:[],guvercin:[],kareGun:{},sonOlaylar:[],sorulan:[],soruGun:'',hanGun:'',sayac:0,bitti:null,hikaye:0,motor:null} as unknown as Durum;
  d.ruzgar=sans(d)*Math.PI*2;
  d.sehirler=kayit(SEHIR_IDLER,k=>({stok:kayit(MAL_IDLER,()=>AYAR.stokNormal-2+Math.floor(sans(d)*5)),dalga:kayit(MAL_IDLER,()=>.92+sans(d)*.16),hayvan:{...SEHIRLER[k].hayvan},isler:[],proje:null,adaylar:[]}));
  for(const k of SEHIR_IDLER)isleriYenile(d,k);
  const kur=(id:number,a:string,renk:string,yz:boolean,s:SehirId):Oyuncu=>({id,ad:a,renk,yz,kredi:AYAR.baslangicKredi,puan:0,yer:SEHIR_KARE[s],kalan:0,birimler:[yeniBirim(d,'araba')],yuk:{},erzak:10,beceri:{konusma:0,surus:0,bakim:0,piyasa:0},xp:{konusma:0,surus:0,bakim:0,piyasa:0},
    kitaplar:[],okunan:null,dolap:['gunluk'],giysi:'gunluk',bakim:90,itibar:kayit(SEHIR_IDLER,()=>0),gezilen:[s],sozlesmeler:[],bilgi:{},yoldas:null,sefer:null,hedef:null,pazarlik:null,yolda:false,kaynak:{}});
  const diger=(['sha','del','bgt','ist'] as SehirId[]).filter(x=>x!==bas);
  d.oyuncular=[kur(0,ad,'#e2572b',false,bas),kur(1,'Nermin Kaya','#2f7fb5',true,diger[0]),kur(2,'Bay Okan','#7b5aa6',true,diger[1])];
  for(const p of d.oyuncular)p.kalan=hiz(p);
  // Eski almanak: her şehrin yaklaşık fiyatı, 21 gün önceden
  for(const k of SEHIR_IDLER)d.oyuncular[0].bilgi[k]={gun:-20,fiyat:kayit(MAL_IDLER,m=>Math.round(MALLAR[m].taban*SEHIRLER[k].fiyat[MAL_IDLER.indexOf(m)]*(.85+sans(d)*.3)))};
  bilgiYaz(d,d.oyuncular[0],bas);adaylariYenile(d);haber(d,`${SEHIRLER[bas].ad} seni uğurluyor. Hedef ${AYAR.hedefPuan} itibar puanı.`);return d}

/* ---------- kervan ---------- */
export const huy=(p:Oyuncu,h:HuyId)=>!!p.yoldas?.huylar.includes(h);
export const mod=(p:Oyuncu):Mod=>p.birimler.every(b=>b.tur==='balon')?'balon':p.birimler.every(b=>b.tur==='deve')?'deve':'kara';
export const hiz=(p:Oyuncu)=>Math.max(1,Math.min(...p.birimler.map(b=>ARACLAR[b.tur].hareket-(b.yorgun>70?1:0))));
export const kapasite=(p:Oyuncu)=>p.birimler.reduce((t,b)=>t+ARACLAR[b.tur].yuk,0);
export const doluluk=(p:Oyuncu)=>MAL_IDLER.reduce((t,m)=>t+(p.yuk[m]?.adet??0),0)+p.sozlesmeler.reduce((t,s)=>t+s.adet,0);
export const bos=(p:Oyuncu)=>kapasite(p)-doluluk(p);
export const sehirde=(p:Oyuncu):SehirId|null=>p.sefer?null:KARE_SEHIR[p.yer]??null;
export const erzakTuketim=(p:Oyuncu)=>p.birimler.reduce((t,b)=>t+ARACLAR[b.tur].erzak,0)+(huy(p,'obur')?1:0);
export const beceriKazan=(d:Durum,p:Oyuncu,b:Beceri,n=1)=>{p.xp[b]+=n;const esik=3+p.beceri[b]*2;if(p.beceri[b]<5&&p.xp[b]>=esik){p.xp[b]-=esik;p.beceri[b]++;if(!p.yz)haber(d,`Becerin gelişti: ${({konusma:'Konuşma',surus:'Sürüş',bakim:'Hayvan bakımı',piyasa:'Piyasa bilgisi'})[b]} ${p.beceri[b]}`,'iyi')}};
export function itibarDegis(p:Oyuncu,s:SehirId,n:number){p.itibar[s]=sinir(p.itibar[s]+n,-100,100);for(const k of YAKIN[s])p.itibar[k]=sinir(p.itibar[k]+Math.trunc(n/2),-100,100)}

/* ---------- piyasa ---------- */
export function fiyat(d:Durum,s:SehirId,m:MalId){const c=d.sehirler[s];let x=MALLAR[m].taban*SEHIRLER[s].fiyat[MAL_IDLER.indexOf(m)]*c.dalga[m]*sinir(1+AYAR.kitlikEtkisi*(AYAR.stokNormal-c.stok[m]),.45,2);
  for(const e of d.piyasa)if(e.sehir===s&&e.mal===m&&d.gun>=e.bas&&d.gun<=e.bit)x*=e.carpan;return x}
export const indirim=(d:Durum,p:Oyuncu,s:SehirId)=>p.pazarlik&&p.pazarlik.sehir===s&&p.pazarlik.gun===d.gun?p.pazarlik.oran:0;
export const alisFiyat=(d:Durum,p:Oyuncu,s:SehirId,m:MalId)=>Math.max(1,Math.round(fiyat(d,s,m)*(1-indirim(d,p,s))));
export const satisFiyat=(d:Durum,_p:Oyuncu,s:SehirId,m:MalId)=>Math.max(1,Math.round(fiyat(d,s,m)*AYAR.satisOrani));
export const satmaz=(p:Oyuncu,s:SehirId,m:MalId)=>p.itibar[s]<=-50&&(m==='saat'||m==='ilac');
export function malAl(d:Durum,p:Oyuncu,m:MalId,n=1){const s=sehirde(p);let k=0;if(!s||satmaz(p,s,m))return 0;while(k<n){const f=alisFiyat(d,p,s,m);if(bos(p)<1||p.kredi<f||d.sehirler[s].stok[m]<1)break;p.kredi-=f;d.sehirler[s].stok[m]--;const y=p.yuk[m]??={adet:0,ort:0};y.ort=(y.ort*y.adet+f)/(y.adet+1);y.adet++;if(indirim(d,p,s)>0)y.ucuz=s+':'+d.gun;k++}return k}
/** Bugün burada indirimle alınan mal aynı gün geri satılamaz */
export const geriAlmaz=(d:Durum,p:Oyuncu,m:MalId)=>p.yuk[m]?.ucuz===sehirde(p)+':'+d.gun;
export function malSat(d:Durum,p:Oyuncu,m:MalId,n=1){const s=sehirde(p),y=p.yuk[m];let k=0,kar=0;if(!s||!y||geriAlmaz(d,p,m))return 0;while(k<n&&y.adet>0){const f=satisFiyat(d,p,s,m);p.kredi+=f;kar+=f-y.ort;y.adet--;d.sehirler[s].stok[m]++;k++}if(!y.adet)delete p.yuk[m];if(kar>40)beceriKazan(d,p,'piyasa',kar>200?2:1);return k}
export const hayvanFiyat=(d:Durum,s:SehirId,t:AracId)=>Math.round(ARACLAR[t].fiyat*(d.motor==='duyur'?.55:1)*(1+AYAR.hayvanEtkisi*((SEHIRLER[s].hayvan[t]??0)-(d.sehirler[s].hayvan[t]??0))));
export function hayvanAl(d:Durum,p:Oyuncu,t:AracId){const s=sehirde(p);if(!s||!(d.sehirler[s].hayvan[t]!>0)||p.birimler.length>=6)return false;const f=Math.round(hayvanFiyat(d,s,t)*(1-indirim(d,p,s)));if(p.kredi<f)return false;p.kredi-=f;d.sehirler[s].hayvan[t]!--;p.birimler.push(yeniBirim(d,t));p.kalan=Math.min(p.kalan,hiz(p));return true}
export const birimDeger=(b:Birim)=>Math.round(ARACLAR[b.tur].fiyat*AYAR.sat2el*(b.saglik/100)*(b.yas>10?.8:1));
export function hayvanSat(d:Durum,p:Oyuncu,id:number){const s=sehirde(p),b=p.birimler.find(x=>x.id===id);if(!s||!b||p.birimler.length<2||bos(p)<ARACLAR[b.tur].yuk)return false;p.kredi+=birimDeger(b);p.birimler=p.birimler.filter(x=>x!==b);const h=d.sehirler[s].hayvan;h[b.tur]=(h[b.tur]??0)+1;return true}
export function erzakAl(p:Oyuncu,n:number){const f=n*AYAR.erzakFiyat;if(!sehirde(p)||p.kredi<f)return false;p.kredi-=f;p.erzak+=n;return true}

/* ---------- pazarlık ---------- */
export type Oran=.05|.1|.2;
export function pazarlikSansi(p:Oyuncu,s:SehirId,o:Oran){const ort=ORTAMLAR[SEHIRLER[s].ortam],k:{ad:string;v:number}[]=[{ad:`%${o*100} istemek`,v:o===.05?60:o===.1?40:15}];const e=(ad:string,v:number)=>{if(v)k.push({ad,v})};
  e('Konuşma becerisi',p.beceri.konusma*3);if(p.kitaplar.includes('pazarlik'))e('Pazarlık Sanatı kitabı',10);
  if(ort.uygun.includes(p.giysi))e(`${KIYAFETLER[p.giysi].ad} buraya yakışıyor`,5);if(ort.ters.includes(p.giysi))e(`${KIYAFETLER[p.giysi].ad} burada sırıtıyor`,-5);if(p.bakim<40)e('Üstün başın toz içinde',-10);
  e(p.itibar[s]>0?'Şehir seni seviyor':'Şehirde adın çıkmış',Math.round(p.itibar[s]*.15));if(huy(p,'tatlidil'))e(`${p.yoldas!.ad} tatlı dilli`,5);if(huy(p,'aksi'))e(`${p.yoldas!.ad} aksi`,-5);
  return{kalem:k,toplam:sinir(k.reduce((t,x)=>t+x.v,0),5,90)}}
export function pazarlikYap(d:Durum,p:Oyuncu,o:Oran){const s=sehirde(p);if(!s||(p.pazarlik?.sehir===s&&p.pazarlik.gun===d.gun))return null;const ok=sans(d)*100<pazarlikSansi(p,s,o).toplam;p.pazarlik={sehir:s,gun:d.gun,oran:ok?o:0};beceriKazan(d,p,'konusma',ok?2:1);if(!ok&&o===.2)itibarDegis(p,s,-2);return ok}

/* ---------- sözleşmeler ---------- */
function isleriYenile(d:Durum,s:SehirId){const c=d.sehirler[s];c.isler=c.isler.filter(x=>x.son-d.gun>=Math.ceil(UZAKLIK[s][x.nereye]/5)+1);
  while(c.isler.length<3){const uz=SEHIR_IDLER.filter(k=>k!==s&&UZAKLIK[s][k]<34&&!c.isler.some(i=>i.nereye===k));const h=sans(d)<.6?sec(d,YAKIN[s].filter(k=>uz.includes(k)).concat(uz.slice(0,1))):sec(d,uz);const gun=UZAKLIK[s][h]/5,adet=1+Math.floor(sans(d)*4);const ozel=c.isler.length===2;
    c.isler.push({id:++d.sayac,nereden:s,nereye:h,mal:sec(d,MAL_IDLER),adet,odul:Math.round((45+adet*(12+gun*9)+gun*14)*(ozel?1.5:1)/5)*5,puan:Math.round(2+gun*.9+adet*.4)+(ozel?2:0),son:d.gun+Math.ceil(gun*1.5)+3,ozel})}}
export function isAl(d:Durum,p:Oyuncu,id:number){const s=sehirde(p);if(!s)return false;const c=d.sehirler[s],i=c.isler.find(x=>x.id===id);if(!i||bos(p)<i.adet||p.sozlesmeler.length>=5||(i.ozel&&p.itibar[s]<20))return false;c.isler=c.isler.filter(x=>x!==i);p.sozlesmeler.push(i);return true}
export function sehreVar(d:Durum,p:Oyuncu){const s=sehirde(p);if(!s)return;p.yolda=false;p.hedef=null;const u=Math.min(p.kredi,Math.round(AYAR.girisUcreti*(huy(p,'hesapci')?.5:1)));p.kredi-=u;
  if(!p.gezilen.includes(s)){p.gezilen.push(s);puanVer(d,p,AYAR.ziyaretPuan,'Yeni şehir');if(!p.yz)haber(d,`${SEHIRLER[s].ad} kapıları ilk kez sana açıldı. +${AYAR.ziyaretPuan} puan`,'iyi')}
  for(const i of [...p.sozlesmeler])if(i.nereye===s){p.sozlesmeler=p.sozlesmeler.filter(x=>x!==i);const gec=d.gun>i.son;p.kredi+=gec?Math.round(i.odul*.5):i.odul;if(!gec)puanVer(d,p,i.puan,'Sözleşme');itibarDegis(p,s,gec?-12:10);
    if(!p.yz)haber(d,gec?`${i.adet} ${MALLAR[i.mal].ad} geç vardı. Yarım ödeme aldın, ${SEHIRLER[s].ad} bunu unutmaz.`:`${i.adet} ${MALLAR[i.mal].ad} zamanında teslim. +${i.odul} kredi, +${i.puan} puan`,gec?'kotu':'iyi')}
  if(!p.yz)bilgiYaz(d,p,s)}
export const bilgiYaz=(d:Durum,p:Oyuncu,s:SehirId)=>{p.bilgi[s]={gun:d.gun,fiyat:kayit(MAL_IDLER,m=>Math.round(fiyat(d,s,m)))}};

/* ---------- hareket ---------- */
export const rotaBul=(d:Durum,p:Oyuncu,h:number)=>rota(p.yer,h,mod(p),d.ruzgar);
export const rotaGun=(d:Durum,p:Oyuncu,y:number[])=>{let k=p.kalan,g=1;const H=hiz(p),m=mod(p);for(let i=1;i<y.length;i++){const b=adimBedeli(y[i-1],y[i],m,d.ruzgar);if(b>k+1e-6){g++;k=Math.max(H,b)}k-=b}return g};
/** Bir kare ilerler. Dönüş: false = bugün daha gidemez */
export function adim(d:Durum,p:Oyuncu,h:number){const b=adimBedeli(p.yer,h,mod(p),d.ruzgar);if(b>p.kalan+1e-6||p.sefer)return false;p.kalan-=b;p.yer=h;p.yolda=true;
  const m=d.merkezler.find(x=>x.kare===h&&x.sahip!==p.id);if(m){const u=Math.min(p.kredi,AYAR.gecisUcreti);p.kredi-=u;d.oyuncular[m.sahip].kredi+=u;if(!p.yz||m.sahip===0)haber(d,p.yz?`${p.ad} merkezinden geçti: +${u} kredi`:`${d.oyuncular[m.sahip].ad} merkezine ${u} kredi geçiş ücreti ödedin.`,p.yz?'iyi':'kotu')}
  return true}
const YER={o:'bozkir',b:'bozkir',c:'col',a:'arazi',d:'arazi','.':'arazi'} as Record<string,string>;
function olaySec(d:Durum,yer:string[]):Olay{const u=OLAYLAR.filter(o=>o.yer.some(y=>yer.includes(y)||y==='hepsi')),y=u.filter(o=>!d.sonOlaylar.includes(o.id));const o=sec(d,y.length?y:u);d.sonOlaylar=[o.id,...d.sonOlaylar].slice(0,9);return o}
export function kareOlayi(d:Durum,p:Oyuncu):Olay|null{if(!OLAY_KARE.includes(p.yer)||d.gun-(d.kareGun[p.yer]??-99)<7)return null;d.kareGun[p.yer]=d.gun;return olaySec(d,['yol'])}
export const araziRiski=(p:Oyuncu)=>Math.max(4,AYAR.araziRiski-p.beceri.surus*3-(p.kitaplar.includes('yildiz')?8:0)-(huy(p,'izci')?8:0));
export function geceOlayi(d:Durum,p:Oyuncu):Olay|null{if(sehirde(p)||p.sefer||YOL_KARE.has(p.yer)||d.merkezler.some(m=>m.kare===p.yer))return null;return sans(d)*100<araziRiski(p)?olaySec(d,['arazi',YER[arazi[p.yer]]]):null}
export const zarSansi=(p:Oyuncu,s:Secenek)=>s.zar?Math.round(sinir(s.zar.taban+p.beceri[s.zar.beceri]*.08,.05,.95)*100):100;
export function secenekUygula(d:Durum,p:Oyuncu,s:Secenek){const ok=sans(d)*100<zarSansi(p,s);const r=ok||!s.kotu?s.iyi:s.kotu;if(s.zar)beceriKazan(d,p,s.zar.beceri,1);etki(d,p,r.etki);return{ok,sonuc:r}}
export function etki(d:Durum,p:Oyuncu,e:Etki){if(e.kredi)p.kredi=Math.max(0,p.kredi+e.kredi);if(e.puan)puanVer(d,p,e.puan,'Yol olayı');if(e.itibar)itibarDegis(p,enYakinSehir(p.yer),e.itibar);if(e.erzak)p.erzak=Math.max(0,p.erzak+e.erzak);if(e.bakim)p.bakim=sinir(p.bakim+e.bakim,0,100);
  for(const b of p.birimler){b.yorgun=sinir(b.yorgun+(e.yorgunluk??0),0,100);b.saglik=sinir(b.saglik+(e.saglik??0),1,100)}
  if(e.yukKaybi)for(const m of MAL_IDLER){const y=p.yuk[m];if(y){y.adet-=Math.ceil(y.adet*e.yukKaybi);if(y.adet<1)delete p.yuk[m]}}if(e.dur)p.kalan=0;if(e.xp)beceriKazan(d,p,e.xp,2)}

/* ---------- şehir işleri ---------- */
export const seferler=(s:SehirId)=>SEFERLER.filter(x=>x.a===s||x.b===s).map(x=>({...x,nereye:x.a===s?x.b:x.a}));
export const seferUcret=(p:Oyuncu,u:number)=>Math.round(u*(.7+.3*p.birimler.length));
export function seferBin(d:Durum,p:Oyuncu,h:SehirId,tur:string){const s=sehirde(p),x=s&&seferler(s).find(y=>y.nereye===h&&y.tur===tur);if(!s||!x)return false;const u=seferUcret(p,x.ucret);if(p.kredi<u)return false;p.kredi-=u;p.sefer={tur:x.tur,nereden:s,nereye:h,cikis:d.gun,varis:d.gun+x.gun};p.hedef=null;return true}
export const merkezUcreti=(d:Durum,p:Oyuncu)=>AYAR.merkezUcreti+AYAR.merkezArtis*d.merkezler.filter(m=>m.sahip===p.id).length;
export const merkezOlur=(d:Durum,p:Oyuncu)=>!p.sefer&&YOL_KARE.has(p.yer)&&!KARE_SEHIR[p.yer]&&!OLAY_KARE.includes(p.yer)&&!d.merkezler.some(m=>m.kare===p.yer);
export function merkezKur(d:Durum,p:Oyuncu){const u=merkezUcreti(d,p);if(!merkezOlur(d,p)||p.kredi<u)return false;p.kredi-=u;d.merkezler.push({kare:p.yer,sahip:p.id,gun:d.gun});return true}
export function projeYap(d:Durum,p:Oyuncu){const s=sehirde(p);if(!s||d.sehirler[s].proje!==null||p.kredi<AYAR.projeUcreti)return false;p.kredi-=AYAR.projeUcreti;d.sehirler[s].proje=p.id;puanVer(d,p,AYAR.projePuan,'Şehir projesi');itibarDegis(p,s,25);return true}
export function soruCek(d:Durum,p:Oyuncu){const a=sehirde(p)+':'+d.gun;if(d.soruGun===a)return null;d.soruGun=a;let k=SORULAR.map((_,i)=>i).filter(i=>!d.sorulan.includes(i));if(!k.length){d.sorulan=[];k=SORULAR.map((_,i)=>i)}const i=sec(d,k);d.sorulan.push(i);return i}
export function soruCevap(d:Durum,p:Oyuncu,i:number,c:number){const ok=SORULAR[i].dogru===c;if(ok){puanVer(d,p,AYAR.soruPuan,'Bilgi sorusu');const s=sehirde(p);if(s)itibarDegis(p,s,2)}return ok}
export function telgraf(d:Durum,p:Oyuncu,h:SehirId){const s=sehirde(p);if(!s||!SEHIRLER[s].telgraf||!SEHIRLER[h].telgraf||p.kredi<AYAR.telgraf)return false;p.kredi-=AYAR.telgraf;bilgiYaz(d,p,h);return true}
export function guvercin(d:Durum,p:Oyuncu,h:SehirId){if(!sehirde(p)||p.kredi<AYAR.guvercin||d.guvercin.some(g=>g.sehir===h))return false;p.kredi-=AYAR.guvercin;d.guvercin.push({sehir:h,varis:d.gun+1+Math.floor(sans(d)*2),kayip:sans(d)<.1});return true}
export function soylenti(d:Durum,p:Oyuncu){const s=sehirde(p),a=s+':'+d.gun;if(!s||d.hanGun===a||p.kredi<AYAR.soylenti)return false;d.hanGun=a;p.kredi-=AYAR.soylenti;const h=sec(d,SEHIR_IDLER.filter(k=>k!==s&&UZAKLIK[s][k]<26)),m=sec(d,MAL_IDLER),art=sans(d)<.65,dogru=sans(d)<.7;
  if(dogru)d.piyasa.push({sehir:h,mal:m,carpan:art?1.6:.55,bas:d.gun+1,bit:d.gun+10+Math.ceil(UZAKLIK[s][h]/5)});let ek='';if(p.kitaplar.includes('borsa')||p.beceri.piyasa>=3){const g=sans(d)<.85?dogru:!dogru;ek=g?' Sağlam kaynağa benziyor.':' Anlatan pek inandırıcı değildi.'}
  haber(d,(art?`Handa duydun: ${SEHIRLER[h].ad} tarafında ${MALLAR[m].ad.toLocaleLowerCase('tr')} bitmek üzereymiş.`:`Handa duydun: ${SEHIRLER[h].ad} ambarları ${MALLAR[m].ad.toLocaleLowerCase('tr')} doluymuş, fiyat düşecekmiş.`)+ek,'soylenti');beceriKazan(d,p,'piyasa');return true}
export function kiyafetAl(p:Oyuncu,k:KiyafetId){if(!p.dolap.includes(k)){if(!sehirde(p)||p.kredi<KIYAFETLER[k].fiyat)return false;p.kredi-=KIYAFETLER[k].fiyat;p.dolap.push(k)}p.giysi=k;return true}
export function kitapAl(p:Oyuncu,k:KitapId){if(p.okunan||p.kitaplar.includes(k)||!sehirde(p)||p.kredi<KITAPLAR[k].fiyat)return false;p.kredi-=KITAPLAR[k].fiyat;p.okunan={id:k,gun:3};return true}
export function yoldasAl(d:Durum,p:Oyuncu,i:number){const s=sehirde(p);if(!s)return false;const c=d.sehirler[s];if(!c.adaylar[i])return false;const [y]=c.adaylar.splice(i,1);if(p.yoldas)c.adaylar.push(p.yoldas);p.yoldas=y;return true}
function adaylariYenile(d:Durum){const iyi=(Object.keys(HUYLAR) as HuyId[]).filter(h=>HUYLAR[h].iyi),kotu=(Object.keys(HUYLAR) as HuyId[]).filter(h=>!HUYLAR[h].iyi);for(const k of SEHIR_IDLER)d.sehirler[k].adaylar=[0,1].map(i=>{const a=sec(d,iyi);const tam=i===0&&sans(d)<.4;const b=tam?sec(d,iyi.filter(x=>x!==a)):sec(d,kotu);return{ad:sec(d,YOLDAS_ADLARI),huylar:[a,b],ucret:tam?16:7+Math.floor(sans(d)*4),sadakat:60}})}
export function otel(d:Durum,p:Oyuncu){if(!sehirde(p)||p.kredi<AYAR.otel)return false;p.kredi-=AYAR.otel;p.bakim=100;for(const b of p.birimler){b.yorgun=Math.max(0,b.yorgun-25);b.saglik=Math.min(100,b.saglik+8)}return true}

/* ---------- gizli hikâye ---------- */
export function hikayeVar(d:Durum){const b=HIKAYE[d.hikaye];return b&&sehirde(d.oyuncular[0])===b.sehir?b:null}
export function hikayeIlerle(d:Durum,secim=0){const p=d.oyuncular[0],b=HIKAYE[d.hikaye];d.hikaye++;const s=b.secenekler[secim];if(s.puan)puanVer(d,p,s.puan,'Kara su');if(s.kredi)p.kredi=Math.max(0,p.kredi+s.kredi);if(s.motor){d.motor=s.motor;haber(d,s.haber!,'rakip')}else if(b.iz)haber(d,b.iz,'soylenti');return s}

/* ---------- gün sonu ---------- */
function geceIsle(d:Durum,p:Oyuncu){const s=sehirde(p),yol=p.yolda;
  if(p.sefer){for(const b of p.birimler)b.yorgun=Math.max(0,b.yorgun-15)}
  else if(s&&!yol){for(const b of p.birimler){b.yorgun=Math.max(0,b.yorgun-35);b.saglik=Math.min(100,b.saglik+6)}}
  else{const t=erzakTuketim(p),ac=p.erzak<t;p.erzak=Math.max(0,p.erzak-t);const k=(1-p.beceri.bakim*.06)*(p.kitaplar.includes('nalbant')?.8:1)*(huy(p,'seyis')?.75:1)*(d.motor==='sakla'&&p.id===0?.6:1),merkez=d.merkezler.some(m=>m.kare===p.yer&&m.sahip===p.id);
    for(const b of p.birimler){b.yorgun=sinir(b.yorgun+(yol?14*k:-18)+(ac?15:0)-(s?12:0)-(merkez?30:0),0,100);if(ac)b.saglik-=14;if(b.yorgun>90)b.saglik-=6}
    if(ac&&!p.yz)haber(d,'Erzak bitti. Hayvanlar aç yürüyor.','kotu');if(yol){p.bakim=Math.max(0,p.bakim-(huy(p,'pasakli')?18:9));if(d.gun%3===0){beceriKazan(d,p,'surus');beceriKazan(d,p,'bakim')}}}
  for(const b of p.birimler.filter(b=>b.saglik<=0)){if(!p.yz)haber(d,`${b.ad} yola devam edemedi. Onu iyi bir çiftliğe bıraktın.`,'kotu');p.birimler=p.birimler.filter(x=>x!==b)}
  if(!p.birimler.length){const b=yeniBirim(d,'araba');b.saglik=55;b.yorgun=40;b.yas=13;p.birimler=[b];p.kredi=Math.max(0,p.kredi-150);if(!p.yz)haber(d,`Yaşlı bir arabacı ${b.ad} adlı atını sana devretti. 150 kredi gitti.`,'kotu')}
  while(doluluk(p)>kapasite(p)){const m=MAL_IDLER.find(m=>p.yuk[m]);if(m){if(--p.yuk[m]!.adet<1)delete p.yuk[m]}else{const i=p.sozlesmeler.pop()!;itibarDegis(p,i.nereye,-12);if(!p.yz)haber(d,`${SEHIRLER[i.nereye].ad} yükünü taşıyacak yer kalmadı, iş iptal oldu.`,'kotu')}}
  if(p.yoldas){const u=p.yoldas.ucret+(huy(p,'pahali')?4:0);if(p.kredi>=u){p.kredi-=u;p.yoldas.sadakat=Math.min(100,p.yoldas.sadakat+1)}else if((p.yoldas.sadakat-=20)<=0){haber(d,`${p.yoldas.ad} parasını alamayınca ayrıldı.`,'kotu');p.yoldas=null}}
  if(p.okunan&&--p.okunan.gun<=0){const k=KITAPLAR[p.okunan.id];p.kitaplar.push(p.okunan.id);p.beceri[k.beceri]=Math.min(5,p.beceri[k.beceri]+1);haber(d,`“${k.ad}” bitti. ${k.not}.`,'iyi');p.okunan=null}}
export interface Iz{id:number;yol:number[]}
export function gunBitir(d:Durum):Iz[]{const iz:Iz[]=[];
  for(const p of d.oyuncular)if(p.yz&&d.bitti===null)iz.push({id:p.id,yol:yzOyna(d,p)});
  for(const p of d.oyuncular)geceIsle(d,p);d.gun++;d.ruzgar+=(sans(d)-.5)*1.6;
  for(const p of d.oyuncular){if(p.sefer&&d.gun>=p.sefer.varis){p.yer=SEHIR_KARE[p.sefer.nereye];p.sefer=null;sehreVar(d,p)}p.yolda=false;p.kalan=hiz(p);for(const m of d.merkezler)if(m.sahip===p.id&&(d.gun-m.gun)%AYAR.merkezGun===0)puanVer(d,p,1,'Kervan merkezi')}
  for(const k of SEHIR_IDLER){const c=d.sehirler[k];for(const m of MAL_IDLER){const f=AYAR.stokNormal-c.stok[m];if(Math.abs(f)>0&&sans(d)<.55)c.stok[m]+=Math.sign(f);c.dalga[m]=sinir(c.dalga[m]+(sans(d)-.5)*.05,.85,1.18)}
    if(d.gun%3===0)for(const t of ARAC_IDLER){const n=SEHIRLER[k].hayvan[t];if(n!==undefined){const v=c.hayvan[t]!;c.hayvan[t]=v<n?v+1:v>n?v-1:v}else if(c.hayvan[t])c.hayvan[t]!--}
    if(d.gun%4===0)c.isler.shift();isleriYenile(d,k)}
  if(d.gun%6===0)adaylariYenile(d);d.piyasa=d.piyasa.filter(e=>e.bit>=d.gun);
  if(d.gun===3)haber(d,'Bakü: Bir kandilci, yerden çıkan kara suyun yandığını söylüyor. Kimse inanmadı.','rakip');
  if(d.gun%5===0)dunyaHaberi(d);
  const ben=d.oyuncular[0];for(const g of d.guvercin.filter(g=>g.varis<=d.gun)){if(g.kayip)haber(d,`${SEHIRLER[g.sehir].ad} güvercini dönmedi.`,'kotu');else{bilgiYaz(d,ben,g.sehir);haber(d,`Güvercin ${SEHIRLER[g.sehir].ad} fiyatlarını getirdi.`,'iyi')}}d.guvercin=d.guvercin.filter(g=>g.varis>d.gun);
  const s=sehirde(ben);if(s)bilgiYaz(d,ben,s);return iz}
function dunyaHaberi(d:Durum){const r=sans(d),s=sec(d,SEHIR_IDLER);if(r<.35){const t=sec(d,Object.keys(SEHIRLER[s].hayvan) as AracId[]);const c=d.sehirler[s].hayvan;c[t]=Math.max(0,c[t]!-4);haber(d,`${SEHIRLER[s].ad} pazarında ${ARACLAR[t].ad.toLocaleLowerCase('tr')} azaldı, fiyatlar yükseliyor.`)}
  else if(r<.85){const m=sec(d,MAL_IDLER),art=sans(d)<.6;d.piyasa.push({sehir:s,mal:m,carpan:art?1.5:.6,bas:d.gun,bit:d.gun+9});haber(d,`${SEHIRLER[s].ad}: ${MALLAR[m].ad.toLocaleLowerCase('tr')} ${art?'kıtlığı var':'bolluğu var'}.`)}
  else haber(d,`${d.oyuncular[1+Math.floor(sans(d)*2)].ad} telgraf çekti: “${sec(d,RAKIP_LAFLARI)}”`,'rakip')}

/* ---------- rakipler ---------- */
function yzOyna(d:Durum,p:Oyuncu):number[]{const iz=[p.yer];const s=sehirde(p);
  if(s&&!p.hedef){for(const m of MAL_IDLER){const y=p.yuk[m];if(y)malSat(d,p,m,y.adet)}
    if(p.kredi>AYAR.projeUcreti+450&&d.sehirler[s].proje===null)projeYap(d,p);
    if(p.birimler.length<4&&p.kredi>900)for(const t of ['araba','deve','okuz'] as AracId[])if(p.kredi>hayvanFiyat(d,s,t)+350&&hayvanAl(d,p,t))break;
    if(p.erzak<10)erzakAl(p,Math.min(16,Math.floor(p.kredi/6)));
    let en:{h:SehirId;v:number;m:MalId|null}|null=null;for(const h of SEHIR_IDLER){if(h===s)continue;const g=UZAKLIK[s][h]/hiz(p)+.6;if(g>9)continue;let yer=bos(p),v=p.gezilen.includes(h)?0:AYAR.ziyaretPuan*30;
      for(const i of p.sozlesmeler)if(i.nereye===h)v+=i.odul+i.puan*30+120;for(const i of d.sehirler[s].isler)if(i.nereye===h&&!i.ozel&&yer>=i.adet&&d.gun+g<i.son){v+=i.odul+i.puan*30;yer-=i.adet}
      let bm:MalId|null=null,bk=0;MAL_IDLER.forEach((m,j)=>{const k=MALLAR[m].taban*SEHIRLER[h].fiyat[j]*AYAR.satisOrani-alisFiyat(d,p,s,m)*1.06;if(k>bk){bk=k;bm=m}});v+=bk*Math.min(yer,6,p.kredi/100);v=v/g*(.8+sans(d)*.4);if(!en||v>en.v)en={h,v,m:bm}}
    if(en){for(const i of [...d.sehirler[s].isler])if(i.nereye===en.h&&!i.ozel)isAl(d,p,i.id);if(en.m)malAl(d,p,en.m,Math.min(6,Math.floor(Math.max(0,p.kredi-60)/Math.max(1,alisFiyat(d,p,s,en.m)))));p.hedef=SEHIR_KARE[en.h]}}
  if(p.hedef!==null){const y=rotaBul(d,p,p.hedef);if(!y){p.hedef=null;return iz}for(const h of y.slice(1)){if(!adim(d,p,h))break;iz.push(h)}if(p.yer===p.hedef)sehreVar(d,p);else if(p.kredi>merkezUcreti(d,p)+200&&d.merkezler.filter(m=>m.sahip===p.id).length<3&&merkezOlur(d,p)){merkezKur(d,p);haber(d,`${p.ad} yol üstüne bir kervan merkezi kurdu.`,'rakip')}
    if(sans(d)<.1)p.kredi=Math.max(0,p.kredi-45)}
  return iz}
/** Denge testi: insan oyuncuyu da rakip gibi oynatır */
export function otomatik(d:Durum){d.oyuncular[0].yz=true;let n=0;while(d.bitti===null&&n++<400)gunBitir(d);return n}
export {rota,bedel,yolMu};
