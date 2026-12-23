// Oyunun bütün ayarları burada. Denge için önce bu dosyayı değiştir. Para birimi: sikke.
export const PARA='sikke',DUNYA='Yedirüzgâr';
export const AYAR={hedefPuan:100,baslangicPara:40,girisUcreti:1,araziRiski:25,merkezUcreti:55,merkezArtis:35,merkezGun:3,gecisUcreti:3,
  projeUcreti:55,projePuan:8,ziyaretPuan:2,soruPuan:1,telgraf:4,guvercin:1,han:2,ismarla:2,erzakAdet:4,erzakFiyat:1,stokNormal:12,kitlikEtkisi:.045,hayvanEtkisi:.1,sat2el:.6,gemi:130,posta:1,
  /** Tüccarın alış oranı: satış fiyatının yüzde kaçını sana öder */ satisTaban:.6,satisTavan:.9};
export type MalId='tahil'|'cay'|'kahve'|'baharat'|'cam'|'demir'|'hali'|'ilac'|'ipek'|'saat';
export const MALLAR:Record<MalId,{ad:string;taban:number;renk:string}>={
  tahil:{ad:'Tahıl',taban:3.4,renk:'#c9a23c'},cay:{ad:'Çay',taban:4.6,renk:'#5d8a4a'},kahve:{ad:'Kahve',taban:6,renk:'#7a4a2b'},baharat:{ad:'Baharat',taban:8.2,renk:'#d2762a'},cam:{ad:'Cam',taban:9.4,renk:'#5fa8a6'},
  demir:{ad:'Demir',taban:11,renk:'#6c7378'},hali:{ad:'Halı',taban:14.5,renk:'#a53a35'},ilac:{ad:'İlaç',taban:17,renk:'#4d7fae'},ipek:{ad:'İpek',taban:22,renk:'#a8558c'},saat:{ad:'Saat',taban:29,renk:'#b8953e'}};
export const MAL_IDLER=Object.keys(MALLAR) as MalId[];
export type AracId='ulak'|'araba'|'deve'|'okuz'|'balon';
export const ARACLAR:Record<AracId,{ad:string;yuk:number;hareket:number;fiyat:number;erzak:number;not:string}>={
  ulak:{ad:'Ulak atı',yuk:1,hareket:7,fiyat:34,erzak:1,not:'Hızlı, az yük'},
  araba:{ad:'At arabası',yuk:4,hareket:5,fiyat:58,erzak:1,not:'Dengeli'},
  deve:{ad:'Deve',yuk:3,hareket:4,fiyat:42,erzak:.5,not:'Çölde gecelemek onu yavaşlatmaz'},
  okuz:{ad:'Öküz arabası',yuk:9,hareket:3,fiyat:66,erzak:1,not:'Çok yük, yavaş'},
  balon:{ad:'Balon',yuk:2,hareket:4,fiyat:105,erzak:.5,not:'Tek başına dağları ve nehirleri aşar, rüzgâra bağlı'}};
export const ARAC_IDLER=Object.keys(ARACLAR) as AracId[];
export type DevletId='ard'|'tuz'|'kor'|'sel'|'saf'|'mer';
export const DEVLETLER:Record<DevletId,{ad:string;renk:string;komsu:DevletId[]}>={
  ard:{ad:'Ardıç Krallığı',renk:'#7fa06a',komsu:['tuz','saf']},tuz:{ad:'Tuzgöl Hanlığı',renk:'#dba95c',komsu:['ard','kor']},kor:{ad:'Körük Beylikleri',renk:'#a98a7d',komsu:['tuz','sel']},
  sel:{ad:'Selvi Cumhuriyeti',renk:'#6fae9b',komsu:['kor','mer']},saf:{ad:'Safran Ovaları',renk:'#d9c55f',komsu:['ard','mer']},mer:{ad:'Mercan Birliği',renk:'#d98d79',komsu:['sel','saf']}};
export type SehirId='nal'|'kuz'|'ard'|'kum'|'tuz'|'kor'|'kar'|'sel'|'gok'|'ipe'|'saf'|'bah'|'keh'|'mer'|'inc'|'fen'|'sis';
export type KiyafetId='tulum'|'gunluk'|'takim'|'yerel';
export const KIYAFETLER:Record<KiyafetId,{ad:string;fiyat:number;not:string}>={
  gunluk:{ad:'Yol ceketi',fiyat:0,not:'Pazar ve atölye şehirlerinde doğal durur'},tulum:{ad:'İş tulumu',fiyat:8,not:'Liman ve atölye şehirlerinde güven verir'},
  takim:{ad:'Dikimli takım',fiyat:20,not:'Borsa şehirlerinde kapı açar, pazarda zengin sanılırsın'},yerel:{ad:'Yerel kıyafet',fiyat:12,not:'Eski pazar şehirlerinde sıcak karşılanır'}};
