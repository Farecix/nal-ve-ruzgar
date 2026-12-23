// Oyunun bütün ayarları burada. Denge için önce bu dosyayı değiştir.
export const AYAR={hedefPuan:100,baslangicKredi:1000,girisUcreti:20,araziRiski:25,merkezUcreti:600,merkezArtis:300,merkezGun:3,gecisUcreti:25,
  projeUcreti:500,projePuan:8,ziyaretPuan:2,soruPuan:1,telgraf:25,guvercin:8,otel:20,soylenti:10,erzakFiyat:3,stokNormal:12,kitlikEtkisi:.045,hayvanEtkisi:.1,satisOrani:.94,sat2el:.7};
export type MalId='cay'|'kahve'|'baharat'|'cam'|'hali'|'ilac'|'ipek'|'saat';
export const MALLAR:Record<MalId,{ad:string;taban:number;renk:string}>={
  cay:{ad:'Çay',taban:34,renk:'#5d8a4a'},kahve:{ad:'Kahve',taban:42,renk:'#7a4a2b'},baharat:{ad:'Baharat',taban:56,renk:'#d2762a'},cam:{ad:'Cam',taban:62,renk:'#5fa8a6'},
  hali:{ad:'Halı',taban:92,renk:'#a53a35'},ilac:{ad:'İlaç',taban:110,renk:'#4d7fae'},ipek:{ad:'İpek',taban:132,renk:'#a8558c'},saat:{ad:'Saat',taban:170,renk:'#b8953e'}};
export const MAL_IDLER=Object.keys(MALLAR) as MalId[];
export type AracId='ulak'|'araba'|'deve'|'okuz'|'balon';
export const ARACLAR:Record<AracId,{ad:string;yuk:number;hareket:number;fiyat:number;erzak:number;not:string}>={
  ulak:{ad:'Ulak atı',yuk:1,hareket:7,fiyat:280,erzak:1,not:'Hızlı, az yük'},
  araba:{ad:'At arabası',yuk:4,hareket:5,fiyat:480,erzak:1,not:'Dengeli'},
  deve:{ad:'Deve',yuk:3,hareket:4,fiyat:340,erzak:.5,not:'Yalnız develerle arazi yol gibi geçilir'},
  okuz:{ad:'Öküz arabası',yuk:9,hareket:3,fiyat:520,erzak:1,not:'Çok yük, yavaş'},
  balon:{ad:'Balon',yuk:2,hareket:4,fiyat:850,erzak:.5,not:'Tek başına dağları aşar, rüzgâra bağlı'}};
export const ARAC_IDLER=Object.keys(ARACLAR) as AracId[];
export type SehirId='ist'|'tbs'|'bak'|'bgt'|'dub'|'thr'|'smk'|'ksg'|'alm'|'krc'|'del'|'bom'|'bkk'|'sin'|'xia'|'sha';
export type KiyafetId='tulum'|'gunluk'|'takim'|'yerel';
export const KIYAFETLER:Record<KiyafetId,{ad:string;fiyat:number;not:string}>={
  gunluk:{ad:'Yol ceketi',fiyat:0,not:'Han ve pazar şehirlerinde doğal durur'},tulum:{ad:'İş tulumu',fiyat:60,not:'Liman ve atölye şehirlerinde güven verir'},
  takim:{ad:'Dikimli takım',fiyat:140,not:'Borsa şehirlerinde kapı açar, pazarda fiyat yükseltir'},yerel:{ad:'Yerel kıyafet',fiyat:90,not:'Eski pazar şehirlerinde sıcak karşılanır'}};
export type Ortam='liman'|'borsa'|'pazar'|'atolye';
export const ORTAMLAR:Record<Ortam,{ad:string;uygun:KiyafetId[];ters:KiyafetId[]}>={
  liman:{ad:'Liman şehri',uygun:['tulum'],ters:['takim']},borsa:{ad:'Borsa şehri',uygun:['takim'],ters:['tulum']},
  pazar:{ad:'Pazar şehri',uygun:['yerel','gunluk'],ters:['takim']},atolye:{ad:'Atölye şehri',uygun:['tulum','gunluk'],ters:[]}};
