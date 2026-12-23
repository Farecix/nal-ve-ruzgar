// Oyunun bütün ayarları burada. Denge için önce bu dosyayı değiştir. Para birimi: sikke.
export const PARA='sikke',DUNYA='Yedirüzgâr';
export const AYAR={hedefPuan:100,baslangicPara:400,girisUcreti:12,araziRiski:25,merkezUcreti:560,merkezArtis:340,merkezGun:3,gecisUcreti:28,
  kasabaProje:340,projeUcreti:560,projePuan:8,ziyaretPuan:2,soruPuan:1,telgraf:38,guvercin:12,han:18,ismarla:22,erzakAdet:4,erzakFiyat:9,stokNormal:12,kitlikEtkisi:.045,hayvanEtkisi:.1,sat2el:.6,gemi:1350,posta:9,
  /** Tüccarın alış oranı: satış fiyatının yüzde kaçını sana öder */ satisTaban:.6,satisTavan:.9};
export type MalId='tahil'|'meyve'|'balik'|'odun'|'kahve'|'baharat'|'yun'|'demir'|'hali'|'ilac'|'ipek'|'saat';
export const MALLAR:Record<MalId,{ad:string;taban:number;renk:string}>={
  tahil:{ad:'Tahıl',taban:20,renk:'#c9a23c'},meyve:{ad:'Meyve',taban:33,renk:'#d9534f'},balik:{ad:'Balık',taban:37,renk:'#5fa8b8'},odun:{ad:'Odun',taban:54,renk:'#8a6238'},kahve:{ad:'Kahve',taban:63,renk:'#4f3222'},baharat:{ad:'Baharat',taban:86,renk:'#d2762a'},
  yun:{ad:'Yün',taban:88,renk:'#b9b2a0'},demir:{ad:'Demir',taban:112,renk:'#6c7378'},hali:{ad:'Halı',taban:152,renk:'#8f2f4a'},ilac:{ad:'İlaç',taban:184,renk:'#4d8f5e'},ipek:{ad:'İpek',taban:246,renk:'#a8558c'},saat:{ad:'Saat',taban:345,renk:'#b8953e'}};
/** Her bölge tek mevsimi yaşar. Mevsim, neyin bol neyin kıt olduğunu belirler. */
export type IklimId='col'|'orman'|'ilik'|'kar';
export const IKLIMLER:Record<IklimId,{ad:string;not:string;mal:Partial<Record<MalId,number>>;hayvan:number}>={
  col:{ad:'Bitmeyen yaz',not:'Meyve, baharat ve halı bol. Odun ve demir kıt.',mal:{meyve:.58,baharat:.68,hali:.78,tahil:.95,odun:1.5,demir:1.35,yun:1.15,balik:1.2},hayvan:1},
  orman:{ad:'Yağmur mevsimi',not:'Odun, kahve ve şifalı ot bol. Demir ve yün kıt.',mal:{odun:.5,kahve:.64,ilac:.74,ipek:.86,meyve:.85,demir:1.3,yun:1.3,hali:1.2,tahil:1.15},hayvan:1.05},
  ilik:{ad:'Bahar',not:'Tahıl ve ipek bol. Uçlardan gelen her şey satılır.',mal:{tahil:.7,ipek:.84,saat:.95,baharat:1.15,demir:1.05},hayvan:.95},
  kar:{ad:'Bitmeyen kış',not:'Demir, yün ve hayvan ucuz. Meyve, kahve ve baharat pahalı.',mal:{demir:.54,yun:.52,saat:.86,balik:.85,meyve:1.65,baharat:1.4,kahve:1.38,tahil:1.3,odun:1.25,ilac:1.15},hayvan:.72}};
export const MAL_IDLER=Object.keys(MALLAR) as MalId[];
export type AracId='ulak'|'araba'|'deve'|'okuz'|'balon';
export const ARACLAR:Record<AracId,{ad:string;yuk:number;hareket:number;fiyat:number;erzak:number;not:string}>={
  ulak:{ad:'Ulak atı',yuk:1,hareket:7,fiyat:345,erzak:1,not:'Hızlı. Karda gecelemek onu yavaşlatmaz'},
  araba:{ad:'At arabası',yuk:4,hareket:5,fiyat:560,erzak:1,not:'Dengeli'},
  deve:{ad:'Deve',yuk:3,hareket:4,fiyat:425,erzak:.5,not:'Çölde gecelemek onu yavaşlatmaz'},
  okuz:{ad:'Öküz arabası',yuk:9,hareket:3,fiyat:670,erzak:1,not:'Çok yük, yavaş. Yağmur ormanı onu yavaşlatmaz'},
  balon:{ad:'Balon',yuk:2,hareket:4,fiyat:1080,erzak:.5,not:'Tek başına dağları ve nehirleri aşar, rüzgâra bağlı'}};