export type Ortam='liman'|'borsa'|'pazar'|'atolye';
export const ORTAMLAR:Record<Ortam,{ad:string;uygun:KiyafetId[];ters:KiyafetId[]}>={
  liman:{ad:'Liman şehri',uygun:['tulum'],ters:['takim']},borsa:{ad:'Borsa şehri',uygun:['takim'],ters:['tulum']},
  pazar:{ad:'Pazar şehri',uygun:['yerel','gunluk'],ters:['takim']},atolye:{ad:'Atölye şehri',uygun:['tulum','gunluk'],ters:[]}};
type S={ad:string;devlet:DevletId;ortam:Ortam;telgraf?:1;tanim:string;ucuz:MalId[];pahali:MalId[];hayvan:Partial<Record<AracId,number>>};
export const SEHIRLER:Record<SehirId,S>={
  nal:{ad:'Nalbur',devlet:'ard',ortam:'borsa',telgraf:1,tanim:'Ardıç Krallığı’nın başkenti. Borsa her sabah çanla açılır.',ucuz:['saat','ilac'],pahali:['ipek','baharat','cay'],hayvan:{ulak:3,araba:5,balon:1}},
  kuz:{ad:'Kuzgunkale',devlet:'ard',ortam:'atolye',tanim:'Kalın duvarlar, kısa yazlar. Nalbantların şehri.',ucuz:['demir','tahil'],pahali:['kahve','hali','ilac'],hayvan:{ulak:6,araba:4}},
  ard:{ad:'Ardıçlı',devlet:'ard',ortam:'liman',tanim:'Tuzlanmış balık ve kereste kokan bir batı limanı.',ucuz:['tahil','cam'],pahali:['cay','saat','baharat'],hayvan:{araba:4,okuz:3}},
  kum:{ad:'Kumrulu',devlet:'tuz',ortam:'atolye',tanim:'Çölün kıyısında cam ustaları. Fırınlar gece de yanar.',ucuz:['cam','hali'],pahali:['tahil','demir','ilac'],hayvan:{deve:7,ulak:2}},
  tuz:{ad:'Tuzkapı',devlet:'tuz',ortam:'liman',telgraf:1,tanim:'Tuz tepeleri ve rüzgâr kuleleri. Yerin altındaki kara suyu kimse umursamaz.',ucuz:['kahve','hali'],pahali:['ipek','cam','tahil'],hayvan:{deve:8,araba:2}},
  kor:{ad:'Körükhan',devlet:'kor',ortam:'atolye',tanim:'Dağ geçidinin bekçisi. Çekiç sesi hiç susmaz.',ucuz:['demir','saat'],pahali:['kahve','cay','ipek'],hayvan:{ulak:4,araba:4,deve:3}},
  kar:{ad:'Kartalca',devlet:'kor',ortam:'pazar',telgraf:1,tanim:'Yolların düğümlendiği hayvan pazarı.',ucuz:['tahil','hali'],pahali:['cam','baharat','saat'],hayvan:{okuz:5,araba:5,ulak:4,deve:3}},
  sel:{ad:'Selvikent',devlet:'sel',ortam:'borsa',telgraf:1,tanim:'Geniş caddeler, uzun sözleşmeler, kısa selamlar.',ucuz:['ilac','cam'],pahali:['kahve','demir','hali'],hayvan:{araba:5,balon:2,ulak:2}},
  gok:{ad:'Göksaray',devlet:'sel',ortam:'pazar',tanim:'Kitapçılar sokağı gece yarısına kadar açık.',ucuz:['cay','ilac'],pahali:['demir','baharat','saat'],hayvan:{ulak:4,araba:3}},
  ipe:{ad:'İpekçe',devlet:'sel',ortam:'liman',telgraf:1,tanim:'Dokuma tezgâhları sabahı bekler, gemiler ipeği.',ucuz:['ipek','cay'],pahali:['saat','kahve','cam'],hayvan:{araba:3,okuz:3}},
  saf:{ad:'Safranya',devlet:'saf',ortam:'pazar',telgraf:1,tanim:'Baharat kokusu surların dışından duyulur.',ucuz:['baharat','tahil'],pahali:['saat','demir','ilac'],hayvan:{okuz:6,araba:3,deve:2}},
  bah:{ad:'Bahardere',devlet:'saf',ortam:'atolye',tanim:'Nehir kıyısında değirmenler, meyve bahçeleri.',ucuz:['tahil','cay'],pahali:['cam','ipek','demir'],hayvan:{okuz:6,ulak:2}},
  keh:{ad:'Kehribar',devlet:'saf',ortam:'liman',tanim:'Kızıl kumların bittiği yerde sarı taş evler.',ucuz:['kahve','baharat'],pahali:['ilac','ipek','tahil'],hayvan:{deve:6,araba:2}},
  mer:{ad:'Mercan',devlet:'mer',ortam:'borsa',telgraf:1,tanim:'Her bayraktan yelkenli, her dilden pazarlık.',ucuz:['kahve','ipek'],pahali:['demir','tahil','hali'],hayvan:{araba:2,okuz:2,balon:1}},
  inc:{ad:'İncirada',devlet:'mer',ortam:'pazar',tanim:'Balıkçılar öğleden sonra tüccar olur.',ucuz:['cay','baharat'],pahali:['cam','ilac','tahil'],hayvan:{okuz:3,ulak:1}},
  fen:{ad:'Fenerburnu',devlet:'mer',ortam:'liman',tanim:'Doğu denizinin son feneri. Ötesi haritada yok.',ucuz:['baharat','ipek'],pahali:['demir','hali','saat'],hayvan:{araba:2,okuz:2}},
  sis:{ad:'Sisli',devlet:'mer',ortam:'pazar',tanim:'Sisi bol, soranı az bir ada. Her şey bulunur.',ucuz:['ilac','saat'],pahali:['tahil','kahve','baharat'],hayvan:{ulak:2,okuz:2}}};