type S={ad:string;ortam:Ortam;telgraf?:1;tanim:string;fiyat:number[];hayvan:Partial<Record<AracId,number>>};
//                                         çay kahve baharat cam halı ilaç ipek saat  (1 = normal fiyat)
export const SEHIRLER:Record<SehirId,S>={
  ist:{ad:'İstanbul',ortam:'borsa',telgraf:1,tanim:'Yelkenliler Boğaz’da sıra bekler, borsa gaz lambasıyla açılır.',fiyat:[1.45,1.2,1.45,.85,1.25,.8,1.5,.75],hayvan:{ulak:3,araba:5,balon:2}},
  tbs:{ad:'Tiflis',ortam:'atolye',tanim:'Ahşap balkonlu atölyeler. Camı burada üflerler.',fiyat:[1.3,1.3,1.3,.55,1,1.15,1.35,1.15],hayvan:{ulak:4,araba:4}},
  bak:{ad:'Bakü',ortam:'liman',tanim:'Rüzgâr kuleleri hiç durmaz. Yerin altındaki kara suyu kimse umursamaz.',fiyat:[1.2,1.3,1.15,.8,.65,1.25,1.25,1.2],hayvan:{ulak:3,araba:4,deve:2,balon:1}},
  bgt:{ad:'Bağdat',ortam:'pazar',telgraf:1,tanim:'Kitapçılar sokağı gece yarısına kadar açık.',fiyat:[1.3,.9,.9,1.15,.8,.7,1.25,1.3],hayvan:{ulak:2,deve:6,araba:3}},
  dub:{ad:'Dubai',ortam:'liman',telgraf:1,tanim:'Taş rüzgâr kuleleri ve inci tekneleriyle dolu bir liman.',fiyat:[1.25,.65,1.05,1.3,1.15,1.35,1.35,1.2],hayvan:{deve:7,ulak:2}},
  thr:{ad:'Tahran',ortam:'pazar',telgraf:1,tanim:'Halıcılar çarşısı bir mahalle büyüklüğünde.',fiyat:[1.1,1.3,.9,1.1,.55,1.05,1.15,1.3],hayvan:{araba:4,deve:4,ulak:2}},
  smk:{ad:'Semerkant',ortam:'pazar',tanim:'Mavi kubbelerin altında herkes bir şey satar.',fiyat:[1,1.35,1.1,1.2,.65,1.3,.9,1.35],hayvan:{deve:7,ulak:4,araba:2}},
  ksg:{ad:'Kaşgar',ortam:'pazar',tanim:'Dağların dibindeki en büyük hayvan pazarı.',fiyat:[.85,1.4,1.15,1.35,.85,1.4,.8,1.4],hayvan:{deve:8,ulak:5,okuz:3}},
  alm:{ad:'Almatı',ortam:'atolye',tanim:'Elma bahçeleri ve bozkırın en hızlı atları.',fiyat:[1.05,1.35,1.35,1.1,.95,1,1.1,1.05],hayvan:{ulak:7,araba:4,balon:1}},
  krc:{ad:'Karaçi',ortam:'liman',tanim:'Pamuk balyaları, tuz ve bitmeyen iskele gürültüsü.',fiyat:[1,1.05,.7,1.25,.95,1.2,1.2,1.3],hayvan:{deve:5,okuz:4,araba:2}},
  del:{ad:'Delhi',ortam:'pazar',telgraf:1,tanim:'Baharat kokusu surların dışından duyulur.',fiyat:[.7,1.2,.6,1.2,1.05,.85,1,1.25],hayvan:{okuz:7,araba:3,ulak:2}},
  bom:{ad:'Mumbai',ortam:'borsa',telgraf:1,tanim:'Pamuk borsası çanla açılır, çanla kapanır.',fiyat:[.75,.8,.65,1.15,1.2,.75,1.1,1.1],hayvan:{okuz:5,araba:4,balon:1}},
  bkk:{ad:'Bangkok',ortam:'pazar',tanim:'Kanallar cadde, kayıklar dükkân.',fiyat:[.85,.75,.75,1.35,1.35,1.2,.95,1.3],hayvan:{okuz:6,araba:2}},
  sin:{ad:'Singapur',ortam:'liman',telgraf:1,tanim:'Her bayraktan yelkenli, her dilden pazarlık.',fiyat:[.95,.65,.7,1.2,1.4,1.15,1.15,1.05],hayvan:{araba:3,okuz:3,balon:2}},
  xia:{ad:'Xi’an',ortam:'atolye',telgraf:1,tanim:'Yolun öbür ucu. Dokuma tezgâhları sabahı bekler.',fiyat:[.6,1.4,1.3,1.25,1.35,1.05,.55,1.2],hayvan:{deve:4,okuz:4,araba:3}},
  sha:{ad:'Şanghay',ortam:'borsa',telgraf:1,tanim:'Rıhtımda saat kuleleri birbiriyle yarışır.',fiyat:[.65,1.25,1.2,.95,1.45,.95,.65,.7],hayvan:{araba:5,ulak:2,balon:2}}};