export const ARAC_IDLER=Object.keys(ARACLAR) as AracId[];
export type DevletId='ard'|'tuz'|'kor'|'sel'|'saf';
/** Ülkeler. Şehirleri tek damgayla gezilir, birbirine mal yollar, aralarındaki yolu devriye tutar. yok: ülkenin tezgâhlarında bulunmayan mallar (yine de alırlar). */
export const DEVLETLER:Record<DevletId,{ad:string;renk:string;komsu:DevletId[];yok:MalId[]}>={
  ard:{ad:'Kızılkum Krallığı',renk:'#d0643f',komsu:['tuz','saf'],yok:['yun','odun']},tuz:{ad:'Tuzgöl Hanlığı',renk:'#e6c53f',komsu:['ard','kor'],yok:['demir','ipek']},kor:{ad:'Sarmaşık Beylikleri',renk:'#2f8f5a',komsu:['tuz','sel'],yok:['yun','hali']},
  sel:{ad:'Kışduvarı Cumhuriyeti',renk:'#5b86c4',komsu:['kor'],yok:['meyve','kahve','baharat']},saf:{ad:'Safran Ovaları',renk:'#c07a1f',komsu:['ard'],yok:['demir','yun']}};
export type SehirId='nal'|'kuz'|'ard'|'kum'|'tuz'|'kor'|'kar'|'sel'|'gok'|'ipe'|'saf'|'bah'|'keh'|'mer'|'inc'|'fen'|'sis'|'vad'|'cin'|'dor'|'zey'|'dik'|'yos'|'akb'|'kuy';
export type KiyafetId='tulum'|'gunluk'|'takim'|'yerel';
export const KIYAFETLER:Record<KiyafetId,{ad:string;fiyat:number;not:string}>={
  gunluk:{ad:'Yol ceketi',fiyat:0,not:'Pazar ve atölye şehirlerinde doğal durur'},tulum:{ad:'İş tulumu',fiyat:85,not:'Liman ve atölye şehirlerinde güven verir'},
  takim:{ad:'Dikimli takım',fiyat:215,not:'Borsa şehirlerinde kapı açar, pazarda zengin sanılırsın'},yerel:{ad:'Yerel kıyafet',fiyat:125,not:'Eski pazar şehirlerinde sıcak karşılanır'}};
export type Ortam='liman'|'borsa'|'pazar'|'atolye';
export const ORTAMLAR:Record<Ortam,{ad:string;uygun:KiyafetId[];ters:KiyafetId[]}>={
  liman:{ad:'Liman şehri',uygun:['tulum'],ters:['takim']},borsa:{ad:'Borsa şehri',uygun:['takim'],ters:['tulum']},
  pazar:{ad:'Pazar şehri',uygun:['yerel','gunluk'],ters:['takim']},atolye:{ad:'Atölye şehri',uygun:['tulum','gunluk'],ters:[]}};
