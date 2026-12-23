// Hesapsız online oda. Oyun durumu, herkese açık birkaç MQTT sunucusunda aynı anda, oda koduyla şifrelenmiş olarak durur.
// Sunucular içeriği okuyamaz. Biri çökerse diğerleri taşır, geri gelince eksikleri yeniden yazılır.
type Belge=Record<string,any>;type Dinle={yol?:string;kol?:string;f:(s:any)=>void};
const SUNUCULAR=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const OMUR=14*86400,E=new TextEncoder(),D=new TextDecoder(),bekle=(ms:number)=>new Promise<void>(r=>setTimeout(r,ms));
const yazi=(s:string)=>{const b=E.encode(s);return[b.length>>8,b.length&255,...b]};
const boy=(n:number)=>{const o:number[]=[];do{let b=n%128;n=Math.floor(n/128);if(n)b|=128;o.push(b)}while(n);return o};
const paket=(tip:number,bas:number[],govde?:Uint8Array)=>{const n=bas.length+(govde?.length??0),h=[tip,...boy(n)],p=new Uint8Array(h.length+n);p.set(h);p.set(bas,h.length);if(govde)p.set(govde,h.length+bas.length);return p};
const sayi=(b:Uint8Array,i:number)=>{let n=0,c=1;for(let k=0;k<4;k++){if(i>=b.length)return null;const x=b[i++];n+=(x&127)*c;if(!(x&128))return{n,i};c*=128}return null};

/** Tek sunucuya MQTT 5 bağlantısı. Kopunca kendisi yeniden bağlanır. */
class Hat{ws:WebSocket|null=null;acik=false;abone=0;id=1;deneme=0;bitti=false;tampon=new Uint8Array(0);onay=new Map<number,()=>void>();gorulen=new Map<string,number>();nabiz=0;son=0;tekrar=0;
  constructor(public url:string,public konu:string,public geldi:(h:Hat,k:string,v:Uint8Array)=>void,public hazir:(h:Hat)=>void){this.baglan()}
  baglan(){clearTimeout(this.tekrar);if(this.bitti||this.ws)return;let w:WebSocket;try{w=new WebSocket(this.url,'mqtt')}catch{return this.sonra()}this.ws=w;w.binaryType='arraybuffer';this.tampon=new Uint8Array(0);const sure=setTimeout(()=>{if(!this.acik)this.kop(w)},10000);
    w.onopen=()=>w.send(paket(0x10,[...yazi('MQTT'),5,2,0,45,0,...yazi('nal'+Math.random().toString(36).slice(2,14))]));
    w.onmessage=e=>{if(this.ws!==w)return;this.son=Date.now();const y=new Uint8Array(e.data as ArrayBuffer),t=new Uint8Array(this.tampon.length+y.length);t.set(this.tampon);t.set(y,this.tampon.length);this.tampon=t;this.ayikla(w)};
    w.onclose=w.onerror=()=>{clearTimeout(sure);this.kop(w)}}
  kop(w:WebSocket){if(this.ws!==w)return;this.ws=null;this.acik=false;this.abone=0;this.gorulen.clear();clearInterval(this.nabiz);try{w.close()}catch{}this.sonra()}
  sonra(){if(!this.bitti)this.tekrar=window.setTimeout(()=>this.baglan(),Math.min(20000,800*2**this.deneme++))}
  ayikla(w:WebSocket){for(;;){const t=this.tampon;if(t.length<2)return;const u=sayi(t,1);if(!u||t.length<u.i+u.n)return;const g=t.slice(u.i,u.i+u.n),tip=t[0];this.tampon=t.slice(u.i+u.n);this.isle(w,tip,g)}}
  isle(w:WebSocket,tip:number,g:Uint8Array){switch(tip>>4){
    case 2:if(g[1]!==0)return this.kop(w);this.acik=true;w.send(paket(0x82,[0,1,0,...yazi(this.konu+'/#'),1]));this.son=Date.now();this.nabiz=window.setInterval(()=>{if(Date.now()-this.son>65000)return this.kop(w);w.send(new Uint8Array([0xc0,0]))},25000);break;
    case 9:if(g[g.length-1]>=128)return this.kop(w);this.deneme=0;this.abone=Date.now();this.hazir(this);break;
    case 4:{const i=g[0]<<8|g[1];if((g[2]??0)<128){this.onay.get(i)?.();this.onay.delete(i)}break}
    case 3:{const kn=g[0]<<8|g[1],konu=D.decode(g.slice(2,2+kn)),q=tip>>1&3;let i=2+kn;if(q){w.send(paket(0x40,[g[i],g[i+1]]));i+=2}const o=sayi(g,i);if(!o)return;this.geldi(this,konu.slice(this.konu.length+1),g.slice(o.i+o.n));break}
    case 14:this.kop(w)}}
  yolla(k:string,v:Uint8Array){return new Promise<void>((r,x)=>{if(!this.acik||!this.ws)return x();this.id=this.id%65000+2;const i=this.id;this.onay.set(i,r);setTimeout(()=>{if(this.onay.delete(i))x()},9000);this.ws.send(paket(0x33,[...yazi(this.konu+'/'+k),i>>8,i&255,5,2,OMUR>>>24&255,OMUR>>>16&255,OMUR>>>8&255,OMUR&255],v))})}
  kapat(){this.bitti=true;clearTimeout(this.tekrar);const w=this.ws;this.ws=null;clearInterval(this.nabiz);try{w?.send(new Uint8Array([0xe0,0]));w?.close()}catch{}}}

