// Oyun kuralları. Görüntüden tamamen bağımsız: tarayıcı olmadan da çalışır ve test edilir.
// Dünya ortaktır: bütün oyuncular aynı pazarı, aynı stokları ve aynı olayları paylaşır.
import {AYAR,MALLAR,MAL_IDLER,ARACLAR,ARAC_IDLER,SEHIRLER,SEHIR_IDLER,ORTAMLAR,KITAPLAR,HUYLAR,KIYAFETLER,HATLAR,DEVLETLER,ZEMIN,NADIRLER,IKLIMLER,YZ_ADLAR,type Zorluk,BECERI_AD,type MalId,type AracId,type SehirId,type KiyafetId,type KitapId,type HuyId,type DevletId,NAMLAR} from '../data/veri';
import {OLAYLAR as O1,SORULAR,YOLDAS_ADLARI,HAYVAN_ADLARI,RAKIP_LAFLARI,type Beceri,type Etki,type Olay,type Secenek,type Sonuc} from '../data/icerik';import {EK_OLAYLAR} from '../data/ekolay';
import {HIKAYE} from '../data/hikaye';
import {SEHIR_KARE,KARE_SEHIR,OLAY_KARE,GUN,DURAK,YAKIN,YOL_KARE,LIMAN,arazi,adimBedeli,rota,denizGun,denizYolu,enYakinSehir,devletKare,kardes,IC_YOL,type Mod} from './harita';
const OLAYLAR=[...O1,...EK_OLAYLAR];const HAYDUT=O1[0].id;
export interface Birim{id:number;tur:AracId;ad:string;yas:number;saglik:number;yorgun:number}
export interface Sozlesme{id:number;nereden:SehirId;nereye:SehirId;mal:MalId;adet:number;odul:number;puan:number;son:number;ozel?:boolean}
export interface Yoldas{ad:string;huylar:HuyId[];ucret:number;sadakat:number}
export interface Konu{sehir:SehirId;mal:MalId;yon:1|-1}
/** gercek alanı oyuncuya asla gösterilmez */
export interface Soylenti{id:number;gun:number;sehir:SehirId;kisi:string;metin:string;konu:Konu;gercek:'dogru'|'yanlis'|'kasitli'}
export interface Nadir{id:number;ad:string;hikaye:string;gercek:number;istenen:number;odenen?:number;gorus:{gun:number;sehir:SehirId;metin:string}[]}
export interface Paket{para?:number;mal?:MalId;adet?:number;nadir?:Nadir}
export interface Mektup{id:number;kimden:number;kime:number;gun:number;varis:number;metin:string;ver:Paket;iste:{para?:number;mal?:MalId;adet?:number};bilgi?:Konu;/** Gizli ittifak teklifinin hedefi */ittifak?:number;durum:'yolda'|'bekliyor'|'kabul'|'ret'|'okundu'}
/** Ödenemeyen haraç, ceza ya da ücret. İlgilisi seni bir dahaki görüşünde tahsil eder. */
export interface Borc{tur:'cete'|'deniz'|'kapi'|'merkez'|'arabaci';yer:string;miktar:number;gun:number}
export interface BitenIs{yer:SehirId;mal:MalId;adet:number;para:number;puan:number;itibar:number;gec:boolean}
export interface Haber{gun:number;metin:string;tur:'haber'|'soylenti'|'iyi'|'kotu'|'rakip'}
export interface Oyuncu{id:number;ad:string;renk:string;yz:boolean;para:number;puan:number;yer:number;kalan:number;birimler:Birim[];yuk:Partial<Record<MalId,{adet:number;ort:number;ucuz?:string}>>;erzak:number;
  beceri:Record<Beceri,number>;xp:Record<Beceri,number>;bilgelik:number;kitaplar:KitapId[];okunan:{id:KitapId;gun:number}|null;dolap:KiyafetId[];giysi:KiyafetId;bakim:number;itibar:Record<SehirId,number>;han:Record<SehirId,number>;gezilen:SehirId[];enZengin:number;teslim:number;
  sozlesmeler:Sozlesme[];bilgi:Partial<Record<SehirId,{gun:number;fiyat:Record<MalId,number>}>>;yoldas:Yoldas|null;sefer:{nereden:SehirId;nereye:SehirId;cikis:number;varis:number}|null;gemi:string|null;nadir:Nadir[];soylentiler:Soylenti[];haberler:Haber[];
  hedef:number|null;hedefSehir:SehirId|null;pazarlik:{sehir:SehirId;gun:number;oran:number}|null;yolda:boolean;kaynak:Record<string,number>;izin:number[];soruGun:string;hanGun:string;sabotajGun:number;sorulan:number[];hikaye:number;motor:null|'duyur'|'sakla';tuzak:{sehir:SehirId;bit:number;ipucu:string}|null;tutum:Record<number,number>;kurnaz:boolean;/** Karanlık nam, 0-100 */korsanNam:number;ikramGun:number;/** Kapıda vurulan son ülke damgası */damga:DevletId|null;baskin:{bit:number;kim:number|null;oran:number;ipucu:string}|null;tutuklu:string|null;borclar:Borc[];/** Penceresi henüz gösterilmemiş teslimatlar */bitenIs:BitenIs[];/** Son yol olayının günü */olayGun:number}
export interface SehirD{stok:Record<MalId,number>;dalga:Record<MalId,number>;yapi:Record<MalId,number>;hayvan:Partial<Record<AracId,number>>;isler:Sozlesme[];proje:number|null;adaylar:Yoldas[];agizlar:{ad:string;guven:number}[];defter:{gun:number;kim:number;mal:MalId;adet:number}[];nadir:Nadir|null}
export interface Piyasa{sehir:SehirId;mal:MalId;carpan:number;bas:number;bit:number}
export interface Gundem{id:number;tur:'gerginlik'|'savas'|'baris'|'kuraklik'|'salgin'|'bolluk'|'korsan'|'fuar'|'gocuk'|'tipi'|'muson';baslik:string;metin:string;bas:number;bit:number;devlet:DevletId[];sehir?:SehirId}
export interface Durum{surum:5;kurulum:{insan:Kurulum[];yz:number};zorluk:Zorluk;ittifaklar:{a:number;b:number;hedef:number;bit:number}[];rng:number;gun:number;ruzgar:number;sira:number;oyuncular:Oyuncu[];sehirler:Record<SehirId,SehirD>;piyasa:Piyasa[];gundem:Gundem[];gecmis:{gun:number;metin:string}[];mektuplar:Mektup[];ekilen:{sehir:SehirId;konu:Konu;kim:number;bit:number}[];merkezler:{kare:number;sahip:number;gun:number}[];
  guvercin:{kim:number;sehir:SehirId;varis:number;kayip:boolean}[];kareGun:Record<number,number>;sonOlaylar:string[];sayac:number;bitti:number|null}