type S={ad:string;/** Boşsa bağımsız */devlet:DevletId|null;ortam:Ortam;iklim:IklimId;telgraf?:1;/** Kasaba: küçük pazar, yalnız bu mallar satılır */kasaba?:MalId[];tanim:string;ucuz:MalId[];pahali:MalId[];hayvan:Partial<Record<AracId,number>>};
export const SEHIRLER:Record<SehirId,S>={
  nal:{ad:'Nalbur',devlet:'ard',ortam:'borsa',iklim:'col',telgraf:1,tanim:'Kızılkum’un başkenti. Borsa, sıcak bastırmadan çanla açılır.',ucuz:['saat','hali'],pahali:['ipek','odun','balik'],hayvan:{ulak:3,araba:5,deve:3,balon:1}},
  kuz:{ad:'Akrepkale',devlet:'ard',ortam:'atolye',iklim:'col',tanim:'Gündüz kapılar kapalı, gece herkes sokakta.',ucuz:['baharat','tahil'],pahali:['demir','ilac','yun'],hayvan:{deve:7,araba:3}},
  ard:{ad:'Hurmalı',devlet:'ard',ortam:'liman',iklim:'col',tanim:'Rıhtıma kadar inen hurma bahçeleri.',ucuz:['meyve','balik'],pahali:['demir','saat','odun'],hayvan:{araba:4,deve:3}},
  kum:{ad:'Kumrulu',devlet:'tuz',ortam:'atolye',iklim:'col',tanim:'Çölün kıyısında cam ustaları. Fırınlar gece de yanar.',ucuz:['hali','baharat'],pahali:['odun','ilac','tahil'],hayvan:{deve:7,ulak:2}},
  tuz:{ad:'Tuzkapı',devlet:'tuz',ortam:'liman',iklim:'col',telgraf:1,tanim:'Tuz tepeleri ve rüzgâr kuleleri. Yerin altındaki kara suyu kimse umursamaz.',ucuz:['kahve','balik'],pahali:['ipek','odun','yun'],hayvan:{deve:8,araba:2}},
  kor:{ad:'Göksaray',devlet:'kor',ortam:'pazar',iklim:'orman',tanim:'Dağın yağmur alan yüzü. Kitapçılar sokağının üstü hep örtülü.',ucuz:['ilac','odun'],pahali:['demir','hali','saat'],hayvan:{okuz:5,araba:4,ulak:2}},
  kar:{ad:'Sarmaşık',devlet:'kor',ortam:'atolye',iklim:'orman',telgraf:1,tanim:'Evler kazık üstünde, sokaklar kalas. Bıçkıhaneler hiç susmaz.',ucuz:['odun','kahve'],pahali:['demir','yun','tahil'],hayvan:{okuz:7,araba:4}},
  sel:{ad:'Selvikent',devlet:null,ortam:'borsa',iklim:'ilik',telgraf:1,tanim:'Yağmurla karın arasında, hiçbir bayrağa bağlı olmayan ılıman şehir. Herkes burada buluşur.',ucuz:['ipek','tahil'],pahali:['kahve','meyve','baharat'],hayvan:{araba:5,balon:2,ulak:3,okuz:2}},
  gok:{ad:'Körükhan',devlet:'sel',ortam:'atolye',iklim:'kar',tanim:'Dağın dibinde maden ve ocak şehri. Karı yalnız dumanı deler.',ucuz:['demir','saat'],pahali:['meyve','kahve','ilac'],hayvan:{ulak:6,araba:5,okuz:3}},
  ipe:{ad:'Buzkapı',devlet:'sel',ortam:'liman',iklim:'kar',telgraf:1,tanim:'Liman yılın her günü baltayla açılır.',ucuz:['yun','demir'],pahali:['meyve','baharat','odun'],hayvan:{ulak:6,araba:4,okuz:3}},
  saf:{ad:'Safranya',devlet:'saf',ortam:'pazar',iklim:'col',telgraf:1,tanim:'Baharat kokusu surların dışından duyulur.',ucuz:['baharat','meyve'],pahali:['demir','odun','ilac'],hayvan:{deve:5,araba:3,okuz:2}},
  bah:{ad:'Bahardere',devlet:'saf',ortam:'atolye',iklim:'col',tanim:'Nehrin kıyısında bir vaha. Karpuzlar suda soğur.',ucuz:['meyve','tahil'],pahali:['ipek','demir','yun'],hayvan:{deve:4,okuz:3,ulak:2}},
  keh:{ad:'Kehribar',devlet:null,ortam:'liman',iklim:'orman',tanim:'Çamların ağladığı kıyı. Reçine, kereste ve sis.',ucuz:['odun','kahve'],pahali:['saat','yun','tahil'],hayvan:{okuz:5,araba:3}},
  mer:{ad:'Mercan',devlet:null,ortam:'borsa',iklim:'orman',telgraf:1,tanim:'Her bayraktan yelkenli, her dilden pazarlık.',ucuz:['ipek','ilac'],pahali:['demir','tahil','yun'],hayvan:{araba:3,okuz:3,balon:1}},
  inc:{ad:'Martılı',devlet:null,ortam:'liman',iklim:'ilik',kasaba:['balik','tahil','yun'],tanim:'Kırk hane, yetmiş tekne. Martılar nüfusa sayılmıyor.',ucuz:['balik','yun'],pahali:['meyve','odun','kahve'],hayvan:{ulak:1}},
  fen:{ad:'Fenerburnu',devlet:null,ortam:'liman',iklim:'kar',kasaba:['balik','yun','demir'],tanim:'Doğu denizinin son feneri. Ötesi haritada yok.',ucuz:['balik'],pahali:['meyve','kahve','odun'],hayvan:{ulak:1}},
  sis:{ad:'Sisli',devlet:null,ortam:'liman',iklim:'orman',kasaba:['balik','odun','ilac'],tanim:'Sisi bol, soranı az bir balıkçı kasabası. Bayraksız tekneler buraya bağlar.',ucuz:['balik','ilac'],pahali:['tahil','saat','hali'],hayvan:{okuz:1}},
  vad:{ad:'Taşpınar',devlet:'tuz',ortam:'pazar',iklim:'col',tanim:'Çölün altından çıkan soğuk su, beş kervan yolunu buraya bağlar.',ucuz:['kahve','hali'],pahali:['ipek','demir','saat'],hayvan:{deve:6,ulak:2,araba:2}},
  cin:{ad:'Çınaraltı',devlet:'kor',ortam:'borsa',iklim:'orman',telgraf:1,tanim:'Pazarlıklar bin yıllık çınarın gölgesinde bağlanır, sözleşmeler kabuğuna kazınır.',ucuz:['ipek','ilac'],pahali:['demir','baharat','yun'],hayvan:{okuz:4,araba:3}},
  dor:{ad:'Dorukkale',devlet:'sel',ortam:'atolye',iklim:'kar',tanim:'Geçidi tutan kale. Demirciler nöbet değişimine göre çalışır.',ucuz:['demir','yun'],pahali:['ilac','tahil','ipek'],hayvan:{ulak:5,araba:4,okuz:2}},
  zey:{ad:'Zeytinli',devlet:'saf',ortam:'liman',iklim:'col',tanim:'Değirmen taşı gece gündüz döner. Rıhtım yağdan kaygandır.',ucuz:['meyve','balik'],pahali:['odun','saat','demir'],hayvan:{deve:3,okuz:3,araba:2}},
  dik:{ad:'Dikenli',devlet:null,ortam:'pazar',iklim:'col',kasaba:['tahil','meyve','baharat'],tanim:'Bir kuyu, bir hurmalık, on iki ev. İki krallığın arasında, ikisine de vergi vermiyor.',ucuz:['meyve'],pahali:['balik','yun','demir'],hayvan:{deve:2}},
  yos:{ad:'Yosunlu',devlet:null,ortam:'liman',iklim:'orman',kasaba:['balik','odun','kahve'],tanim:'Kayıklar evlerin altına bağlı. Yağmur dinince şarkı başlar.',ucuz:['balik','odun'],pahali:['tahil','demir','hali'],hayvan:{okuz:1}},
  akb:{ad:'Akbuz',devlet:null,ortam:'liman',iklim:'kar',kasaba:['balik','yun'],tanim:'Buzun üstünde balık, balığın üstünde buz.',ucuz:['balik','yun'],pahali:['meyve','odun','tahil'],hayvan:{ulak:1}},
  kuy:{ad:'Kuytu',devlet:null,ortam:'liman',iklim:'kar',kasaba:['balik','demir','ilac'],tanim:'Haritacıların hep unuttuğu koy. Halkı bundan memnun.',ucuz:['demir','balik'],pahali:['saat','baharat','tahil'],hayvan:{araba:1}}};