const akit=async(b:Uint8Array,s:CompressionStream|DecompressionStream)=>new Uint8Array(await new Response(new Blob([b as BlobPart]).stream().pipeThrough(s as any)).arrayBuffer());
const sira=(b:Belge)=>(b.v??0)*1e14+(b.t??0);
/** Bir odanın ortak belgeleri: '' oda, 'koltuklar/x', 'ayrilanlar/x'. */
class Oda{belge=new Map<string,Belge>();dinle:Dinle[]=[];hatlar:Hat[]=[];anahtar!:CryptoKey;benim=new Set<string>();
  constructor(public kod:string){}
  async ac(){if(!globalThis.crypto?.subtle)throw Error('Tarayıcın şifreli bağlantıyı desteklemiyor. Oyunu https adresinden aç.');const h=await crypto.subtle.importKey('raw',E.encode(this.kod),'PBKDF2',false,['deriveBits']);const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:E.encode('nal-ve-ruzgar/4'),iterations:300000},h,384));
    this.anahtar=await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);const konu='nalveruzgar4/'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('');
    try{const s=JSON.parse(localStorage.getItem('nal-oda')??'null');if(s?.kod===this.kod)this.belge.set('',s.belge)}catch{}
    this.hatlar=((window as any).nalSunucu??SUNUCULAR).map((u:string)=>new Hat(u,konu,(h,k,v)=>void this.geldi(h,k,v),h=>void this.esitle(h)));
    this.uyan=()=>{if(document.hidden)return;for(const h of this.hatlar){h.deneme=0;if(h.ws&&h.acik&&Date.now()-h.son>40000)h.kop(h.ws);else if(!h.ws)h.baglan()}};document.addEventListener('visibilitychange',this.uyan);addEventListener('online',this.uyan)}
  uyan=()=>{};
  async kilitle(k:string,b:Belge){const iv=crypto.getRandomValues(new Uint8Array(12)),z=await akit(E.encode(JSON.stringify(b)),new CompressionStream('gzip')),s=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:E.encode(k)},this.anahtar,z as BufferSource)),o=new Uint8Array(12+s.length);o.set(iv);o.set(s,12);return o}
  async geldi(h:Hat,yol:string,v:Uint8Array){const k=yol==='oda'?'':yol;let b:Belge;try{b=JSON.parse(D.decode(await akit(new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:v.slice(0,12),additionalData:E.encode(k)},this.anahtar,v.slice(12))),new DecompressionStream('gzip'))))}catch{return}
    h.gorulen.set(k,Math.max(h.gorulen.get(k)??-1,sira(b)));this.al(k,b)}
  al(k:string,b:Belge){const e=this.belge.get(k);if(e&&sira(e)>=sira(b))return;this.belge.set(k,b);if(!k)try{localStorage.setItem('nal-oda',JSON.stringify({kod:this.kod,belge:b}))}catch{}
    for(const l of[...this.dinle]){if(l.yol===k)l.f(this.anlik(k));if(l.kol&&k.startsWith(l.kol+'/'))l.f(this.kolon(l.kol))}}
  anlik(k:string){const b=this.belge.get(k);return{id:k.split('/').pop(),exists:!!b,data:()=>b}}
  kolon(c:string){return{docs:[...this.belge.keys()].filter(k=>k.startsWith(c+'/')).map(k=>this.anlik(k))}}
  /** Sunucu bağlanınca saklı belgeleri dinler, sonra onda eksik ya da eski olanları yazar. */
  async esitle(h:Hat){await bekle(1800);for(const[k,b]of this.belge)if((!k||this.benim.has(k))&&(h.gorulen.get(k)??-1)<sira(b))try{await h.yolla(k||'oda',await this.kilitle(k,b));h.gorulen.set(k,sira(b))}catch{return}}
  async yaz(k:string,b:Belge){this.benim.add(k);this.al(k,b);const v=await this.kilitle(k,b),son=Date.now()+15000,den=new Set<Hat>();return new Promise<void>((r,x)=>{let bitti=false;const dene=()=>{if(bitti)return;if(Date.now()>son){bitti=true;return x(Error('Oda sunucusuna ulaşılamadı. İnternetini kontrol edip tekrar dene.'))}for(const h of this.hatlar)if(h.acik&&!den.has(h)){den.add(h);h.yolla(k||'oda',v).then(()=>{h.gorulen.set(k,Math.max(h.gorulen.get(k)??-1,sira(b)));bitti=true;r()},()=>den.delete(h))}setTimeout(dene,250)};dene()})}
  /** Odayı bulana kadar bekler. Bağlanan her sunucuya cevap için iki saniye tanır. */
  async bul(){const t0=Date.now();for(;;){const s=Date.now(),ac=this.hatlar.filter(h=>h.abone),dolu=ac.some(h=>s-h.abone>1200);if(this.belge.has('')&&dolu)return this.anlik('');if(ac.length>=Math.min(2,this.hatlar.length)&&ac.every(h=>s-h.abone>2500))return this.anlik('');if(s-t0>10000){if(!ac.length)throw Error('Oda sunucusuna ulaşılamadı. İnternetini kontrol edip tekrar dene.');return this.anlik('')}await bekle(150)}}
  kapat(){document.removeEventListener('visibilitychange',this.uyan);removeEventListener('online',this.uyan);this.hatlar.forEach(h=>h.kapat());this.dinle=[]}}