export const SEHIR_IDLER=Object.keys(SEHIRLER) as SehirId[];
/** Biletle binilen düzenli gemi hatları. Kendi gemisi olan her limandan her limana gider. */
export const HATLAR:[SehirId,SehirId][]=[['ard','saf'],['saf','tuz'],['tuz','mer'],['saf','mer'],['mer','sel'],['mer','keh'],['keh','sis'],['mer','sis'],['mer','inc'],['inc','sel'],['inc','fen'],['fen','ipe'],['sis','inc'],['sis','fen']];
export type KitapId='pazarlik'|'yildiz'|'nalbant'|'borsa';
export const KITAPLAR:Record<KitapId,{ad:string;beceri:'konusma'|'surus'|'bakim'|'piyasa';fiyat:number;not:string}>={
  pazarlik:{ad:'Pazarlık Sanatı',beceri:'konusma',fiyat:14,not:'Pazarlık ihtimali +%10'},yildiz:{ad:'Yıldızla Yol Bulmak',beceri:'surus',fiyat:12,not:'Arazi riski -8 puan'},
  nalbant:{ad:'Nalbantın El Kitabı',beceri:'bakim',fiyat:10,not:'Hayvanlar %20 az yorulur'},borsa:{ad:'Yalanın Yüzü',beceri:'piyasa',fiyat:16,not:'Dedikoducunun tavrını okursun'}};
export const KITAP_IDLER=Object.keys(KITAPLAR) as KitapId[];
export const BECERI_AD={konusma:'Konuşma',surus:'Sürüş',bakim:'Hayvan bakımı',piyasa:'Piyasa bilgisi'} as const;
export const HUYLAR={tatlidil:{ad:'Tatlı dilli',not:'Pazarlık +%5',iyi:1},izci:{ad:'İzci',not:'Arazi riski -8 puan',iyi:1},seyis:{ad:'Seyis',not:'Hayvanlar %25 az yorulur',iyi:1},hesapci:{ad:'Hesapçı',not:'Şehre girişte ücret ödemezsin',iyi:1},
  obur:{ad:'Obur',not:'Günde 1 erzak fazla yer',iyi:0},aksi:{ad:'Aksi',not:'Pazarlık -%5',iyi:0},pasakli:{ad:'Pasaklı',not:'Yolda üstün iki kat kirlenir',iyi:0},pahali:{ad:'Eli açık',not:'İki kat ücret ister',iyi:0}} as const;
export type HuyId=keyof typeof HUYLAR;
export const PROJELER:Record<Ortam,string>={liman:'Deniz feneri',borsa:'Halk kütüphanesi',pazar:'Su kuyusu',atolye:'Çırak okulu'};
/** Geceyi geçirdiğin yer ertesi günkü hamleni belirler */
export const ZEMIN:Record<string,{ad:string;hamle:number}>={o:{ad:'Ova',hamle:-1},b:{ad:'Bozkır',hamle:-1},a:{ad:'Orman',hamle:-2},c:{ad:'Çöl',hamle:-3},t:{ad:'Taşlık',hamle:-3},d:{ad:'Dağ',hamle:-3},n:{ad:'Nehir kıyısı',hamle:-2}};
export const NADIRLER:{ad:string;hikaye:string;deger:number}[]=[
  {ad:'Sedef kakma kutu',hikaye:'Kapağında yedi rüzgârın yedisi de var.',deger:18},{ad:'Kaptan Mirza’nın pusulası',hikaye:'İğnesi hep batıyı gösteriyor. Satana göre bu bir özellik.',deger:32},{ad:'Eski kral mührü',hikaye:'Ardıç tahtının kayıp mührü olduğu söyleniyor.',deger:55},
  {ad:'Gümüş at nalı',hikaye:'Yarış kazanmış bir attan kalma.',deger:14},{ad:'El yazması yıldız haritası',hikaye:'Bir yıldız fazla çizilmiş.',deger:40},{ad:'Mercan kolye',hikaye:'Derin sudan çıktığı için rengi böyleymiş.',deger:24},
  {ad:'Körük ustasının hançeri',hikaye:'Kabzasında bir imza var, okunmuyor.',deger:36},{ad:'Müzikli saat',hikaye:'Saat başı bilinmeyen bir şarkı çalıyor.',deger:62},{ad:'Kehribar içinde arı',hikaye:'Arı üç yüz yaşındaymış.',deger:28},{ad:'Tuzgöl halısı parçası',hikaye:'Kalanı bir sarayda duruyormuş.',deger:22}];