export const SEHIR_IDLER=Object.keys(SEHIRLER) as SehirId[];
/** Biletle binilen düzenli gemi hatları. Kendi gemisi olan her limandan her limana gider. */
export const HATLAR:[SehirId,SehirId][]=[['ard','saf'],['saf','tuz'],['tuz','mer'],['saf','mer'],['mer','sel'],['mer','keh'],['keh','sis'],['mer','sis'],['mer','inc'],['inc','sel'],['inc','fen'],['fen','ipe'],['sis','inc'],['sis','fen'],['yos','mer'],['akb','ipe'],['akb','fen'],['kuy','sis'],['kuy','fen'],['zey','keh'],['zey','mer']];
export type KitapId='pazarlik'|'yildiz'|'nalbant'|'borsa';
export const KITAPLAR:Record<KitapId,{ad:string;beceri:'konusma'|'surus'|'bakim'|'piyasa';fiyat:number;not:string}>={
  pazarlik:{ad:'Pazarlık Sanatı',beceri:'konusma',fiyat:145,not:'Pazarlık ihtimali +%10'},yildiz:{ad:'Yıldızla Yol Bulmak',beceri:'surus',fiyat:120,not:'Arazi riski -8 puan'},
  nalbant:{ad:'Nalbantın El Kitabı',beceri:'bakim',fiyat:95,not:'Hayvanlar %20 az yorulur'},borsa:{ad:'Yalanın Yüzü',beceri:'piyasa',fiyat:165,not:'Dedikoducunun tavrını okursun'}};