let acik:Oda|null=null,acan:Promise<Oda>|null=null;
const odaAl=(kod:string)=>{if(acik?.kod===kod&&acan)return acan;acik?.kapat();const o=acik=new Oda(kod);return acan=o.ac().then(()=>o,e=>{if(acik===o){acik=null;acan=null}throw e})};
const bol=(yol:string)=>{const[,kod,...k]=yol.split('/');return{kod,k:k.join('/')}};
const kaydol=(kod:string,l:Dinle,ilk:(o:Oda)=>any)=>{let bitti=false;void odaAl(kod).then(o=>{if(bitti)return;o.dinle.push(l);l.f(ilk(o))},()=>{});return()=>{bitti=true;if(acik)acik.dinle=acik.dinle.filter(x=>x!==l)}};
export const hatDb={
  doc:(yol:string)=>{const{kod,k}=bol(yol);return{get:async()=>(await odaAl(kod)).bul(),set:async(b:Belge)=>(await odaAl(kod)).yaz(k,b),onSnapshot:(f:(s:any)=>void)=>kaydol(kod,{yol:k,f},o=>o.anlik(k))}},
  collection:(yol:string)=>{const{kod,k}=bol(yol);return{onSnapshot:(f:(s:any)=>void)=>kaydol(kod,{kol:k,f},o=>o.kolon(k))}},
  kapat:()=>{acik?.kapat();acik=null;acan=null;try{localStorage.removeItem('nal-oda')}catch{}}};
export const sonOda=()=>{try{const s=JSON.parse(localStorage.getItem('nal-oda')??'null');return s?.belge?.durum==='oyun'&&Date.now()-s.belge.t<OMUR*1000&&JSON.parse(s.belge.veri).bitti===null?s.kod as string:''}catch{return''}};