export const SEHIR_IDLER=Object.keys(SEHIRLER) as SehirId[];
export const SEFERLER:{tur:'gemi'|'tren';a:SehirId;b:SehirId;gun:number;ucret:number}[]=[
  {tur:'gemi',a:'dub',b:'krc',gun:1,ucret:60},{tur:'gemi',a:'krc',b:'bom',gun:1,ucret:50},{tur:'gemi',a:'dub',b:'bom',gun:2,ucret:85},{tur:'gemi',a:'bom',b:'sin',gun:3,ucret:130},
  {tur:'gemi',a:'sin',b:'bkk',gun:1,ucret:60},{tur:'gemi',a:'sin',b:'sha',gun:3,ucret:130},{tur:'gemi',a:'bkk',b:'sha',gun:3,ucret:120},
  {tur:'tren',a:'ist',b:'bgt',gun:1,ucret:150},{tur:'tren',a:'del',b:'bom',gun:1,ucret:120},{tur:'tren',a:'xia',b:'sha',gun:1,ucret:130}];
export type KitapId='pazarlik'|'yildiz'|'nalbant'|'borsa';
export const KITAPLAR:Record<KitapId,{ad:string;beceri:'konusma'|'surus'|'bakim'|'piyasa';fiyat:number;not:string}>={
  pazarlik:{ad:'Pazarlık Sanatı',beceri:'konusma',fiyat:90,not:'Pazarlık ihtimali +%10'},yildiz:{ad:'Yıldızla Yol Bulmak',beceri:'surus',fiyat:80,not:'Arazi riski -8 puan'},
  nalbant:{ad:'Nalbantın El Kitabı',beceri:'bakim',fiyat:70,not:'Hayvanlar %20 az yorulur'},borsa:{ad:'Borsacının Defteri',beceri:'piyasa',fiyat:100,not:'Söylentinin güvenilirliğini sezersin'}};
export const KITAP_IDLER=Object.keys(KITAPLAR) as KitapId[];
export const BECERI_AD={konusma:'Konuşma',surus:'Sürüş',bakim:'Hayvan bakımı',piyasa:'Piyasa bilgisi'} as const;
export const HUYLAR={tatlidil:{ad:'Tatlı dilli',not:'Pazarlık +%5',iyi:1},izci:{ad:'İzci',not:'Arazi riski -8 puan',iyi:1},seyis:{ad:'Seyis',not:'Hayvanlar %25 az yorulur',iyi:1},hesapci:{ad:'Hesapçı',not:'Giriş ücreti yarı yarıya',iyi:1},
  obur:{ad:'Obur',not:'Günde 1 erzak fazla yer',iyi:0},aksi:{ad:'Aksi',not:'Pazarlık -%5',iyi:0},pasakli:{ad:'Pasaklı',not:'Yolda üstün iki kat kirlenir',iyi:0},pahali:{ad:'Eli açık',not:'Günde 4 kredi fazla harcar',iyi:0}} as const;
export type HuyId=keyof typeof HUYLAR;
export const PROJELER:Partial<Record<Ortam,string>>&Record<Ortam,string>={liman:'Deniz feneri',borsa:'Halk kütüphanesi',pazar:'Su kuyusu',atolye:'Çırak okulu'};