export const KITAP_IDLER=Object.keys(KITAPLAR) as KitapId[];
export const BECERI_AD={konusma:'Konuşma',surus:'Sürüş',bakim:'Hayvan bakımı',piyasa:'Piyasa bilgisi'} as const;
/** Karanlık nam: yol kesenler ve korsanlar arasında tanınırlık. Haraç ödedikçe ve iş tuttukça artar, zorluk çıkardıkça azalır. */
export const NAMLAR:[number,string][]=[[10,'Seni tanımıyorlar'],[25,'Yüzünü hatırlıyorlar'],[45,'Uzaktan selam veriyorlar'],[70,'Sofralarında yerin var'],[101,'Onlardan sayılıyorsun']];
export const HUYLAR={tatlidil:{ad:'Tatlı dilli',not:'Pazarlık +%5',iyi:1},izci:{ad:'İzci',not:'Arazi riski -8 puan',iyi:1},seyis:{ad:'Seyis',not:'Hayvanlar %25 az yorulur',iyi:1},hesapci:{ad:'Hesapçı',not:'Şehre girişte ücret ödemezsin',iyi:1},
  obur:{ad:'Obur',not:'Günde 1 erzak fazla yer',iyi:0},aksi:{ad:'Aksi',not:'Pazarlık -%5',iyi:0},pasakli:{ad:'Pasaklı',not:'Yolda üstün iki kat kirlenir',iyi:0},pahali:{ad:'Eli açık',not:'İki kat ücret ister',iyi:0}} as const;
export type HuyId=keyof typeof HUYLAR;
export const PROJELER:Record<Ortam,string>={liman:'Deniz feneri',borsa:'Halk kütüphanesi',pazar:'Su kuyusu',atolye:'Çırak okulu'};
/** Geceyi geçirdiğin yer ertesi günkü hamleni belirler. Kervanın yalnız uygun hayvandan oluşuyorsa kayıp olmaz. */
export const ZEMIN:Record<string,{ad:string;hamle:number;uygun?:AracId}>={o:{ad:'Çayır',hamle:-1},b:{ad:'Bozkır',hamle:-1},a:{ad:'Yağmur ormanı',hamle:-2,uygun:'okuz'},c:{ad:'Çöl',hamle:-2,uygun:'deve'},k:{ad:'Kar',hamle:-2,uygun:'ulak'},t:{ad:'Taşlık',hamle:-3},d:{ad:'Dağ',hamle:-3},n:{ad:'Nehir kıyısı',hamle:-2}};
export type Zorluk=0|1|2;export const ZORLUKLAR:{ad:string;not:string}[]=[{ad:'Kolay',not:'Rakipler ağırkanlı, kötü karar verir ve sana bulaşmaz.'},{ad:'Orta',not:'Rakipler işini bilir, kızdırırsan karşılık verir.'},{ad:'Zor',not:'Rakipler fiyatları takip eder, birleşir ve öne geçeni hedef alır.'}];
export const YZ_ADLAR=['Edric Vale','Maren Holt','Osric Thorne','Isolde Marrow','Cassian Reed','Brynn Aldous','Tobias Finch','Livia Corvin','Ravel Moreau','Ingrid Solheim','Dorian Vex','Petra Lindqvist','Matteo Serra','Anouk Delorme','Silas Crowe','Yara Quill','Bram Oakes','Selene Duarte','Kaspar Wolde','Odile Fontane','Rurik Hale','Nadia Voss','Finnian Grey','Oriana Belmonte'];
export const NADIRLER:{ad:string;hikaye:string;deger:number}[]=[
  {ad:'Sedef kakma kutu',hikaye:'Kapağında yedi rüzgârın yedisi de var.',deger:175},{ad:'Kaptan Mirza’nın pusulası',hikaye:'İğnesi hep batıyı gösteriyor. Satana göre bu bir özellik.',deger:330},{ad:'Eski kral mührü',hikaye:'Ardıç tahtının kayıp mührü olduğu söyleniyor.',deger:540},
  {ad:'Gümüş at nalı',hikaye:'Yarış kazanmış bir attan kalma.',deger:145},{ad:'El yazması yıldız haritası',hikaye:'Bir yıldız fazla çizilmiş.',deger:415},{ad:'Mercan kolye',hikaye:'Derin sudan çıktığı için rengi böyleymiş.',deger:235},
  {ad:'Körük ustasının hançeri',hikaye:'Kabzasında bir imza var, okunmuyor.',deger:350},{ad:'Müzikli saat',hikaye:'Saat başı bilinmeyen bir şarkı çalıyor.',deger:640},{ad:'Kehribar içinde arı',hikaye:'Arı üç yüz yaşındaymış.',deger:285},{ad:'Tuzgöl halısı parçası',hikaye:'Kalanı bir sarayda duruyormuş.',deger:225}];