export const sans=(d:Durum)=>{d.rng=(d.rng+0x6D2B79F5)|0;let t=Math.imul(d.rng^d.rng>>>15,1|d.rng);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const sec=<T,>(d:Durum,a:readonly T[])=>a[Math.floor(sans(d)*a.length)];const sinir=(x:number,a:number,b:number)=>Math.max(a,Math.min(b,x));const kucuk=(s:string)=>s.toLocaleLowerCase('tr');
const kayit=<K extends string,V>(k:readonly K[],f:(k:K)=>V)=>Object.fromEntries(k.map(x=>[x,f(x)])) as Record<K,V>;
export const haber=(p:Oyuncu,gun:number,metin:string,tur:Haber['tur']='haber')=>{if(p.yz)return;p.haberler.unshift({gun,metin,tur});p.haberler.length=Math.min(p.haberler.length,30)};
export const ilan=(d:Durum,metin:string)=>{d.gecmis.unshift({gun:d.gun,metin});d.gecmis.length=Math.min(d.gecmis.length,24)};
export const tarih=(gun:number)=>new Date(Date.UTC(2026,2,gun)).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
export const puanVer=(d:Durum,p:Oyuncu,n:number,k:string)=>{p.puan+=n;p.kaynak[k]=(p.kaynak[k]??0)+n;if(p.puan>=AYAR.hedefPuan&&d.bitti===null)d.bitti=p.id};
export const siradaki=(d:Durum)=>d.oyuncular[d.sira];

export function yeniBirim(d:Durum,tur:AracId):Birim{return{id:++d.sayac,tur,ad:sec(d,HAYVAN_ADLARI),yas:3+Math.floor(sans(d)*9),saglik:85+Math.floor(sans(d)*16),yorgun:0}}
export interface Kurulum{ad:string;sehir:SehirId}
const RENK=['#e2572b','#2f7fb5','#7b5aa6','#3b8f5a'];
const AGIZ=['Tek dişli Rıfat','Balıkçı Sevda','Sarhoş Kaptan','Terzi Muhlis','Çaycı Zehra','Eski asker Bora','Falcı Mürvet','Hamal Dursun','Kâtip Emin','Şarkıcı Lale','Nalbant Cevat','Dul Hatice','Kumarbaz Ferit','Postacı İrfan','Aşçı Güllü','Genç Tahsin'];
export function yeniOyun(insan:Kurulum[],yz=2,tohum=Date.now()|0,zorluk:Zorluk=1):Durum{
  const d={surum:5,kurulum:{insan:insan.map(i=>({ad:i.ad,sehir:i.sehir})),yz},zorluk,ittifaklar:[],rng:tohum,gun:1,ruzgar:0,sira:0,oyuncular:[],piyasa:[],gundem:[],gecmis:[],mektuplar:[],ekilen:[],merkezler:[],guvercin:[],kareGun:{},sonOlaylar:[],sayac:0,bitti:null} as unknown as Durum;
  d.ruzgar=sans(d)*Math.PI*2;
  d.sehirler=kayit(SEHIR_IDLER,k=>({stok:kayit(MAL_IDLER,()=>AYAR.stokNormal-2+Math.floor(sans(d)*5)),dalga:kayit(MAL_IDLER,()=>.94+sans(d)*.12),yapi:kayit(MAL_IDLER,m=>sinir((IKLIMLER[SEHIRLER[k].iklim].mal[m]??1)*(SEHIRLER[k].ucuz.includes(m)?.76:SEHIRLER[k].pahali.includes(m)?1.26:1)*(.92+sans(d)*.16),.45,1.75)),hayvan:{...SEHIRLER[k].hayvan},isler:[],proje:null,adaylar:[],agizlar:[0,1,2].map(()=>({ad:sec(d,AGIZ),guven:.3+sans(d)*.62})),defter:[],nadir:null}));
  // Ticaret anlaşması: aynı ülkenin şehirlerinde bolluk ve kıtlık birbirine benzer
  for(const v of Object.keys(DEVLETLER) as DevletId[]){const l=SEHIR_IDLER.filter(k=>SEHIRLER[k].devlet===v);for(const m of MAL_IDLER){const o=l.reduce((t,k)=>t+d.sehirler[k].yapi[m],0)/l.length;for(const k of l)d.sehirler[k].yapi[m]=o*.6+d.sehirler[k].yapi[m]*.4}}
  for(const k of SEHIR_IDLER)isleriYenile(d,k);
  const kur=(id:number,a:string,yz:boolean,s:SehirId):Oyuncu=>({id,ad:a,renk:RENK[id],yz,para:AYAR.baslangicPara,puan:0,yer:SEHIR_KARE[s],kalan:0,birimler:[yeniBirim(d,'araba')],yuk:{},erzak:8,beceri:{konusma:0,surus:0,bakim:0,piyasa:0},xp:{konusma:0,surus:0,bakim:0,piyasa:0},bilgelik:0,
    kitaplar:[],okunan:null,dolap:['gunluk'],giysi:'gunluk',bakim:90,itibar:kayit(SEHIR_IDLER,()=>0),han:kayit(SEHIR_IDLER,k=>k===s?25:0),gezilen:[s],enZengin:AYAR.baslangicPara,teslim:0,sozlesmeler:[],bilgi:{},yoldas:null,sefer:null,gemi:null,nadir:[],soylentiler:[],haberler:[],hedef:null,hedefSehir:null,pazarlik:null,yolda:false,kaynak:{},izin:[],soruGun:'',hanGun:'',sabotajGun:-9,sorulan:[],hikaye:0,motor:null,tuzak:null,tutum:{},kurnaz:sans(d)<.5,korsanNam:0,ikramGun:-9,damga:null,baskin:null,tutuklu:null,borclar:[],bitenIs:[],olayGun:-9});
  insan.forEach((h,i)=>d.oyuncular.push(kur(i,h.ad,false,h.sehir)));const bosS=(['saf','sel','nal','mer','kar'] as SehirId[]).filter(s=>!insan.some(h=>h.sehir===s));
  const adlar=[...YZ_ADLAR];for(let i=0;i<yz&&d.oyuncular.length<4;i++){const[ad]=adlar.splice(Math.floor(sans(d)*adlar.length),1);const p=kur(d.oyuncular.length,ad,true,bosS[i]);if(zorluk===2)p.para+=150;d.oyuncular.push(p)}
  for(const p of d.oyuncular){for(const q of d.oyuncular)if(q!==p)p.tutum[q.id]=Math.floor(sans(d)*40)-15;p.kalan=gunlukHamle(d,p).toplam;
    if(!p.yz){for(const k of SEHIR_IDLER)p.bilgi[k]={gun:-20,fiyat:kayit(MAL_IDLER,m=>Math.max(1,Math.round(MALLAR[m].taban*d.sehirler[k].yapi[m]*(.8+sans(d)*.4))))};bilgiYaz(d,p,enYakinSehir(p.yer));haber(p,1,`Cebinde ${p.para} sikke, elinde yaşlı bir araba var. Hedef ${AYAR.hedefPuan} puan.`)}}
  adaylariYenile(d);for(const k of SEHIR_IDLER)if(sans(d)<.35)nadirKoy(d,k);return d}

/** 0.4 kayıtlarını yeni alanlarla tamamlar. Tanımadığı sürüme dokunmaz. */
export function yukselt(d:Durum){if((d.surum as number)===4){d.surum=5;for(const p of d.oyuncular){p.borclar??=[];p.bitenIs??=[];p.olayGun??=-9}}return d.surum===5}

/* ---------- borç ---------- */
export const borcYaz=(d:Durum,p:Oyuncu,tur:Borc['tur'],yer:string,miktar:number)=>{if(miktar<1)return;const b=p.borclar.find(x=>x.tur===tur&&x.yer===yer);if(b){b.miktar+=miktar;b.gun=d.gun}else p.borclar.push({tur,yer,miktar,gun:d.gun})};
/** Borcun parası yettiği kadarını alır */
function borcAl(d:Durum,p:Oyuncu,tur:Borc['tur'],yer:string){const b=p.borclar.find(x=>x.tur===tur&&x.yer===yer&&x.gun<d.gun);if(!b)return 0;const n=Math.min(p.para,b.miktar);p.para-=n;b.miktar-=n;if(b.miktar<1)p.borclar=p.borclar.filter(x=>x!==b);return n}
export const kapiYeri=(s:SehirId)=>SEHIRLER[s].devlet??s;
export const borcAd=(d:Durum,b:Borc)=>b.tur==='cete'?`${SEHIRLER[b.yer as SehirId].ad} çevresindeki yol kesenler`:b.tur==='deniz'?'Bayraksız tekneler':b.tur==='kapi'?`${DEVLETLER[b.yer as DevletId]?.ad??SEHIRLER[b.yer as SehirId].ad} kapıları`:b.tur==='merkez'?`${d.oyuncular[+b.yer].ad}, geçiş ücreti`:'Yaşlı arabacı';
/** Zorla tahsilat: önce para, sonra değerinin altında sayılan mal, kalanı deftere */
function tahsil(d:Durum,p:Oyuncu,miktar:number,tur:'cete'|'deniz'|'kapi'){const odenen=Math.min(p.para,miktar);p.para-=odenen;let kalan=miktar-odenen;const alinan:Partial<Record<MalId,number>>={};const deger=(m:MalId)=>MALLAR[m].taban*.6;
  while(kalan>4){const l=MAL_IDLER.filter(m=>p.yuk[m]).sort((a,b)=>deger(a)-deger(b));if(!l.length)break;const m=l.find(m=>deger(m)>=kalan)??l[l.length-1];if(--p.yuk[m]!.adet<1)delete p.yuk[m];alinan[m]=(alinan[m]??0)+1;kalan-=deger(m)}
  kalan=kalan>4?Math.round(kalan):0;const s=enYakinSehir(p.yer);if(kalan)borcYaz(d,p,tur,tur==='cete'?s:tur==='deniz'?'deniz':devletKare(p.yer)??s,kalan);
  const mal=Object.entries(alinan).map(([m,n])=>`${n} ${kucuk(MALLAR[m as MalId].ad)}`).join(', ');const metin=odenen>=miktar?'':` ${odenen?`Cebindeki ${odenen} sikke yetmedi.`:'Cebinde tek sikke yoktu.'}${mal?` Mala el koydular: ${mal}.`:''}${kalan?` ${kalan} sikkelik hesabın kaldı. Seni buralarda yine görürlerse unutmamış olacaklar.`:''}`;
  if(metin)haber(p,d.gun,metin.trim(),'kotu');return{odenen,metin}}

/* ---------- kervan ---------- */
export const huy=(p:Oyuncu,h:HuyId)=>!!p.yoldas?.huylar.includes(h);
export const mod=(p:Oyuncu):Mod=>p.birimler.every(b=>b.tur==='balon')?'balon':p.birimler.some(b=>b.tur!==p.birimler[0].tur)||p.birimler[0].tur==='araba'?'kara':p.birimler[0].tur as Mod;
export const hiz=(p:Oyuncu)=>Math.min(...p.birimler.map(b=>ARACLAR[b.tur].hareket));
/** Günün hamle sayısı: kervanın hızı ve geceyi nerede geçirdiğin belirler */
export function gunlukHamle(d:Durum,p:Oyuncu,yer=p.yer){const k:{ad:string;v:number}[]=[{ad:'Kervanın hızı',v:hiz(p)}],m=mod(p);
  if(!KARE_SEHIR[yer]&&m!=='balon'){if(d.merkezler.some(x=>x.kare===yer&&x.sahip===p.id))k.push({ad:'Kendi merkezinde dinlendin',v:1});else if(!YOL_KARE.has(yer)){const z=ZEMIN[arazi[yer]];if(z&&!(z.uygun&&p.birimler.every(b=>b.tur===z.uygun)))k.push({ad:arazi[yer]==='k'?'Kar soğuğunda geceledin':`${z.ad}${arazi[yer]==='a'?'nda':arazi[yer]==='c'?'de':arazi[yer]==='n'?'nda':arazi[yer]==='t'?'ta':'da'} geceledin`,v:z.hamle-(arazi[yer]==='k'&&gundemde(d,'tipi').length?1:0)})}}
  if(p.birimler.some(b=>b.yorgun>70))k.push({ad:'Yorgun hayvan var',v:-1});return{kalem:k,toplam:Math.max(1,k.reduce((t,x)=>t+x.v,0))}}
/** Bir hayvan alınır ya da satılırsa kervanın yeni hızı, yükü ve arazi ayrıcalığı */
export function kervanSonra(p:Oyuncu,ekle?:AracId,cikar?:number){const b=p.birimler.filter(x=>x.id!==cikar);if(ekle)b.push({id:-1,tur:ekle,ad:'',yas:0,saglik:100,yorgun:0});const q={...p,birimler:b},eski=mod(p),yeni=mod(q);return{hiz:hiz(q),yuk:kapasite(q),erzak:erzakTuketim(q),kayip:eski!==yeni&&eski!=='kara'?eski:null,kazanc:eski!==yeni&&yeni!=='kara'?yeni:null}}
export const kapasite=(p:Oyuncu)=>p.birimler.reduce((t,b)=>t+ARACLAR[b.tur].yuk,0);
export const doluluk=(p:Oyuncu)=>MAL_IDLER.reduce((t,m)=>t+(p.yuk[m]?.adet??0),0)+p.sozlesmeler.reduce((t,s)=>t+s.adet,0);
export const bos=(p:Oyuncu)=>kapasite(p)-doluluk(p);
export const sehirde=(p:Oyuncu):SehirId|null=>p.sefer?null:KARE_SEHIR[p.yer]??null;
export const erzakTuketim=(p:Oyuncu)=>p.birimler.reduce((t,b)=>t+ARACLAR[b.tur].erzak,0)+(huy(p,'obur')?1:0);
export const beceriKazan=(d:Durum,p:Oyuncu,b:Beceri,n=1)=>{p.xp[b]+=n;const esik=3+p.beceri[b]*2;if(p.beceri[b]<5&&p.xp[b]>=esik){p.xp[b]-=esik;p.beceri[b]++;haber(p,d.gun,`Becerin gelişti: ${BECERI_AD[b]} ${p.beceri[b]}`,'iyi')}};
export const bilgeSeviye=(p:Oyuncu)=>Math.min(5,Math.floor(p.bilgelik/3));
/** Ün: servet, gezilen yer ve yapılan işle artar. İyi işlerin de hataların da daha çok duyulur. */
export const un=(p:Oyuncu)=>Math.min(100,Math.round(p.gezilen.length*1.8+p.teslim*2+(p.kaynak['Şehir projesi']??0)*1.2+Math.sqrt(p.enZengin/10)*1.4));
export function itibarDegis(p:Oyuncu,s:SehirId,n:number){const x=n*(1+un(p)/200);p.itibar[s]=Math.round(sinir(p.itibar[s]+x,-100,100));/* Her şehir kendi kararını verir. Yalnız kötü haber komşuya ulaşır. */if(x<0)for(const k of YAKIN[s])p.itibar[k]=Math.round(sinir(p.itibar[k]+Math.trunc(x/4),-100,100))}

/* ---------- gündem ---------- */
export const gundemde=(d:Durum,tur:Gundem['tur'],dv?:DevletId|null)=>dv===null?[]:d.gundem.filter(g=>g.tur===tur&&(!dv||g.devlet.includes(dv)));
export const devletAd=(s:SehirId)=>{const v=SEHIRLER[s].devlet;return v?DEVLETLER[v].ad:SEHIRLER[s].kasaba?'Bağımsız kasaba':'Özgür şehir'};
/** Aynı ülkenin şehirleri arasındaki devriyeli yol. Savaşta devriye cepheye gider. */
export const guvenli=(d:Durum,i:number)=>{const v=IC_YOL.get(i);return!!v&&!gundemde(d,'savas',v).length};
export const savasta=(d:Durum,s:SehirId)=>gundemde(d,'savas',SEHIRLER[s].devlet).length>0;
export const hatKapali=(d:Durum,a:SehirId,b:SehirId)=>gundemde(d,'savas').some(g=>[a,b].every(k=>SEHIRLER[k].devlet&&g.devlet.includes(SEHIRLER[k].devlet!))&&SEHIRLER[a].devlet!==SEHIRLER[b].devlet);
function gundemCarpan(d:Durum,s:SehirId,m:MalId){const v=SEHIRLER[s].devlet;let x=1;/* Tarafsız şehirler savaşta iki tarafa da satar */if(!v&&(m==='demir'||m==='ilac')&&gundemde(d,'savas').length)x=1.18;for(const g of d.gundem){if(g.sehir?g.sehir!==s:!v||!g.devlet.includes(v))continue;
  if(g.tur==='gerginlik'&&(m==='demir'||m==='tahil'))x*=1.2;if(g.tur==='savas')x*=m==='demir'?1.7:m==='ilac'?1.7:m==='tahil'?1.6:['hali','ipek','saat','baharat'].includes(m)?.72:1.1;if(g.tur==='baris'&&['odun','hali','ipek'].includes(m))x*=1.3;
  if(g.tur==='kuraklik'&&['tahil','meyve','kahve'].includes(m))x*=1.7;if(g.tur==='salgin'&&m==='ilac')x*=2;if(g.tur==='bolluk'&&['tahil','meyve','baharat'].includes(m))x*=.65;if(g.tur==='gocuk'&&m==='demir')x*=1.7;if(g.tur==='fuar')x*=1.25;if(g.tur==='tipi'&&['odun','yun','tahil'].includes(m))x*=1.55;if(g.tur==='muson'&&['odun','kahve','ilac'].includes(m))x*=1.45}return x}
const yeniGundem=(d:Durum,g:Omit<Gundem,'id'|'bas'|'bit'>,sure:number)=>{d.gundem.push({...g,id:++d.sayac,bas:d.gun,bit:d.gun+sure});ilan(d,g.baslik)};
function gundemIsle(d:Durum){for(const g of d.gundem.filter(g=>g.bit<d.gun)){const[a,b]=g.devlet.map(x=>DEVLETLER[x].ad);
    if(g.tur==='gerginlik'){if(sans(d)<.65){yeniGundem(d,{tur:'savas',devlet:g.devlet,baslik:`${a} ile ${b} savaşta`,metin:'Tahıl, demir ve ilaç kıt. Lüks mala alıcı yok. İki ülke arasında gemi kalkmıyor, yolları askerler tutuyor.'},9+Math.floor(sans(d)*9));for(const s of SEHIR_IDLER)if(SEHIRLER[s].devlet&&g.devlet.includes(SEHIRLER[s].devlet!)){for(const m of ['tahil','demir','ilac'] as MalId[])d.sehirler[s].stok[m]=Math.max(1,d.sehirler[s].stok[m]-5);for(const t of ARAC_IDLER)if(d.sehirler[s].hayvan[t])d.sehirler[s].hayvan[t]=Math.max(0,d.sehirler[s].hayvan[t]!-2)}}else ilan(d,`${a} ile ${b} masada anlaştı`)}
    if(g.tur==='savas')yeniGundem(d,{tur:'baris',devlet:g.devlet,baslik:`${a} ile ${b} barıştı`,metin:'Yollar açık. Evler onarılıyor, odun, halı ve ipek yeniden isteniyor.'},7)}
  d.gundem=d.gundem.filter(g=>g.bit>=d.gun);
  if(d.gun%4===0&&d.gundem.length<4){const r=sans(d),v=sec(d,Object.keys(DEVLETLER) as DevletId[]),ad=DEVLETLER[v].ad,s=sec(d,SEHIR_IDLER.filter(k=>!SEHIRLER[k].kasaba)),sa=SEHIRLER[s].ad,sd=SEHIRLER[s].devlet?[SEHIRLER[s].devlet!]:[];const mesgul=d.gundem.some(g=>['savas','gerginlik'].includes(g.tur));
    if(r<.34&&!mesgul){const w=sec(d,DEVLETLER[v].komsu);yeniGundem(d,{tur:'gerginlik',devlet:[v,w],baslik:`${ad} ile ${DEVLETLER[w].ad} arasında gerginlik`,metin:'Elçiler geri çağrıldı. Ambarlar sessizce demir ve tahıl topluyor.'},4)}
    else if(r<.48&&v!=='sel')yeniGundem(d,{tur:'kuraklik',devlet:[v],baslik:`${ad} kuraklıkla boğuşuyor`,metin:'Tahıl, meyve ve kahve kıt. Erzak iki katına satılıyor.'},10);
    else if(r<.6)yeniGundem(d,{tur:'salgin',devlet:sd,sehir:s,baslik:`${sa} salgın ilan etti`,metin:'Şehir ilaca iki kat ödüyor. İlaç getirenin adı unutulmaz.'},8);
    else if(r<.72)yeniGundem(d,{tur:'bolluk',devlet:[v],baslik:`${ad} bereketli bir hasat topladı`,metin:'Tahıl, meyve ve baharat ucuzladı.'},8);
    else if(r<.79)yeniGundem(d,{tur:'korsan',devlet:[],baslik:'Orta Deniz’de korsanlar görüldü',metin:'Biletler pahalı, deniz yolları tehlikeli.'},9);
    else if(r<.85)yeniGundem(d,{tur:'fuar',devlet:sd,sehir:s,baslik:`${sa} büyük fuarı açıldı`,metin:'Her mala her zamankinden iyi fiyat veriliyor.'},6);
    else if(r<.91)yeniGundem(d,{tur:'tipi',devlet:['sel'],baslik:'Kışduvarı tipiye teslim oldu',metin:'Odun, yün ve tahıl pahalandı. Karda geceleyen 1 hamle daha kaybediyor.'},7);
    else if(r<.96)yeniGundem(d,{tur:'muson',devlet:['kor'],baslik:'Sarmaşık ormanlarını sel bastı',metin:'Bıçkıhaneler durdu. Odun, kahve ve ilaç kıt.'},7);
    else yeniGundem(d,{tur:'gocuk',devlet:['sel'],sehir:'gok',baslik:'Körükhan madenlerinde göçük',metin:'Demir fiyatı yükseliyor.'},8)}}

/* ---------- piyasa ---------- */
export function fiyat(d:Durum,s:SehirId,m:MalId){const c=d.sehirler[s];let x=MALLAR[m].taban*c.yapi[m]*c.dalga[m]*gundemCarpan(d,s,m)*sinir(1+AYAR.kitlikEtkisi*(AYAR.stokNormal-c.stok[m]),.45,2);
  for(const e of d.piyasa)if(e.mal===m&&d.gun>=e.bas&&d.gun<=e.bit){if(e.sehir===s)x*=e.carpan;else if(kardes(e.sehir,s))x*=1+(e.carpan-1)*.5}return x}
export const indirim=(d:Durum,p:Oyuncu,s:SehirId)=>p.pazarlik&&p.pazarlik.sehir===s&&p.pazarlik.gun===d.gun?p.pazarlik.oran:0;
/** Tüccarın sana ödediği pay. Tanınmayan birine az öder, güvendikçe fark kapanır ama asla sıfırlanmaz. */
export function satisOrani(p:Oyuncu,s:SehirId){const k=[{ad:'Tanımadığı birine verdiği',v:AYAR.satisTaban*100},{ad:'Şehirdeki itibarın',v:Math.round(p.itibar[s]*.14)},{ad:'Konuşma',v:p.beceri.konusma*1.5},{ad:'Piyasa bilgisi',v:p.beceri.piyasa*1.5},{ad:'Bilgelik',v:bilgeSeviye(p)}].filter(x=>x.v);return{kalem:k,oran:sinir(k.reduce((t,x)=>t+x.v,0)/100,.42,AYAR.satisTavan)}}
export const alisFiyat=(d:Durum,p:Oyuncu,s:SehirId,m:MalId)=>Math.max(1,Math.round(fiyat(d,s,m)*(1-indirim(d,p,s))));
export const satisFiyat=(d:Durum,p:Oyuncu,s:SehirId,m:MalId)=>{const f=fiyat(d,s,m);return Math.max(1,Math.min(Math.max(1,Math.round(f)-1),Math.round(f*Math.min(.93,satisOrani(p,s).oran+indirim(d,p,s)*.4))))};
export const satilir=(s:SehirId,m:MalId)=>SEHIRLER[s].kasaba?.includes(m)??!(SEHIRLER[s].devlet&&DEVLETLER[SEHIRLER[s].devlet!].yok.includes(m));
export const satmaz=(p:Oyuncu,s:SehirId,m:MalId)=>!satilir(s,m)||(p.itibar[s]<=-50&&(m==='saat'||m==='ilac'));
const deftereYaz=(d:Durum,p:Oyuncu,s:SehirId,m:MalId,n:number)=>{if(!n)return;const f=d.sehirler[s].defter,a=f.find(x=>x.gun===d.gun&&x.kim===p.id&&x.mal===m&&Math.sign(x.adet)===Math.sign(n));if(a)a.adet+=n;else f.unshift({gun:d.gun,kim:p.id,mal:m,adet:n});f.length=Math.min(f.length,8)};
export function malAl(d:Durum,p:Oyuncu,m:MalId,n=1){const s=sehirde(p);let k=0;if(!s||satmaz(p,s,m))return 0;while(k<n){const f=alisFiyat(d,p,s,m);if(bos(p)<1||p.para<f||d.sehirler[s].stok[m]<1)break;p.para-=f;d.sehirler[s].stok[m]--;const y=p.yuk[m]??={adet:0,ort:0};y.ort=(y.ort*y.adet+f)/(y.adet+1);y.adet++;if(indirim(d,p,s)>0)y.ucuz=s+':'+d.gun;k++}deftereYaz(d,p,s,m,k);return k}
/** Bugün burada indirimle alınan mal aynı gün geri satılamaz */
export const geriAlmaz=(d:Durum,p:Oyuncu,m:MalId)=>p.yuk[m]?.ucuz===sehirde(p)+':'+d.gun;
export function malSat(d:Durum,p:Oyuncu,m:MalId,n=1){const s=sehirde(p),y=p.yuk[m];let k=0,kar=0;if(!s||!y||geriAlmaz(d,p,m))return 0;while(k<n&&y.adet>0){const f=satisFiyat(d,p,s,m);p.para+=f;kar+=f-y.ort;y.adet--;d.sehirler[s].stok[m]++;k++}if(!y.adet)delete p.yuk[m];if(kar>40)beceriKazan(d,p,'piyasa',kar>200?2:1);if(kar>0&&m==='ilac'&&gundemde(d,'salgin').some(g=>g.sehir===s))itibarDegis(p,s,k*3);deftereYaz(d,p,s,m,-k);p.enZengin=Math.max(p.enZengin,p.para);return k}
export interface Sepet{al:Partial<Record<MalId,number>>;sat:Partial<Record<MalId,number>>}
/** Kasadaki döküm. Hiçbir şeyi değiştirmez: her adedin fiyatı, pazarı oynattığı için ayrı hesaplanır. */
export function sepetHesap(d:Durum,p:Oyuncu,sp:Sepet){const s=sehirde(p)!,st=d.sehirler[s].stok,eski={...st},satir:{mal:MalId;tur:'al'|'sat';adet:number;ilk:number;son:number;toplam:number}[]=[];let net=0,yer=0;
  for(const tur of ['sat','al'] as const)for(const m of MAL_IDLER){const n=sp[tur][m]??0;if(!n)continue;let t=0,a=0,b=0;for(let i=0;i<n;i++){const f=tur==='al'?alisFiyat(d,p,s,m):satisFiyat(d,p,s,m);if(!i)a=f;b=f;t+=f;st[m]+=tur==='al'?-1:1}satir.push({mal:m,tur,adet:n,ilk:a,son:b,toplam:t});net+=tur==='al'?-t:t;yer+=tur==='al'?n:-n}
  Object.assign(st,eski);return{satir,net,yer,paraYeter:p.para+net>=0,yerYeter:yer<=bos(p)}}
export function sepetOnay(d:Durum,p:Oyuncu,sp:Sepet){const h=sepetHesap(d,p,sp);if(!h.satir.length||!h.paraYeter||!h.yerYeter)return false;for(const x of h.satir)if(x.tur==='sat')malSat(d,p,x.mal,x.adet);for(const x of h.satir)if(x.tur==='al')malAl(d,p,x.mal,x.adet);return true}
export const hayvanFiyat=(d:Durum,s:SehirId,t:AracId)=>Math.round(ARACLAR[t].fiyat*(d.oyuncular.some(p=>p.motor==='duyur')?.6:1)*(savasta(d,s)?1.3:1)*IKLIMLER[SEHIRLER[s].iklim].hayvan*(1+AYAR.hayvanEtkisi*((SEHIRLER[s].hayvan[t]??0)-(d.sehirler[s].hayvan[t]??0))));
export const hayvanAlis=(d:Durum,p:Oyuncu,s:SehirId,t:AracId)=>Math.round(hayvanFiyat(d,s,t)*(1-indirim(d,p,s)));
export function hayvanAl(d:Durum,p:Oyuncu,t:AracId){const s=sehirde(p);if(!s||!(d.sehirler[s].hayvan[t]!>0)||p.birimler.length>=6)return false;const f=hayvanAlis(d,p,s,t);if(p.para<f)return false;p.para-=f;d.sehirler[s].hayvan[t]!--;p.birimler.push(yeniBirim(d,t));p.kalan=Math.min(p.kalan,hiz(p));return true}
export const birimDeger=(b:Birim)=>Math.max(1,Math.round(ARACLAR[b.tur].fiyat*AYAR.sat2el*(b.saglik/100)*(b.yas>10?.8:1)));
export function hayvanSat(d:Durum,p:Oyuncu,id:number){const s=sehirde(p),b=p.birimler.find(x=>x.id===id);if(!s||!b||p.birimler.length<2||bos(p)<ARACLAR[b.tur].yuk)return false;p.para+=birimDeger(b);p.birimler=p.birimler.filter(x=>x!==b);const h=d.sehirler[s].hayvan;h[b.tur]=(h[b.tur]??0)+1;return true}
export const erzakUcret=(d:Durum,s:SehirId)=>AYAR.erzakFiyat*(gundemde(d,'kuraklik',SEHIRLER[s].devlet).length||savasta(d,s)?2:1);
export function erzakAl(d:Durum,p:Oyuncu,n=1){const s=sehirde(p);if(!s)return false;const f=n*erzakUcret(d,s);if(p.para<f)return false;p.para-=f;p.erzak+=n*AYAR.erzakAdet;return true}

/* ---------- pazarlık ---------- */
export type Oran=.05|.1|.2;
export function pazarlikSansi(p:Oyuncu,s:SehirId,o:Oran){const ort=ORTAMLAR[SEHIRLER[s].ortam],k:{ad:string;v:number}[]=[{ad:`%${o*100} istemek`,v:o===.05?60:o===.1?40:15}];const e=(ad:string,v:number)=>{if(v)k.push({ad,v})};
  e('Konuşma becerisi',p.beceri.konusma*3);if(p.kitaplar.includes('pazarlik'))e('Pazarlık Sanatı kitabı',10);
  if(ort.uygun.includes(p.giysi))e(`${KIYAFETLER[p.giysi].ad} buraya yakışıyor`,5);if(ort.ters.includes(p.giysi))e(`${KIYAFETLER[p.giysi].ad} burada sırıtıyor`,-5);if(p.bakim<40)e('Üstün başın toz içinde',-10);
  e(p.itibar[s]>0?'Şehir seni seviyor':'Şehirde adın çıkmış',Math.round(p.itibar[s]*.15));if(huy(p,'tatlidil'))e(`${p.yoldas!.ad} tatlı dilli`,5);if(huy(p,'aksi'))e(`${p.yoldas!.ad} aksi`,-5);
  return{kalem:k,toplam:sinir(k.reduce((t,x)=>t+x.v,0),5,90)}}
export const pazarlikYapildi=(d:Durum,p:Oyuncu,s:SehirId)=>p.pazarlik?.sehir===s&&p.pazarlik.gun===d.gun;
export function pazarlikYap(d:Durum,p:Oyuncu,o:Oran){const s=sehirde(p);if(!s||pazarlikYapildi(d,p,s))return null;const ok=sans(d)*100<pazarlikSansi(p,s,o).toplam;p.pazarlik={sehir:s,gun:d.gun,oran:ok?o:0};beceriKazan(d,p,'konusma',ok?2:1);if(!ok&&o===.2)itibarDegis(p,s,-2);return ok}

/* ---------- sözleşmeler ---------- */
function isleriYenile(d:Durum,s:SehirId){const c=d.sehirler[s];c.isler=c.isler.filter(x=>x.son-d.gun>=Math.ceil(GUN[s][x.nereye])+1);
  while(c.isler.length<3){const uz=SEHIR_IDLER.filter(k=>k!==s&&GUN[s][k]<8&&!c.isler.some(i=>i.nereye===k));const y=YAKIN[s].filter(k=>uz.includes(k));const h=sans(d)<.6&&y.length?sec(d,y):sec(d,uz);const gun=GUN[s][h],adet=1+Math.floor(sans(d)*4),ozel=c.isler.length===2;
    c.isler.push({id:++d.sayac,nereden:s,nereye:h,mal:sec(d,MAL_IDLER),adet,odul:Math.round((46+adet*(14+gun*9)+gun*19)*(.94+sans(d)*.12)*(ozel?1.5:1)),puan:Math.round(2+gun*.9+adet*.4)+(ozel?2:0),son:d.gun+Math.ceil(gun*1.6)+3,ozel})}}
export function isAl(d:Durum,p:Oyuncu,id:number){const s=sehirde(p);if(!s)return false;const c=d.sehirler[s],i=c.isler.find(x=>x.id===id);if(!i||bos(p)<i.adet||p.sozlesmeler.length>=5||(i.ozel&&p.itibar[s]<20))return false;c.isler=c.isler.filter(x=>x!==i);p.sozlesmeler.push(i);return true}
/** Aynı ülkenin damgası varsa kapıda yeniden ödenmez */
export const damgali=(p:Oyuncu,s:SehirId)=>!!SEHIRLER[s].devlet&&p.damga===SEHIRLER[s].devlet;
export const girisUcreti=(d:Durum,p:Oyuncu,s:SehirId)=>huy(p,'hesapci')||SEHIRLER[s].kasaba||damgali(p,s)?0:Math.round(AYAR.girisUcreti*(savasta(d,s)?2:1)*(p.korsanNam>=60?1.5:1));
export const ziyaretPuan=(s:SehirId)=>SEHIRLER[s].kasaba?1:AYAR.ziyaretPuan;
export function sehreVar(d:Durum,p:Oyuncu){const s=sehirde(p);if(!s)return;p.yolda=false;p.hedef=null;{const eski=borcAl(d,p,'kapi',kapiYeri(s));if(eski)haber(p,d.gun,`Kapıdaki kâtip defterde adını buldu. Eski hesabın için ${eski} sikke aldı.`,'kotu');const u=girisUcreti(d,p,s),g=Math.min(p.para,u),v=SEHIRLER[s].devlet;p.para-=g;if(u>g&&!p.yz){borcYaz(d,p,'kapi',kapiYeri(s),u-g);haber(p,d.gun,`Giriş ücretine paran yetmedi. ${u-g} sikke kapı defterine borç yazıldı.`,'kotu')}if(v&&p.damga!==v){p.damga=v;haber(p,d.gun,`Kapıda ${DEVLETLER[v].ad} damgası vuruldu${g?`, ${g} sikke`:''}. Aynı bayrağın öbür şehirlerinde yeniden ödemezsin.`)}}const ad=SEHIRLER[s].ad;
  if(!p.gezilen.includes(s)){p.gezilen.push(s);const zp=ziyaretPuan(s);puanVer(d,p,zp,'Yeni şehir');haber(p,d.gun,`${ad} kapıları ilk kez sana açıldı. +${zp} puan`,'iyi')}
  for(const i of [...p.sozlesmeler])if(i.nereye===s){p.sozlesmeler=p.sozlesmeler.filter(x=>x!==i);const gec=d.gun>i.son;const kazanc=gec?Math.round(i.odul*.5):i.odul,once=p.itibar[s];p.para+=kazanc;p.teslim++;if(!gec)puanVer(d,p,i.puan,'Sözleşme');itibarDegis(p,s,gec?-12:9);if(!p.yz)p.bitenIs.push({yer:s,mal:i.mal,adet:i.adet,para:kazanc,puan:gec?0:i.puan,itibar:p.itibar[s]-once,gec});
    haber(p,d.gun,gec?`${i.adet} ${MALLAR[i.mal].ad} geç vardı. Yarım ödeme aldın, ${ad} bunu unutmaz.`:`${i.adet} ${MALLAR[i.mal].ad} zamanında teslim. +${i.odul} sikke, +${i.puan} puan`,gec?'kotu':'iyi')}
  if(p.tuzak&&p.tuzak.sehir===s){if(d.gun<=p.tuzak.bit){for(const b of p.birimler)b.yorgun=Math.min(100,b.yorgun+28);haber(p,d.gun,p.tuzak.ipucu,'kotu')}p.tuzak=null}
  p.enZengin=Math.max(p.enZengin,p.para);if(!p.yz)bilgiYaz(d,p,s)}
export const bilgiYaz=(d:Durum,p:Oyuncu,s:SehirId)=>{p.bilgi[s]={gun:d.gun,fiyat:kayit(MAL_IDLER,m=>Math.max(1,Math.round(fiyat(d,s,m))))}};

/* ---------- hareket ---------- */
export const rotaBul=(d:Durum,p:Oyuncu,h:number)=>rota(p.yer,h,mod(p),d.ruzgar);
/** Rotanın her karesine hangi gün varılacağı */
export function rotaPlan(d:Durum,p:Oyuncu,y:number[]){let k=p.kalan,g=1;const m=mod(p);return y.map((h,i)=>{if(!i)return 1;const b=adimBedeli(y[i-1],h,m,d.ruzgar);if(b>k+1e-6){g++;k=Math.max(b,gunlukHamle(d,p,y[i-1]).toplam)}k-=b;return g})}
export function adim(d:Durum,p:Oyuncu,h:number){const b=adimBedeli(p.yer,h,mod(p),d.ruzgar);if(b>p.kalan+1e-6||p.sefer)return false;p.kalan-=b;p.yer=h;p.yolda=true;
  const m=d.merkezler.find(x=>x.kare===h&&x.sahip!==p.id);if(m&&!d.oyuncular[m.sahip].izin.includes(p.id)&&!muttefik(d,m.sahip,p.id)){const o=d.oyuncular[m.sahip],eski=borcAl(d,p,'merkez',String(o.id)),n=Math.min(p.para,AYAR.gecisUcreti),u=n+eski;p.para-=n;o.para+=u;if(n<AYAR.gecisUcreti&&!p.yz)borcYaz(d,p,'merkez',String(o.id),AYAR.gecisUcreti-n);haber(o,d.gun,`${p.ad} merkezinden geçti: +${u} sikke`,'iyi');haber(p,d.gun,`${o.ad} merkezine ${u} sikke geçiş ücreti ödedin.${n<AYAR.gecisUcreti?' Kalanını borç yazdılar.':''}`,'kotu')}return true}
const YER:Record<string,string>={o:'bozkir',b:'bozkir',c:'col',k:'kar',a:'orman'};
function olaySec(d:Durum,yer:string[],yalniz=false):Olay{const u=OLAYLAR.filter(o=>o.yer.some(y=>yer.includes(y)||(!yalniz&&y==='hepsi'))),y=u.filter(o=>!d.sonOlaylar.includes(o.id));const o=sec(d,y.length?y:u);d.sonOlaylar=[o.id,...d.sonOlaylar].slice(0,9);return o}
/** Bir olaydan sonraki gün yol sakindir: turda en fazla bir olay, iki olay arasında en az bir boş gün */
const olayYok=(d:Durum,p:Oyuncu)=>d.gun-p.olayGun<2;const olayVar=(d:Durum,p:Oyuncu,o:Olay|null)=>{if(o)p.olayGun=d.gun;return o};
export const kareOlayi=(d:Durum,p:Oyuncu)=>olayYok(d,p)?null:olayVar(d,p,kareOlayi0(d,p));export const geceOlayi=(d:Durum,p:Oyuncu)=>olayYok(d,p)?null:olayVar(d,p,geceOlayi0(d,p));
/** Ödenmemiş haracı olanı aynı bölgede tanırlar */
export function hesapOlayi(d:Durum,p:Oyuncu,b:Borc):Olay{const deniz=b.tur==='deniz',tur=b.tur as 'cete'|'deniz',hesap={tur:b.tur,yer:b.yer},m=b.miktar;return{id:'eski-hesap',baslik:'Eski Hesap',yer:[],metin:deniz?'Bayraksız tekne bu kez hiç gülümsemeden yanaşıyor. Birinin elinde bir defter var, defterde de senin adın.':'Tanıdık atlılar tepeden iniyor. Öndeki, geçen sefer yarım kalan bir konu olduğunu söylüyor.',secenekler:[
  {etiket:'Hesabı kapat',ipucu:`${m} sikke`,hesap,iyi:{metin:'Defterdeki satırın üstünü çizdiler.',etki:{kredi:-m,nam:4,harac:tur}}},
  {etiket:deniz?'Yelkenleri aç, kaç':'Dizginleri şaklat, kaç',ipucu:'Kurtulursan borç büyür, yakalanırsan daha çok alırlar',hesap,zar:{beceri:'surus',taban:.4},iyi:{metin:'Arkanda kaldılar. Defter onlarda kaldı.',etki:{yorgunluk:14,nam:-6,xp:'surus'}},kotu:{metin:'Bu sefer hazırlıklıydılar.',etki:{kredi:-Math.round(m*1.4),yorgunluk:14,nam:-2,harac:tur}}}]}}
function kareOlayi0(d:Durum,p:Oyuncu):Olay|null{if(!KARE_SEHIR[p.yer]&&!guvenli(d,p.yer)){const b=p.borclar.find(x=>x.tur==='cete'&&x.gun<d.gun&&x.yer===enYakinSehir(p.yer));if(b&&sans(d)<.4)return hesapOlayi(d,p,b)}if(!KARE_SEHIR[p.yer]&&gundemde(d,'savas',devletKare(p.yer)).length&&sans(d)<.06)return olaySec(d,['savas'],true);if(!OLAY_KARE.includes(p.yer)||d.gun-(d.kareGun[p.yer]??-99)<7)return null;d.kareGun[p.yer]=d.gun;/* Devriyeli yolda yol kesen olmaz */if(guvenli(d,p.yer)){if(sans(d)<.3)return olaySec(d,['devriye'],true);for(;;){const o=olaySec(d,['yol']);if(o.id!==HAYDUT)return o}}return kirliSecenek(d,p,olaySec(d,['yol']))}
export const araziRiski=(p:Oyuncu)=>Math.max(4,AYAR.araziRiski-p.beceri.surus*3-(p.kitaplar.includes('yildiz')?8:0)-(huy(p,'izci')?8:0));
function geceOlayi0(d:Durum,p:Oyuncu):Olay|null{if(p.sefer){const b=p.borclar.find(x=>x.tur==='deniz'&&x.gun<d.gun);if(b&&sans(d)<.4)return hesapOlayi(d,p,b);const k=gundemde(d,'korsan').length>0;return sans(d)<(k?.42:.22)?kirliSecenek(d,p,sans(d)<(k?.75:.3)?OLAYLAR.find(o=>o.id==='korsan')!:olaySec(d,['deniz'],true)):null}
  if(sehirde(p)||YOL_KARE.has(p.yer)||d.merkezler.some(m=>m.kare===p.yer))return null;const v=devletKare(p.yer);return sans(d)*100<araziRiski(p)*(v?gundemde(d,'savas',v).length?1.3:.75:1)?kirliSecenek(d,p,olaySec(d,['kar','orman','col'].includes(YER[arazi[p.yer]])&&sans(d)<.55?[YER[arazi[p.yer]]]:['arazi',YER[arazi[p.yer]]??'arazi'],true)):null}
export const zarSansi=(p:Oyuncu,s:Secenek)=>s.zar?Math.round(sinir(s.zar.taban+p.beceri[s.zar.beceri]*.08+bilgeSeviye(p)*.02,.05,.95)*100):100;
const malVar=(p:Oyuncu)=>MAL_IDLER.some(m=>p.yuk[m]);
/** Seçenek neden seçilemez? Boşsa seçilebilir. Haraç ve ceza hep seçilebilir, bedeli başka türlü çıkar. */
export function secenekEngel(p:Oyuncu,s:Secenek){const g=[s.iyi.etki,...(s.zar&&s.kotu?[s.kotu.etki]:[])].filter(e=>!e.harac),para=Math.max(0,...g.map(e=>-(e.kredi??0)));if(p.para<para)return s.zar?`Kaybedersen ödeyecek paran yok, ${para} sikke gerekir`:`Paran yetmiyor, ${para} sikke gerekir`;if(!s.zar){const e=-(s.iyi.etki.erzak??0);if(e>p.erzak)return`${e} erzak gerekir, ${Math.floor(p.erzak)} var`;if(s.iyi.etki.yukKaybi&&!malVar(p))return'Verecek malın yok'}return''}
/** Süre dolunca oyuncu adına en sakin yolu seçer */
export function kendiliginden(p:Oyuncu,o:Olay){const l=o.secenekler.filter(s=>!s.suc&&!secenekEngel(p,s)),sakin=l.filter(s=>!s.zar);return sakin.find(s=>!s.iyi.etki.kredi||s.iyi.etki.kredi>0)??sakin[0]??l[0]??o.secenekler[0]}
export function secenekUygula(d:Durum,p:Oyuncu,s:Secenek):{ok:boolean;sonuc:Sonuc}{const ok=sans(d)*100<zarSansi(p,s);let r=ok||!s.kotu?s.iyi:s.kotu;if(s.zar)beceriKazan(d,p,s.zar.beceri,1);
  if(s.hesap){const b=p.borclar.find(x=>x.tur===s.hesap!.tur&&x.yer===s.hesap!.yer);if(b){if(r.etki.harac)p.borclar=p.borclar.filter(x=>x!==b);else{b.miktar=Math.round(b.miktar*1.25);b.gun=d.gun}}}
  if(r.etki.harac){/* Alacak mal bulamayan haydut para ister */let ist=-(r.etki.kredi??0);const e={...r.etki,kredi:0};if(!ist&&e.yukKaybi&&!malVar(p)){ist=70;delete e.yukKaybi}if(ist>0){const t=tahsil(d,p,ist,r.etki.harac);e.kredi=-t.odenen;r={metin:r.metin+t.metin,etki:e};etki(d,p,{...e,kredi:0})}else etki(d,p,e)}
  else etki(d,p,r.etki);if(ok&&s.suc){p.korsanNam=Math.min(100,p.korsanNam+6);baskinKur(d,p,d.oyuncular[s.suc.hedef],s.suc.oran?p.id:null,s.suc.oran)}return{ok,sonuc:r}}
/* karanlık nam */
export const namAd=(n:number)=>NAMLAR.find(x=>n<x[0])![1];
export const namDegis=(p:Oyuncu,n:number)=>{p.korsanNam=sinir(p.korsanNam+n,0,100)};
/** Baskın kurmanın bedeli: yabancıya servet, tanıdığa bahşiş */
export const baskinUcret=(p:Oyuncu)=>Math.round((190+1750*(1-p.korsanNam/100)**1.5)/5)*5;
/** Tanındıkça ganimetten pay da verirler */
export const baskinPay=(p:Oyuncu)=>p.korsanNam<45?0:Math.round(sinir(.2+(p.korsanNam-45)/150,0,.5)*20)/20;
/** Yol kesenler seni tanıdıkça, arada bir, haraç yerine iş konuşurlar. Tanımadıklarına yalnız haracı söylerler. */
export function kirliSecenek(d:Durum,p:Oyuncu,o:Olay):Olay{if((o.id!=='korsan'&&o.id!==HAYDUT)||p.korsanNam<20)return o;const nam=p.korsanNam,reis=o.id==='korsan'?'Reis':'Çete başı',ek:Secenek[]=[];
  if(nam>=65&&sans(d)<.75)ek.push({etiket:'Şapkanı çıkar, yüzünü göster',ipucu:'Seni artık biliyorlar',iyi:{metin:`${reis} güldü. “Yol senin, ortak.”`,etki:{}}});
  const r=d.oyuncular.filter(q=>q!==p&&!q.baskin&&!muttefik(d,p.id,q.id)).sort((a,b)=>b.puan-a.puan);
  if(r.length&&sans(d)<(nam-8)/130){const q=r.find(x=>hedefte(d,p,x))??(sans(d)<.6?r[0]:sec(d,r)),pay=baskinPay(p),u=baskinUcret(p);
    if(pay)ek.push({etiket:`${reis} ile ateşin başına geç`,ipucu:`${q.ad} için bir iş var. Ganimetin %${Math.round(pay*100)} kadarı senin`,suc:{hedef:q.id,oran:pay},iyi:{metin:`Harita kumun üstüne çizildi, sonra ayakla silindi. ${reis} payını haberle birlikte yollayacak.`,etki:{}}});
    else if(p.para>=u)ek.push({etiket:`${reis} ile alçak sesle konuş`,ipucu:`${u} sikkeye ${q.ad} için pusu kurarlar. Ganimet onların`,suc:{hedef:q.id,oran:0},iyi:{metin:`Keseyi tarttı, saymadı. “Bunu konuşmadık” dedi ${reis}.`,etki:{kredi:-u}}})}
  return ek.length?{...o,secenekler:[...o.secenekler,...ek]}:o}
/** Sisli’deki bayraksız teknelere ikram: namın yavaş ama güvenli yolu */
export const IKRAM=115;export const ikramOlur=(d:Durum,p:Oyuncu)=>sehirde(p)==='sis'&&d.gun-p.ikramGun>=2;
export function ikram(d:Durum,p:Oyuncu){if(!ikramOlur(d,p)||p.para<IKRAM)return false;p.para-=IKRAM;p.ikramGun=d.gun;namDegis(p,7);return true}
export const muttefik=(d:Durum,a:number,b:number)=>d.ittifaklar.some(i=>i.bit>=d.gun&&((i.a===a&&i.b===b)||(i.a===b&&i.b===a)));
const hedefte=(d:Durum,p:Oyuncu,q:Oyuncu)=>d.ittifaklar.some(i=>i.bit>=d.gun&&i.hedef===q.id&&(i.a===p.id||i.b===p.id));
function baskinKur(d:Durum,p:Oyuncu,q:Oyuncu,kim:number|null,oran=.4){q.baskin={bit:d.gun+12,kim,oran,ipucu:'Yolunu kesenler nereden geçeceğini biliyordu.'+iz(d,p,q)}}
function baskinIsle(d:Durum,p:Oyuncu){const b=p.baskin;if(!b)return;if(d.gun>b.bit){p.baskin=null;return}if((!p.yolda&&!p.sefer)||(sehirde(p)&&!p.sefer))return;if(!p.sefer&&guvenli(d,p.yer)){if(sans(d)<.4){p.baskin=null;haber(p,d.gun,'Tepede bekleyen atlılar devriyeyi görünce dağıldı. Seni bekliyor gibiydiler.')}return}p.baskin=null;if(p.korsanNam>=60&&sans(d)<.6){haber(p,d.gun,'Yolunu kesenler yüzünü görünce atlarını çevirdi. Biri özür diledi.');return}let deger=0;for(const m of MAL_IDLER){const y=p.yuk[m];if(y){const n=Math.ceil(y.adet*.4);deger+=n*MALLAR[m].taban;y.adet-=n;if(y.adet<1)delete p.yuk[m]}}const u=Math.min(p.para,Math.round(30+p.para*.15));p.para-=u;deger+=u;haber(p,d.gun,`Baskına uğradın. Yükünün bir kısmı ve ${u} sikken gitti. ${b.ipucu}`,'kotu');
  if(b.kim!==null&&d.oyuncular[b.kim]){const k=d.oyuncular[b.kim],pay=Math.max(1,Math.round(deger*b.oran));k.para+=pay;haber(k,d.gun,`Kapına imzasız bir kese bırakıldı: ${pay} sikke. ${p.ad} bu hafta kötü bir gün geçirmiş.`,'rakip')}}
export function etki(d:Durum,p:Oyuncu,e:Etki){if(e.kredi)p.para=Math.max(0,p.para+e.kredi);if(e.puan)puanVer(d,p,e.puan,'Yol olayı');if(e.itibar)itibarDegis(p,enYakinSehir(p.yer),e.itibar);if(e.erzak)p.erzak=Math.max(0,p.erzak+e.erzak);if(e.bakim)p.bakim=sinir(p.bakim+e.bakim,0,100);
  for(const b of p.birimler){b.yorgun=sinir(b.yorgun+(e.yorgunluk??0),0,100);b.saglik=sinir(b.saglik+(e.saglik??0),1,100)}
  if(e.yukKaybi)for(const m of MAL_IDLER){const y=p.yuk[m];if(y){y.adet-=Math.round(y.adet*e.yukKaybi+.2);if(y.adet<1)delete p.yuk[m]}}if(e.dur)p.kalan=0;if(e.xp)beceriKazan(d,p,e.xp,2);if(e.nam)namDegis(p,e.nam)}
/* deniz */
export const biletUcret=(d:Durum,p:Oyuncu,a:SehirId,b:SehirId)=>Math.max(15,Math.round((15+denizGun(a,b)*16.5)*(.7+.3*p.birimler.length)*(gundemde(d,'korsan').length?1.6:1)));
export function seferler(d:Durum,p:Oyuncu,s:SehirId){if(!LIMAN.includes(s))return[];const hat=HATLAR.filter(h=>h.includes(s)).map(([a,b])=>a===s?b:a);const hepsi=p.gemi?LIMAN.filter(x=>x!==s&&denizYolu(s,x)):hat;return hepsi.map(h=>({nereye:h,gun:denizGun(s,h),ucret:p.gemi?0:biletUcret(d,p,s,h),kapali:hatKapali(d,s,h)})).sort((a,b)=>a.gun-b.gun)}
export function seferBin(d:Durum,p:Oyuncu,h:SehirId){const s=sehirde(p),x=s&&seferler(d,p,s).find(y=>y.nereye===h);if(!s||!x||x.kapali)return false;/* Parası yetmeyen tayfa olarak çalışır: bir gün geç varır */const tayfa=p.para<x.ucret;if(tayfa)p.bakim=Math.max(0,p.bakim-30);else p.para-=x.ucret;p.sefer={nereden:s,nereye:h,cikis:d.gun,varis:d.gun+x.gun+(tayfa?1:0)};p.hedef=null;return true}
const GEMI_AD=['Poyraz Kızı','İnatçı','Yarım Ay','Tuzlu Umut','Karabatak','Son Taksit'];
export function gemiAl(d:Durum,p:Oyuncu){const s=sehirde(p);if(!s||!LIMAN.includes(s)||p.gemi||p.para<AYAR.gemi)return false;p.para-=AYAR.gemi;p.gemi=sec(d,GEMI_AD);return true}

/* ---------- şehir işleri ---------- */
export const merkezUcreti=(d:Durum,p:Oyuncu)=>AYAR.merkezUcreti+AYAR.merkezArtis*d.merkezler.filter(m=>m.sahip===p.id).length;
export const merkezOlur=(d:Durum,p:Oyuncu)=>!p.sefer&&YOL_KARE.has(p.yer)&&!'dn'.includes(arazi[p.yer])&&!KARE_SEHIR[p.yer]&&!OLAY_KARE.includes(p.yer)&&!d.merkezler.some(m=>m.kare===p.yer);
export function merkezKur(d:Durum,p:Oyuncu){const u=merkezUcreti(d,p);if(!merkezOlur(d,p)||p.para<u)return false;p.para-=u;d.merkezler.push({kare:p.yer,sahip:p.id,gun:d.gun});return true}
export const projeUcret=(s:SehirId)=>SEHIRLER[s].kasaba?AYAR.kasabaProje:AYAR.projeUcreti;export const projePuan=(s:SehirId)=>SEHIRLER[s].kasaba?5:AYAR.projePuan;
export function projeYap(d:Durum,p:Oyuncu){const s=sehirde(p);if(!s||d.sehirler[s].proje!==null||p.para<projeUcret(s)||p.itibar[s]<0)return false;p.para-=projeUcret(s);d.sehirler[s].proje=p.id;puanVer(d,p,projePuan(s),'Şehir projesi');itibarDegis(p,s,18);return true}
/** Bağış yalnız eksi itibarı onarır, sıfırın üstüne çıkarmaz. Zengin sayılan daha çok verir. */
export const bagisUcret=(p:Oyuncu)=>Math.round(85+p.para*.07);
export function bagis(p:Oyuncu){const s=sehirde(p);if(!s||p.itibar[s]>=0)return false;const u=bagisUcret(p);if(p.para<u)return false;p.para-=u;p.itibar[s]=Math.min(0,p.itibar[s]+10);return true}
/** Parasız yol: bir gün şehir için çalış */
export function calis(p:Oyuncu){const s=sehirde(p);if(!s||p.itibar[s]>=0)return false;p.itibar[s]=Math.min(0,p.itibar[s]+7);p.bakim=Math.max(0,p.bakim-20);return true}
export function soruCek(d:Durum,p:Oyuncu){const a=sehirde(p)+':'+d.gun;if(p.soruGun===a)return null;p.soruGun=a;let k=SORULAR.map((_,i)=>i).filter(i=>!p.sorulan.includes(i));if(!k.length){p.sorulan=[];k=SORULAR.map((_,i)=>i)}const i=sec(d,k);p.sorulan.push(i);return i}
export function soruCevap(d:Durum,p:Oyuncu,i:number,c:number){const ok=SORULAR[i].dogru===c;if(ok){puanVer(d,p,AYAR.soruPuan,'Bilgi sorusu');p.bilgelik++;const s=sehirde(p);if(s)itibarDegis(p,s,2)}return ok}
export function telgraf(d:Durum,p:Oyuncu,h:SehirId){const s=sehirde(p);if(!s||!SEHIRLER[s].telgraf||!SEHIRLER[h].telgraf||p.para<AYAR.telgraf)return false;p.para-=AYAR.telgraf;bilgiYaz(d,p,h);return true}
export function guvercin(d:Durum,p:Oyuncu,h:SehirId){if(!sehirde(p)||p.para<AYAR.guvercin||d.guvercin.some(g=>g.sehir===h&&g.kim===p.id))return false;p.para-=AYAR.guvercin;d.guvercin.push({kim:p.id,sehir:h,varis:d.gun+1+Math.floor(sans(d)*2),kayip:sans(d)<.1});return true}
export function kiyafetAl(p:Oyuncu,k:KiyafetId){if(!p.dolap.includes(k)){if(!sehirde(p)||p.para<KIYAFETLER[k].fiyat)return false;p.para-=KIYAFETLER[k].fiyat;p.dolap.push(k)}p.giysi=k;return true}
export function kitapAl(p:Oyuncu,k:KitapId){if(p.okunan||p.kitaplar.includes(k)||!sehirde(p)||p.para<KITAPLAR[k].fiyat)return false;p.para-=KITAPLAR[k].fiyat;p.okunan={id:k,gun:3};return true}
export function yoldasAl(d:Durum,p:Oyuncu,i:number){const s=sehirde(p);if(!s)return false;const c=d.sehirler[s];if(!c.adaylar[i])return false;const [y]=c.adaylar.splice(i,1);if(p.yoldas)c.adaylar.push(p.yoldas);p.yoldas=y;return true}
function adaylariYenile(d:Durum){const H=Object.keys(HUYLAR) as HuyId[],iyi=H.filter(h=>HUYLAR[h].iyi),kotu=H.filter(h=>!HUYLAR[h].iyi);for(const k of SEHIR_IDLER)d.sehirler[k].adaylar=[0,1].map(i=>{const a=sec(d,iyi),tam=i===0&&sans(d)<.4,b=tam?sec(d,iyi.filter(x=>x!==a)):sec(d,kotu);return{ad:sec(d,YOLDAS_ADLARI),huylar:[a,b],ucret:(tam?19:11)*(b==='pahali'?2:1),sadakat:60}})}

/* ---------- han ve dedikodu ---------- */
/** Handa ne kadar sevildiğin: hancıyla geçmişin, şehirdeki itibarın ve konuşman */
export const hanSicakligi=(p:Oyuncu,s:SehirId)=>sinir(Math.round(p.han[s]*.5+p.itibar[s]*.35+p.beceri.konusma*7+(p.bakim<40?-8:0)),0,100);
export const hanAd=(n:number)=>n<12?'Kimse masana oturmuyor':n<30?'Uzaktan selam veriyorlar':n<55?'Masana çay geliyor':n<80?'Adınla sesleniyorlar':'Burada evdesin';
const konuMetin=(d:Durum,k:Konu)=>{const s=SEHIRLER[k.sehir].ad,m=kucuk(MALLAR[k.mal].ad);return k.yon>0?sec(d,[`${s} tarafında ${m} bitmek üzereymiş, ne istersen verirlermiş.`,`${s} pazarında ${m} arayan çok, bulan yokmuş.`,`Kuzenim ${s} şehrinden yazdı: ${m} fiyatı aldı başını gidiyormuş.`]):sec(d,[`${s} ambarları ${m} doluymuş, elden çıkarıyorlarmış.`,`${s} şehrine üç gemi ${m} inmiş. Fiyat yerlerdeymiş.`,`${s} tarafında ${m} o kadar ucuzmuş ki kapı önüne koyuyorlarmış.`])};
/** Konunun şu anki dünyada doğru olup olmadığı */
export const konuDogru=(d:Durum,k:Konu)=>{const x=fiyat(d,k.sehir,k.mal)/MALLAR[k.mal].taban;return k.yon>0?x>1.25:x<.8};
export function dedikodu(d:Durum,p:Oyuncu,s:SehirId){const sic=hanSicakligi(p,s),a=sec(d,d.sehirler[s].agizlar);const ek=d.ekilen.find(e=>e.sehir===s&&e.kim!==p.id&&e.bit>=d.gun&&!p.soylentiler.some(x=>x.konu.sehir===e.konu.sehir&&x.konu.mal===e.konu.mal));let konu:Konu,g:Soylenti['gercek'];
  if(ek&&sans(d)<.5){konu={...ek.konu};g=konuDogru(d,konu)?'dogru':'kasitli'}
  else{const uz=SEHIR_IDLER.filter(k=>k!==s&&GUN[s][k]<7);const doğru=sans(d)<sinir(a.guven+(sic-40)*.003,.15,.95);konu={sehir:sec(d,uz),mal:sec(d,MAL_IDLER),yon:sans(d)<.6?1:-1};
    if(doğru){const v=uz.flatMap(k=>MAL_IDLER.flatMap(m=>([1,-1] as const).map(yon=>({sehir:k,mal:m,yon})))).filter(k=>konuDogru(d,k)&&!(k.yon>0?SEHIRLER[k.sehir].pahali:SEHIRLER[k.sehir].ucuz).includes(k.mal));if(v.length&&sans(d)<.5)konu=sec(d,v);else d.piyasa.push({sehir:konu.sehir,mal:konu.mal,carpan:konu.yon>0?1.55:.58,bas:d.gun+1,bit:d.gun+9+Math.ceil(GUN[s][konu.sehir])});g='dogru'}
    else if(sans(d)<.45){const v=uz.flatMap(k=>MAL_IDLER.flatMap(m=>([1,-1] as const).map(yon=>({sehir:k,mal:m,yon})))).filter(k=>konuDogru(d,k));if(v.length){const t=sec(d,v);konu={...t,yon:t.yon>0?-1:1}}g='kasitli'}else g=konuDogru(d,konu)?'dogru':'yanlis'}
  let metin=konuMetin(d,konu);const b=bilgeSeviye(p)*.12+(p.kitaplar.includes('borsa')?.4:0);if(sans(d)<b){const sez=sans(d)<.85?g:g==='dogru'?'yanlis':'dogru';metin+=sez==='dogru'?' Anlatırken acele etmedi, ayrıntı verdi.':sez==='kasitli'?' Bunu söylerken seni dikkatle izledi.':' Başkasından duymuş, o da başkasından.'}
  const y:Soylenti={id:++d.sayac,gun:d.gun,sehir:s,kisi:a.ad,metin,konu,gercek:g!};p.soylentiler.unshift(y);p.soylentiler.length=Math.min(p.soylentiler.length,16);return y}
/** Handa gecele. Ne kadar sevilirsen o kadar çok kişi seninle konuşur. */
export function handaKal(d:Durum,p:Oyuncu){const s=sehirde(p);if(!s||p.para<AYAR.han)return null;p.para-=AYAR.han;p.bakim=100;for(const b of p.birimler){b.yorgun=Math.max(0,b.yorgun-25);b.saglik=Math.min(100,b.saglik+8)}const n=hanSicakligi(p,s);const l:Soylenti[]=[];const adet=(sans(d)*100<25+n?1:0)+(sans(d)*100<n?1:0)+(sans(d)*100<n-45?1:0);for(let i=0;i<adet;i++)l.push(dedikodu(d,p,s));p.han[s]=Math.min(100,p.han[s]+8);return l}
export function ismarla(d:Durum,p:Oyuncu){const s=sehirde(p),a=s+':'+d.gun;if(!s||p.hanGun===a||p.para<AYAR.ismarla)return null;p.hanGun=a;p.para-=AYAR.ismarla;p.han[s]=Math.min(100,p.han[s]+10);beceriKazan(d,p,'konusma');return dedikodu(d,p,s)}

/* ---------- nadir eşya ---------- */
function nadirUret(d:Durum):Nadir{const n=sec(d,NADIRLER),sahte=sans(d)<.4;const g=Math.max(5,Math.round(n.deger*(sahte?.08+sans(d)*.12:.75+sans(d)*.6)));return{id:++d.sayac,ad:n.ad,hikaye:n.hikaye,gercek:g,istenen:Math.max(30,Math.round(n.deger*(.35+sans(d)*.65))),gorus:[]}}
const nadirKoy=(d:Durum,s:SehirId)=>{d.sehirler[s].nadir=nadirUret(d)};
export function nadirAl(d:Durum,p:Oyuncu){const s=sehirde(p),n=s&&d.sehirler[s].nadir;if(!s||!n||p.para<n.istenen||p.nadir.length>=5)return false;p.para-=n.istenen;p.nadir.push({...n,odenen:n.istenen,gorus:[]});d.sehirler[s].nadir=null;return true}
const UZMAN=['Bakırcı','Yaşlı bir denizci','Eskici','Sarraf çırağı','Saatçi','Pazarcı kadın','Medrese hocası'];
/** Halka sor: herkes bir şey söyler. Bilgelik arttıkça doğru kişiyi bulursun. */
export function halkaSor(d:Durum,p:Oyuncu,id:number){const s=sehirde(p),n=p.nadir.find(x=>x.id===id);if(!s||!n||n.gorus.some(g=>g.sehir===s))return false;const yan=.55-bilgeSeviye(p)*.09,uzman=sans(d)<.55+bilgeSeviye(p)*.08;const t=uzman?n.gercek*(1+(sans(d)*2-1)*yan):(n.odenen??n.istenen)*(.4+sans(d)*1.3);const v=Math.max(1,Math.round(t)),k=sec(d,UZMAN),o=n.odenen??n.istenen;
  n.gorus.unshift({gun:d.gun,sehir:s,metin:`${k}: “${v<o*.4?`Bunu sana kim sattı? ${v} sikke etmez.`:v<o*.9?`Güzel parça. Ben olsam ${v} sikke verirdim.`:v<o*1.5?`${v} sikke civarı. İyi sakla.`:`Bunu herkese gösterme. ${v} sikkenin altına verme.`}”`});return true}
export const koleksiyoncu=(d:Durum,p:Oyuncu,n:Nadir)=>{const s=sehirde(p)!;const z=((n.id*7919+s.charCodeAt(0)*31+s.charCodeAt(1)*17+Math.floor(d.gun/5)*101)%100)/100;return Math.max(1,Math.round(n.gercek*(.7+z*.45)))};
export function nadirSat(d:Durum,p:Oyuncu,id:number){const s=sehirde(p),n=p.nadir.find(x=>x.id===id);if(!s||!n)return false;p.para+=koleksiyoncu(d,p,n);p.nadir=p.nadir.filter(x=>x!==n);p.enZengin=Math.max(p.enZengin,p.para);return true}

/* ---------- oyuncular arası ---------- */
const paketVar=(p:Oyuncu,x:Paket)=>(x.para??0)<=p.para&&(!x.mal||(p.yuk[x.mal]?.adet??0)>=(x.adet??0))&&(!x.nadir||p.nadir.some(n=>n.id===x.nadir!.id));
const paketAl=(p:Oyuncu,x:Paket)=>{p.para-=x.para??0;if(x.mal&&x.adet){const y=p.yuk[x.mal]!;y.adet-=x.adet;if(y.adet<1)delete p.yuk[x.mal]}if(x.nadir)p.nadir=p.nadir.filter(n=>n.id!==x.nadir!.id)};
function paketVer(p:Oyuncu,x:Paket,odenen=0){p.para+=x.para??0;if(x.mal&&x.adet){const y=p.yuk[x.mal]??={adet:0,ort:0},n=Math.min(x.adet,Math.max(0,bos(p)));y.ort=(y.ort*y.adet+(odenen/x.adet)*n)/Math.max(1,y.adet+n);y.adet+=n;if(!y.adet)delete p.yuk[x.mal]}if(x.nadir)p.nadir.push({...x.nadir,odenen:odenen||x.nadir.odenen,gorus:odenen?[]:x.nadir.gorus})}
/** Verdiğin şey kuryeyle hemen yola çıkar. Teklif geri çevrilirse sana döner. Bilginin doğru olması gerekmez. */
export function mektupYaz(d:Durum,p:Oyuncu,kime:number,metin:string,ver:Paket,iste:Mektup['iste'],bilgi?:Konu,ittifak?:number){const q=d.oyuncular[kime];if(ittifak!==undefined&&(ittifak===kime||ittifak===p.id||!d.oyuncular[ittifak]))return false;if(!q||q===p||p.para<AYAR.posta+(ver.para??0)||!paketVar(p,ver))return false;p.para-=AYAR.posta;const v:Paket={...ver};if(v.nadir)v.nadir={...p.nadir.find(n=>n.id===v.nadir!.id)!};paketAl(p,ver);d.mektuplar.push({id:++d.sayac,kimden:p.id,kime,gun:d.gun,varis:d.gun+1,metin:metin.slice(0,240),ver:v,iste,bilgi,ittifak,durum:'yolda'});return true}
export const teklifMi=(m:Mektup)=>m.ittifak!==undefined||!!((m.iste.para??0)>0||(m.iste.mal&&m.iste.adet));
export function mektupCevap(d:Durum,p:Oyuncu,id:number,kabul:boolean){const m=d.mektuplar.find(x=>x.id===id);if(!m||m.kime!==p.id||m.durum!=='bekliyor')return false;const q=d.oyuncular[m.kimden];
  if(!kabul){m.durum='ret';paketVer(q,m.ver);haber(q,d.gun,`${p.ad} teklifini geri çevirdi.`,'rakip');return true}
  if(!paketVar(p,m.iste)||(m.ver.mal&&bos(p)+(m.iste.mal?m.iste.adet??0:0)<(m.ver.adet??0))||(m.iste.mal&&bos(q)<(m.iste.adet??0)))return false;
  const od=(m.iste.para??0)+(m.iste.mal?MALLAR[m.iste.mal].taban*(m.iste.adet??0):0);paketAl(p,m.iste);paketVer(q,m.iste,m.iste.mal?1:0);paketVer(p,m.ver,od);if(m.bilgi)bilgiTeslim(d,p,q,m.bilgi);if(m.ittifak!==undefined){d.ittifaklar.push({a:q.id,b:p.id,hedef:m.ittifak,bit:d.gun+15});if(sans(d)<.3)haber(d.oyuncular[m.ittifak],d.gun,'Handa fısıldaşıyorlar: iki tüccar bir üçüncüsüne karşı gizlice anlaşmış.','soylenti')}m.durum='kabul';haber(q,d.gun,`${p.ad} ${m.ittifak!==undefined?'gizli ittifakı':'teklifini'} kabul etti.${m.iste.para?` +${m.iste.para} sikke`:''}`,'iyi');q.enZengin=Math.max(q.enZengin,q.para);return true}
const bilgiTeslim=(d:Durum,p:Oyuncu,q:Oyuncu,k:Konu)=>{p.soylentiler.unshift({id:++d.sayac,gun:d.gun,sehir:enYakinSehir(p.yer),kisi:`${q.ad} (mektup)`,metin:konuMetin(d,k),konu:k,gercek:konuDogru(d,k)?'dogru':'kasitli'})};
export type SabotajTur='soylenti'|'karala'|'ahir'|'ihbar'|'baskin';
export const SABOTAJ:Record<SabotajTur,{ad:string;/** Bu işi önermeleri için gereken nam */nam:number;ucret:number;not:string}>={soylenti:{ad:'Yanlış haber yay',nam:0,ucret:35,not:'Bu handa kalanlar duyar. İnanan yola çıkar.'},karala:{ad:'Bir rakibi kötüle',nam:0,ucret:58,not:'Bu şehirde adı lekelenir. Duyulursa seninki lekelenir.'},ahir:{ad:'Ahırcıya rüşvet ver',nam:15,ucret:78,not:'Rakip buraya uğrarsa hayvanları bitkin çıkar.'},ihbar:{ad:'Sahte ihbarda bulun',nam:25,ucret:70,not:'Devriye rakibin kervanını bir gün boyunca arar.'},baskin:{ad:'Pusu kurdur',nam:0,ucret:0,not:'Rakip yola çıkınca soyulur. Seni tanıdıkça ucuza yaparlar, sonunda ganimeti de bölüşürler.'}};
export const sabotajUcret=(d:Durum,p:Oyuncu,t:SabotajTur,hedef:number)=>Math.ceil((t==='baskin'?baskinUcret(p):SABOTAJ[t].ucret*(1.3-p.korsanNam*.006))*(t!=='soylenti'&&hedefte(d,p,d.oyuncular[hedef])?.5:1));
/** Köşedeki masa her gece dolu değildir. Tanındıkça senin için daha sık kurulur. */
export const masaVar=(d:Durum,p:Oyuncu,s:SehirId)=>s==='sis'||p.korsanNam>=60||(Math.floor(d.gun/2)*37+s.charCodeAt(0)*13+s.charCodeAt(2)*29+p.id*17)%100<16+p.korsanNam*.7;
export const masaIsleri=(p:Oyuncu)=>(Object.keys(SABOTAJ) as SabotajTur[]).filter(t=>SABOTAJ[t].nam<=p.korsanNam);
const RENK_AD=['turuncu','mavi','mor','yeşil'];
function iz(d:Durum,p:Oyuncu,q:Oyuncu){const r=sans(d);return r<.45?` Anlatan, ${RENK_AD[p.id]} atkılı birinden söz etti.`:r<.62?` Anlatan, ${RENK_AD[sec(d,d.oyuncular.filter(x=>x!==q)).id]} atkılı birinden söz etti.`:' Kimin yaptığını bilen yok.'}
export function sabotaj(d:Durum,p:Oyuncu,tur:SabotajTur,hedef:number,konu?:Konu){const s=sehirde(p),q=d.oyuncular[hedef];if(!s||p.sabotajGun===d.gun||p.para<sabotajUcret(d,p,tur,hedef)||!masaVar(d,p,s)||SABOTAJ[tur].nam>p.korsanNam||(tur==='baskin'&&q.baskin))return null;p.para-=sabotajUcret(d,p,tur,hedef);p.sabotajGun=d.gun;namDegis(p,3);
  if(tur==='soylenti'){if(!konu)return null;d.ekilen.push({sehir:s,konu,kim:p.id,bit:d.gun+12});return'Masadan masaya geçti bile. Kimin inanacağını kimse bilmez.'}
  const yakala=sans(d)<.3-p.beceri.konusma*.03-(hedefte(d,p,q)?.15:0);if(yakala){itibarDegis(p,s,-12);q.tutum[p.id]=(q.tutum[p.id]??0)-35;haber(q,d.gun,`${SEHIRLER[s].ad} hanından haber geldi: ${p.ad} arkandan iş çevirirken görülmüş.`,'rakip');return'Lafın ortasında han sustu. Herkes sana bakıyor.'}
  if(tur==='karala'){itibarDegis(q,s,-10);haber(q,d.gun,`${SEHIRLER[s].ad} şehrinde hakkında kötü konuşuluyor.`+iz(d,p,q),'kotu')}
  else if(tur==='ihbar')q.tutuklu='Devriye kervanını durdurup bütün gün aradı. Hiçbir şey bulamadılar.'+iz(d,p,q);else if(tur==='baskin'){const o=baskinPay(p);baskinKur(d,p,q,o?p.id:null,o)}
  else q.tuzak={sehir:s,bit:d.gun+10,ipucu:`${SEHIRLER[s].ad} ahırında hayvanlarına bozuk yem verilmiş, hepsi bitkin.`+iz(d,p,q)};return'Kimse bir şey görmedi. Şimdilik.'}

/* ---------- gizli hikâye ---------- */
export function hikayeVar(p:Oyuncu){const b=HIKAYE[p.hikaye];return b&&sehirde(p)===b.sehir?b:null}
export const hikayeEngel=(p:Oyuncu,secim:number)=>{const k=-(HIKAYE[p.hikaye].secenekler[secim].kredi??0);return k>p.para?`Paran yetmiyor, ${k} sikke gerekir`:''};
export function hikayeIlerle(d:Durum,p:Oyuncu,secim=0){const b=HIKAYE[p.hikaye];p.hikaye++;const s=b.secenekler[secim];if(s.puan)puanVer(d,p,s.puan,'Kara su');if(s.kredi)p.para=Math.max(0,p.para+s.kredi);if(s.motor){p.motor=s.motor;ilan(d,s.haber!)}else if(b.iz)haber(p,d.gun,b.iz,'soylenti');return s}

/* ---------- gün sonu ---------- */
function geceIsle(d:Durum,p:Oyuncu){baskinIsle(d,p);const s=sehirde(p),yol=p.yolda,g=d.gun;
  if(p.sefer){for(const b of p.birimler)b.yorgun=Math.max(0,b.yorgun-15)}
  else if(s&&!yol){for(const b of p.birimler){b.yorgun=Math.max(0,b.yorgun-35);b.saglik=Math.min(100,b.saglik+6)}}
  else{const t=erzakTuketim(p),ac=p.erzak<t;p.erzak=Math.max(0,p.erzak-t);const k=(1-p.beceri.bakim*.06)*(p.kitaplar.includes('nalbant')?.8:1)*(huy(p,'seyis')?.75:1)*(p.motor==='sakla'?.6:1),merkez=d.merkezler.some(m=>m.kare===p.yer&&m.sahip===p.id);
    for(const b of p.birimler){b.yorgun=sinir(b.yorgun+(yol?14*k:-18)+(ac?15:0)-(s?12:0)-(merkez?30:0),0,100);if(ac)b.saglik-=14;if(b.yorgun>90)b.saglik-=6}
    if(ac)haber(p,g,'Erzak bitti. Hayvanlar aç yürüyor.','kotu');if(yol){p.bakim=Math.max(0,p.bakim-(huy(p,'pasakli')?18:9));if(g%3===0){beceriKazan(d,p,'surus');beceriKazan(d,p,'bakim')}}}
  for(const b of p.birimler.filter(b=>b.saglik<=0)){haber(p,g,`${b.ad} yola devam edemedi. Onu iyi bir çiftliğe bıraktın.`,'kotu');p.birimler=p.birimler.filter(x=>x!==b)}
  if(!p.birimler.length){const b=yeniBirim(d,'araba');b.saglik=55;b.yorgun=40;b.yas=13;p.birimler=[b];const o=Math.min(p.para,150);p.para-=o;if(o<150&&!p.yz)borcYaz(d,p,'arabaci','',150-o);haber(p,g,`Yaşlı bir arabacı ${b.ad} adlı atını sana devretti. ${o} sikke gitti${o<150?`, ${150-o} sikke borçlusun. Para buldukça alacak`:''}.`,'kotu')}
  {const b=p.borclar.find(x=>x.tur==='arabaci'&&x.gun<g);if(b&&p.para>=40){const n=Math.min(b.miktar,Math.round(p.para*.25));p.para-=n;b.miktar-=n;haber(p,g,`Yaşlı arabacıya ${n} sikke ödedin.${b.miktar?` ${b.miktar} kaldı.`:' Borcun bitti.'}`);if(!b.miktar)p.borclar=p.borclar.filter(x=>x!==b)}}
  while(doluluk(p)>kapasite(p)){const m=MAL_IDLER.find(m=>p.yuk[m]);if(m){if(--p.yuk[m]!.adet<1)delete p.yuk[m]}else{const i=p.sozlesmeler.pop()!;itibarDegis(p,i.nereye,-12);haber(p,g,`${SEHIRLER[i.nereye].ad} yükünü taşıyacak yer kalmadı, iş iptal oldu.`,'kotu')}}
  if(p.yoldas){const u=p.yoldas.ucret;if(p.para>=u){p.para-=u;p.yoldas.sadakat=Math.min(100,p.yoldas.sadakat+1)}else if((p.yoldas.sadakat-=20)<=0){haber(p,g,`${p.yoldas.ad} parasını alamayınca ayrıldı.`,'kotu');p.yoldas=null}}
  if(p.okunan&&--p.okunan.gun<=0){const k=KITAPLAR[p.okunan.id];p.kitaplar.push(p.okunan.id);p.bilgelik+=2;p.beceri[k.beceri]=Math.min(5,p.beceri[k.beceri]+1);haber(p,g,`“${k.ad}” bitti. ${k.not}.`,'iyi');p.okunan=null}
  if(g%3===0)for(const s of SEHIR_IDLER)if(p.itibar[s]<0)p.itibar[s]++;if(g%6===0&&p.korsanNam<70)namDegis(p,-1);if(p.yz&&p.kurnaz&&sans(d)<.1)namDegis(p,4)}
/** Oyuncu çekilir, kervanını bir vekil (yapay zekâ) sürdürür */
export function cekil(d:Durum,p:Oyuncu){if(p.yz)return;p.yz=true;p.hedef=null;p.hedefSehir=null;ilan(d,`${p.ad} oyundan çekildi, kervanını vekili sürüyor`)}
export interface Iz{id:number;yol:number[]}
/** İnsan oyuncunun günü biter. Sırada başka insan varsa ona geçer, yoksa dünya bir gün ilerler. */
export function siraBitir(d:Durum):Iz[]|null{const n=d.oyuncular.findIndex((p,i)=>i>d.sira&&!p.yz);if(n>0){d.sira=n;return null}d.sira=Math.max(0,d.oyuncular.findIndex(p=>!p.yz));return gunBitir(d)}
export function gunBitir(d:Durum):Iz[]{const iz:Iz[]=[];
  for(const p of d.oyuncular)if(p.yz&&d.bitti===null)iz.push({id:p.id,yol:yzOyna(d,p)});
  // Yol üstündeki şehirde geceleyen, oraya uğramış sayılır ama yoluna devam eder
  for(const p of d.oyuncular){const s=sehirde(p);if(s&&p.yolda&&p.yer!==SEHIR_KARE[s]){const h=p.hedef;p.yer=SEHIR_KARE[s];sehreVar(d,p);p.yolda=true;p.hedef=h===p.yer?null:h}}
  for(const p of d.oyuncular)geceIsle(d,p);d.gun++;d.ruzgar+=(sans(d)-.5)*1.6;
  for(const p of d.oyuncular){if(p.sefer&&d.gun>=p.sefer.varis){p.yer=SEHIR_KARE[p.sefer.nereye];p.sefer=null;sehreVar(d,p)}p.yolda=false;p.kalan=gunlukHamle(d,p).toplam;if(p.tutuklu&&!p.sefer){p.kalan=0;haber(p,d.gun,p.tutuklu,'kotu');p.tutuklu=null}for(const m of d.merkezler)if(m.sahip===p.id&&(d.gun-m.gun)%AYAR.merkezGun===0)puanVer(d,p,1,'Kervan merkezi')}
  for(const k of SEHIR_IDLER){const c=d.sehirler[k];for(const m of MAL_IDLER){const f=AYAR.stokNormal-c.stok[m];if(f&&sans(d)<.5)c.stok[m]+=Math.sign(f);c.dalga[m]=sinir(c.dalga[m]+(sans(d)-.5)*.05,.86,1.16);/* Kardeş şehirler birbirinin açığını kapatır */for(const h of SEHIR_IDLER)if(h>k&&kardes(k,h)&&!savasta(d,k)){const f=c.stok[m]-d.sehirler[h].stok[m];if(Math.abs(f)>3){c.stok[m]-=Math.sign(f);d.sehirler[h].stok[m]+=Math.sign(f)}}}
    if(d.gun%3===0)for(const t of ARAC_IDLER){const n=SEHIRLER[k].hayvan[t];if(n!==undefined){const v=c.hayvan[t]!;c.hayvan[t]=v<n?v+1:v>n?v-1:v}else if(c.hayvan[t])c.hayvan[t]!--}
    if(d.gun%4===0)c.isler.shift();isleriYenile(d,k);if(d.gun%7===k.charCodeAt(1)%7){if(sans(d)<.45)nadirKoy(d,k);else c.nadir=null}}
  if(d.gun%6===0)adaylariYenile(d);d.piyasa=d.piyasa.filter(e=>e.bit>=d.gun);d.ekilen=d.ekilen.filter(e=>e.bit>=d.gun);d.ittifaklar=d.ittifaklar.filter(i=>i.bit>=d.gun);gundemIsle(d);
  if(d.gun===3)ilan(d,'Tuzkapı: Bir kandilci, yerden çıkan kara suyun yandığını söylüyor. Kimse inanmadı.');
  if(d.gun%5===2)pazarHaberi(d);postaDagit(d);yzMektup(d);
  for(const g of d.guvercin.filter(g=>g.varis<=d.gun)){const p=d.oyuncular[g.kim];if(g.kayip)haber(p,d.gun,`${SEHIRLER[g.sehir].ad} güvercini dönmedi.`,'kotu');else{bilgiYaz(d,p,g.sehir);haber(p,d.gun,`Güvercin ${SEHIRLER[g.sehir].ad} fiyatlarını getirdi.`,'iyi')}}d.guvercin=d.guvercin.filter(g=>g.varis>d.gun);
  for(const p of d.oyuncular)if(!p.yz){const s=sehirde(p);if(s)bilgiYaz(d,p,s)}return iz}
function pazarHaberi(d:Durum){const s=sec(d,SEHIR_IDLER);if(sans(d)<.45){const t=sec(d,Object.keys(SEHIRLER[s].hayvan) as AracId[]);const c=d.sehirler[s].hayvan;c[t]=Math.max(0,c[t]!-3);ilan(d,`${SEHIRLER[s].ad} pazarında ${kucuk(ARACLAR[t].ad)} azaldı, fiyatlar yükseliyor`)}
  else{const m=sec(d,MAL_IDLER),art=sans(d)<.6;d.piyasa.push({sehir:s,mal:m,carpan:art?1.45:.62,bas:d.gun,bit:d.gun+8});ilan(d,`${SEHIRLER[s].ad}: ${kucuk(MALLAR[m].ad)} ${art?'kıtlığı var':'bolluğu var'}`)}}
function postaDagit(d:Durum){for(const m of d.mektuplar){if(m.durum==='yolda'&&m.varis<=d.gun){const p=d.oyuncular[m.kime],q=d.oyuncular[m.kimden];if(!teklifMi(m)){paketVer(p,m.ver);if(m.bilgi)bilgiTeslim(d,p,q,m.bilgi);m.durum=p.yz?'okundu':'bekliyor';if(p.yz){const v=paketDeger(m.ver);p.tutum[q.id]=sinir((p.tutum[q.id]??0)+v*.3+(m.bilgi?konuDogru(d,m.bilgi)?10:-25:1),-100,100)}}
      else{m.durum='bekliyor';if(p.yz)yzCevap(d,p,q,m)}}
    else if(m.durum==='bekliyor'&&teklifMi(m)&&d.gun-m.varis>5){m.durum='ret';paketVer(d.oyuncular[m.kimden],m.ver);haber(d.oyuncular[m.kimden],d.gun,`${d.oyuncular[m.kime].ad} teklifine cevap vermedi, yolladığın geri döndü.`,'rakip')}}
  d.mektuplar=d.mektuplar.filter(m=>['yolda','bekliyor'].includes(m.durum)||d.gun-m.varis<8)}

/* ---------- rakipler ---------- */
const paketDeger=(x:Paket)=>(x.para??0)+(x.mal?MALLAR[x.mal].taban*(x.adet??0)*.9:0)+(x.nadir?x.nadir.istenen:0);
function yzCevap(d:Durum,p:Oyuncu,q:Oyuncu,m:Mektup){if(m.ittifak!==undefined){const h=d.oyuncular[m.ittifak],t=p.tutum[q.id]??0;const ok=!muttefik(d,p.id,h.id)&&t+(m.ver.para??0)*.4+(p.tutum[h.id]??0)*-.5+(h.puan>p.puan?18:-6)+(sans(d)*30-12)>0;if(!(ok&&mektupCevap(d,p,m.id,true)))mektupCevap(d,p,m.id,false);else p.tutum[q.id]=sinir(t+12,-100,100);return}
  const t=p.tutum[q.id]??0,ist=paketDeger(m.iste);let v=paketDeger({...m.ver,nadir:undefined});if(m.ver.nadir)v+=(m.ver.nadir.gercek*.5+m.ver.nadir.istenen*.5)*(.6+sans(d)*.7);if(m.bilgi)v+=t>-20?20+sans(d)*40:0;const ok=v*(1+t/250)*(.85+sans(d)*.3)>=ist&&mektupCevap(d,p,m.id,true);if(!ok){if(m.durum==='bekliyor')mektupCevap(d,p,m.id,false);p.tutum[q.id]=t-(ist>v*2?4:0);return}
  // Aldığı şeyin gerçek değerini zamanla anlar ve ona göre davranır
  const g=paketDeger({...m.ver,nadir:undefined})+(m.ver.nadir?.gercek??0)+(m.bilgi?konuDogru(d,m.bilgi)?60:-80:0);p.tutum[q.id]=sinir(t+(g>=ist*.8?8:-28),-100,100);if(m.ver.nadir){p.para+=m.ver.nadir.gercek;p.nadir=p.nadir.filter(n=>n.id!==m.ver.nadir!.id)}}
function yzMektup(d:Durum){const ins=d.oyuncular.filter(p=>!p.yz);
  // Pis işler: öfkeli rakip, müttefikin hedefi ya da (zorda) öne geçen oyuncu
  if(d.zorluk>0)for(const p of d.oyuncular){if(!p.yz||p.para<80)continue;const q=[...d.oyuncular].filter(x=>x!==p&&!muttefik(d,p.id,x.id)).sort((a,b)=>b.puan-a.puan)[0];if(!q)continue;const h=d.oyuncular.find(x=>x!==p&&hedefte(d,p,x)),lider=d.zorluk===2&&q.puan>p.puan+6&&d.gun>8;const kurban=h??(lider?q:null);if(!kurban||sans(d)>(h?.1:.05))continue;p.para-=50;const s=enYakinSehir(kurban.yer),z=sans(d);if(z<.4&&p.korsanNam>=30)baskinKur(d,p,kurban,p.id,baskinPay(p));else if(z<.65)kurban.tutuklu='Devriye kervanını durdurup bütün gün aradı. Hiçbir şey bulamadılar.'+iz(d,p,kurban);else{itibarDegis(kurban,s,-10);haber(kurban,d.gun,`${SEHIRLER[s].ad} şehrinde hakkında kötü konuşuluyor.`+iz(d,p,kurban),'kotu')}}
  if(d.zorluk===2&&d.oyuncular.length>2&&d.gun%6===0){const l=[...d.oyuncular].sort((a,b)=>b.puan-a.puan)[0],y=d.oyuncular.filter(p=>p.yz&&p!==l);if(l.puan>25&&y.length>1&&!muttefik(d,y[0].id,y[1].id)&&sans(d)<.4){d.ittifaklar.push({a:y[0].id,b:y[1].id,hedef:l.id,bit:d.gun+12});if(sans(d)<.5)haber(l,d.gun,'Handa fısıldaşıyorlar: iki tüccar bir üçüncüsüne karşı gizlice anlaşmış.','soylenti')}}for(const p of d.oyuncular){if(!p.yz||!ins.length||sans(d)>.13)continue;const q=sec(d,ins),t=p.tutum[q.id]??0,s=enYakinSehir(p.yer),y=(metin:string,ver:Paket,iste:Mektup['iste'],bilgi?:Konu)=>{d.mektuplar.push({id:++d.sayac,kimden:p.id,kime:q.id,gun:d.gun,varis:d.gun+1,metin,ver,iste,bilgi,durum:'yolda'})};
    if(t<-35&&d.zorluk>0&&sans(d)<.7){if(sans(d)<.5){itibarDegis(q,s,-10);haber(q,d.gun,`${SEHIRLER[s].ad} şehrinde hakkında kötü konuşuluyor.`+iz(d,p,q),'kotu')}else q.tuzak={sehir:sec(d,YAKIN[enYakinSehir(q.yer)]),bit:d.gun+8,ipucu:'Ahırda hayvanlarına bozuk yem verilmiş, hepsi bitkin.'+iz(d,p,q)};continue}
    const r=sans(d);const uc=d.oyuncular.filter(x=>x!==p&&x!==q);if(d.zorluk>0&&uc.length&&t>-10&&sans(d)<.16&&!muttefik(d,p.id,q.id)){const h=[...uc].sort((a,b)=>b.puan-a.puan)[0];d.mektuplar.push({id:++d.sayac,kimden:p.id,kime:q.id,gun:d.gun,varis:d.gun+1,metin:`${h.ad} fazla rahat dolaşıyor. İkimiz susarsak kimse bir şey duymaz.`,ver:{},iste:{},ittifak:h.id,durum:'yolda'});continue}
    if(r<.36){const v=SEHIR_IDLER.flatMap(k=>MAL_IDLER.flatMap(m=>([1,-1] as const).map(yon=>({sehir:k,mal:m,yon})))).filter(k=>konuDogru(d,k)&&GUN[enYakinSehir(q.yer)][k.sehir]<7);if(!v.length)continue;let k:Konu=sec(d,v);const yalan=(p.kurnaz&&sans(d)<.5)||t<-10;if(yalan)k={...k,yon:k.yon>0?-1:1};const bed=t>20&&!yalan;y(bed?'Bunu duyunca aklıma sen geldin. Borcun yok.':'Elimde taze bir haber var. Duymak istersen ücreti belli.',{},bed?{}:{para:18+Math.floor(sans(d)*30)},k)}
    else if(r<.66){const m=sec(d,MAL_IDLER),n=1+Math.floor(sans(d)*3),k=p.kurnaz&&t<20?1.25+sans(d)*.7:.75+sans(d)*.35;y(k>1.2?`Piyasada böylesi kalmadı. Sana özel ayırdım.`:'Yüküm ağır geldi. İşine yararsa al.',{mal:m,adet:n},{para:Math.max(1,Math.round(MALLAR[m].taban*n*k))})}
    else if(r<.86){const n=nadirUret(d);const f=p.kurnaz&&t<20?Math.max(n.istenen,Math.round(n.gercek*1.6)):Math.max(2,Math.round(n.gercek*.8));y(`${n.ad}. ${n.hikaye} Başkasına göstermeden sana yazdım.`,{nadir:{...n,istenen:f}},{para:f})}
    else y(sec(d,RAKIP_LAFLARI),{},{})}}
function yzOyna(d:Durum,p:Oyuncu):number[]{const izl=[p.yer],zr=d.zorluk;if(p.sefer||p.kalan<=0||(zr===0&&sans(d)<.24))return izl;let s=sehirde(p);
  if(s&&p.hedefSehir===s)p.hedefSehir=null;
  if(s&&!p.hedefSehir){if(zr===2){pazarlikYap(d,p,.1);if(p.soruGun!==s&&sans(d)<.5){puanVer(d,p,AYAR.soruPuan,'Bilgi sorusu');p.bilgelik++}p.soruGun=s}for(const m of MAL_IDLER){const y=p.yuk[m];if(y)malSat(d,p,m,y.adet)}
    if(p.para>projeUcret(s)+[450,150,80][d.zorluk]&&d.sehirler[s].proje===null)projeYap(d,p);
    if(p.birimler.length<[2,3,4][zr]&&p.para>600)for(const t of ['araba','deve','okuz'] as AracId[])if(p.para>hayvanFiyat(d,s,t)+220&&hayvanAl(d,p,t))break;
    while(p.erzak<erzakTuketim(p)*5&&p.para>20&&erzakAl(d,p));
    let en:{h:SehirId;v:number;m:MalId|null}|null=null;for(const h of SEHIR_IDLER){if(h===s)continue;const g=GUN[s][h]*5/Math.max(2,hiz(p))+.5;if(g>8||hatKapali(d,s,h))continue;let yer=bos(p),v=p.gezilen.includes(h)?0:ziyaretPuan(h)*40;
      for(const i of p.sozlesmeler)if(i.nereye===h)v+=i.odul+i.puan*40+120;for(const i of d.sehirler[s].isler)if(i.nereye===h&&!i.ozel&&yer>=i.adet&&d.gun+g<i.son){v+=i.odul+i.puan*40;yer-=i.adet}
      let bm:MalId|null=null,bk=0;for(const m of MAL_IDLER){if(!satilir(s,m))continue;const k=(zr===2?fiyat(d,h,m)*.96:MALLAR[m].taban*d.sehirler[h].yapi[m])*satisOrani(p,h).oran-alisFiyat(d,p,s,m)*1.08;if(k>bk){bk=k;bm=m}}v+=bk*Math.min(yer,6,p.para/Math.max(1,bm?alisFiyat(d,p,s,bm):1));v=v/g*(zr===2?.95+sans(d)*.1:zr?.8+sans(d)*.4:.3+sans(d)*1.4);if(!en||v>en.v)en={h,v,m:bm}}
    if(en){for(const i of [...d.sehirler[s].isler])if(i.nereye===en.h&&!i.ozel)isAl(d,p,i.id);if(en.m){const n=Math.min(6,Math.floor(Math.max(0,p.para-80)/Math.max(1,alisFiyat(d,p,s,en.m))));if(n>0)malAl(d,p,en.m,n)}p.hedefSehir=en.h}}
  if(!p.hedefSehir)return izl;
  if(s){const k=DURAK[s][p.hedefSehir];if(!k){p.hedefSehir=null;return izl}if(k.gemi){if(!seferBin(d,p,k.h))p.hedefSehir=null;return izl}p.hedef=SEHIR_KARE[k.h]}
  if(p.hedef===null)p.hedef=SEHIR_KARE[p.hedefSehir];const y=rotaBul(d,p,p.hedef);if(!y){p.hedef=null;p.hedefSehir=null;return izl}for(const h of y.slice(1)){if(!adim(d,p,h))break;izl.push(h)}
  s=sehirde(p);if(s&&p.yer===p.hedef)sehreVar(d,p);else if(p.para>merkezUcreti(d,p)+250&&d.merkezler.filter(m=>m.sahip===p.id).length<3&&merkezOlur(d,p)){merkezKur(d,p);ilan(d,`${p.ad} yol üstüne bir kervan merkezi kurdu`)}
  if(sans(d)<.08)p.para=Math.max(0,p.para-40);return izl}
/** Denge testi: insan oyuncuyu da rakip gibi oynatır */
export function otomatik(d:Durum){for(const p of d.oyuncular)p.yz=true;let n=0;while(d.bitti===null&&n++<400)gunBitir(d);return n}
