import type {Olay} from './icerik';
export const EK_OLAYLAR:Olay[]=[
 {id:'firtina',baslik:'Deniz Kabarıyor',yer:['deniz'],metin:'Bulutlar ufka değiyor. Kaptan sana bakıyor, sen yüke bakıyorsun.',secenekler:[
  {etiket:'Ağır balyaları denize at',ipucu:'Yükün beşte biri gider, tekne rahatlar',iyi:{metin:'Tekne doğruldu. Balyalar bir süre peşinizden geldi, sonra vazgeçti.',etki:{yukKaybi:.2}}},
  {etiket:'Yelkeni kıs, dayan',ipucu:'Tutmazsa daha çok yük gider',zar:{beceri:'surus',taban:.45},iyi:{metin:'Sabah deniz hiçbir şey olmamış gibi davrandı.',etki:{puan:1,xp:'surus'}},kotu:{metin:'Ambara su girdi. Islanan mal, artık mal değil.',etki:{yukKaybi:.35,saglik:-6}}}]},
 {id:'korsan',baslik:'Bayraksız Tekne',yer:['deniz'],metin:'Bayraksız bir tekne yanaşıyor. Güvertedekiler fazla güler yüzlü.',secenekler:[
  {etiket:'Haracı öde',ipucu:'8 sikke',iyi:{metin:'Teşekkür ettiler, hatta el salladılar.',etki:{kredi:-8}}},
  {etiket:'Salgın var diye bağır',ipucu:'İnanmazlarsa yükten alırlar',zar:{beceri:'konusma',taban:.4},iyi:{metin:'Bir öksürük yetti. Arkalarına bakmadan gittiler.',etki:{puan:1,xp:'konusma'}},kotu:{metin:'İçlerinden biri hekimmiş.',etki:{yukKaybi:.3,xp:'konusma'}}}]},
 {id:'deniz-pazari',baslik:'Denizin Ortasında Pazar',yer:['deniz'],metin:'Başka bir tüccar gemisi selam veriyor. Fazla erzakları varmış, eksik olan haberleri.',secenekler:[
  {etiket:'Haber ver, erzak al',ipucu:'5 erzak gelir',iyi:{metin:'İki gemi yan yana yarım saat gitti. İyi bir yarım saatti.',etki:{erzak:5}}},
  {etiket:'Kaptanla zar at',ipucu:'7 sikke kazan ya da kaybet',zar:{beceri:'piyasa',taban:.45},iyi:{metin:'Kaptan zarları denize attı. Parayı atmadı, sana verdi.',etki:{kredi:7}},kotu:{metin:'Zarlar kaptanındı. Bunu sonradan düşündün.',etki:{kredi:-7}}}]},
 {id:'asker',baslik:'Yol Kontrolü',yer:['savas'],metin:'Yorgun askerler yolu tutmuş. Subay, orduya yük ve hayvan gerektiğini söylüyor.',secenekler:[
  {etiket:'Yükten pay ver',ipucu:'Yükün dörtte biri, itibar artar',iyi:{metin:'Subay sana imzalı bir kâğıt verdi. Kâğıdın değeri savaşın sonucuna bağlı.',etki:{yukKaybi:.25,itibar:6}}},
  {etiket:'İlaç taşıdığını söyle',ipucu:'Yalansa ve anlarlarsa kötü',zar:{beceri:'konusma',taban:.4},iyi:{metin:'Yolu açtılar. Biri şapkasını çıkardı, bu biraz ağır geldi.',etki:{xp:'konusma'}},kotu:{metin:'Balyaları açtılar. Yarısını geri yüklemediler.',etki:{yukKaybi:.45,itibar:-6}}},
  {etiket:'Rüşvet uzat',ipucu:'9 sikke',iyi:{metin:'Kâğıt istemediler, sayı saymayı biliyorlardı.',etki:{kredi:-9}}}]},
 {id:'multeci',baslik:'Yoldaki Aileler',yer:['savas'],metin:'Eşyalarını el arabasına yüklemiş aileler ters yöne yürüyor. Bir çocuk hayvanını seviyor.',secenekler:[
  {etiket:'Erzak paylaş',ipucu:'5 erzak gider',iyi:{metin:'İsmini sordular. Söyledin. Şimdiden üç köyde biliniyor.',etki:{erzak:-5,itibar:12,puan:1}}},
  {etiket:'Çocukları arabaya al',ipucu:'Hayvanlar yorulur, bugün durursun',iyi:{metin:'Akşama kadar arabada şarkı söylendi. Aynı şarkı.',etki:{yorgunluk:15,itibar:12,dur:true}}},
  {etiket:'Yola devam et',ipucu:'Hiçbir şey olmaz',iyi:{metin:'Kimse bir şey demedi. Yol biraz uzun sürdü.',etki:{}}}]},
 {id:'kacak',baslik:'Asker Kaçağı',yer:['savas'],metin:'Genç bir asker, balyaların arasında saklanmak istiyor. Arkadan nal sesleri geliyor.',secenekler:[
  {etiket:'Sakla',ipucu:'Yakalanırsan ceza ağır',zar:{beceri:'konusma',taban:.5},iyi:{metin:'Devriye geçti. Asker sabah gitmiş, matarasını sana bırakmış.',etki:{puan:2,xp:'konusma'}},kotu:{metin:'Balyalardan biri hapşırdı.',etki:{kredi:-12,itibar:-8}}},
  {etiket:'Hayır de',ipucu:'Risk yok',iyi:{metin:'Tarlaya doğru koştu. Arkasından bir süre baktın.',etki:{}}}]}];
