import type {Olay} from './icerik';

export const EK_OLAYLAR:Olay[]=[
 {id:'devriye',baslik:'Yol Devriyesi',yer:['devriye'],metin:'Aynı bayrağı taşıyan iki şehrin arasındasın. Atlı devriye yanına geliyor, bir süre seninle sürüyor.',secenekler:[
  {etiket:'Yolda gördüklerini anlat',ipucu:'Yol kesenler bunu sevmez',iyi:{metin:'Not aldılar. Komutan şapkasına dokundu. Akşam ateşinde adın geçti.',etki:{itibar:6,nam:-5}}},
  {etiket:'Mataranı uzat',ipucu:'1 erzak gider',iyi:{metin:'Karşılığında hangi çeşmenin temiz olduğunu öğrendin. Hayvanlar uzun uzun içti.',etki:{erzak:-1,yorgunluk:-15}}},
  {etiket:'Hiçbir şey görmedim de',ipucu:'Doğru da olabilir',iyi:{metin:'Uzun bir sessizlik oldu. Tepede biri dürbününü indirdi.',etki:{nam:4}}}]}, 
 {id:'tipi',baslik:'Beyaz Karanlık',yer:['kar'],metin:'Rüzgâr karı yandan savuruyor. Önündeki hayvanın kuyruğunu göremiyorsun.',secenekler:[
  {etiket:'Hayvanları çember yap, bekle',ipucu:'Bugün durursun, 2 erzak gider',iyi:{metin:'Hayvanlar birbirine sokuldu, sen de aralarına. Sabah gökyüzü tertemizdi.',etki:{dur:true,erzak:-2}}},
  {etiket:'Ateş yak, yükten feda et',ipucu:'Yükün onda biri yanar, herkes ısınır',iyi:{metin:'Pahalı bir ateşti ama güzel yandı.',etki:{yukKaybi:.1,yorgunluk:-15}}},
  {etiket:'İze güven, yürü',ipucu:'Kaybolursan hayvanlar bitkin düşer',zar:{beceri:'surus',taban:.4},iyi:{metin:'İz seni bir çoban kulübesine çıkardı. Çorba hazırdı.',etki:{puan:1,erzak:2,xp:'surus'}},kotu:{metin:'Üç saat sonra kendi ayak izlerini buldun.',etki:{yorgunluk:26,saglik:-8}}}]},
 {id:'kurt',baslik:'Karda Gözler',yer:['kar'],metin:'Ateşin dışında, kar hizasında altı çift göz parlıyor. Hayvanlar ipini zorluyor.',secenekler:[
  {etiket:'Erzaktan pay at',ipucu:'4 erzak gider',iyi:{metin:'Yediler, sana baktılar, gittiler. Medeni bir alışverişti.',etki:{erzak:-4}}},
  {etiket:'Meşaleyle üstlerine yürü',ipucu:'Tutmazsa hayvan yaralanır',zar:{beceri:'bakim',taban:.5},iyi:{metin:'Geri çekildiler. Hayvanlar bunu unutmayacak.',etki:{puan:1,xp:'bakim'}},kotu:{metin:'Biri arkadan dolanmış.',etki:{saglik:-16}}}]},
 {id:'muson',baslik:'Gök Delindi',yer:['orman'],metin:'Yağmur öyle bir indi ki patika dereye döndü. Tekerlekler gömülüyor.',secenekler:[
  {etiket:'Yükü sırtla, arabayı boşalt',ipucu:'Üstün başın gider, hayvanlar yorulur',iyi:{metin:'Akşama her yerin çamurdu ama her şey kuruydu.',etki:{bakim:-35,yorgunluk:12}}},
  {etiket:'Dal kesip yol döşe',ipucu:'Tutmazsa bugün buradasın',zar:{beceri:'surus',taban:.5},iyi:{metin:'Yolun iyi oldu. Arkandan geçenler sana dua etti.',etki:{itibar:5,xp:'surus'}},kotu:{metin:'Dallar da gömüldü.',etki:{dur:true,yorgunluk:10}}}]},
 {id:'sifaci',baslik:'Ormandaki Şifacı',yer:['orman'],metin:'Yaprak çatılı bir kulübeden yaşlı bir kadın çıkıyor. Hayvanlarına uzun uzun bakıyor.',secenekler:[
  {etiket:'Merhemini al',ipucu:'52 sikke, hayvanlar iyileşir',iyi:{metin:'Kokusu korkunçtu, işe yaradı.',etki:{kredi:-52,saglik:15,yorgunluk:-15}}},
  {etiket:'Erzak karşılığı dinle',ipucu:'3 erzak gider, bir şey öğrenirsin',iyi:{metin:'Hangi yaprağın yorgunluğu aldığını öğrendin. Hangisinin öldürdüğünü de.',etki:{erzak:-3,xp:'bakim'}}},
  {etiket:'Selam ver, geç',ipucu:'Hiçbir şey olmaz',iyi:{metin:'Arkandan bir şey mırıldandı. Dua olduğunu varsaydın.',etki:{}}}]},
 {id:'firtina',baslik:'Deniz Kabarıyor',yer:['deniz'],metin:'Bulutlar ufka değiyor. Kaptan sana bakıyor, sen yüke bakıyorsun.',secenekler:[
  {etiket:'Ağır balyaları denize at',ipucu:'Yükün beşte biri gider, tekne rahatlar',iyi:{metin:'Tekne doğruldu. Balyalar bir süre peşinizden geldi, sonra vazgeçti.',etki:{yukKaybi:.2}}},
  {etiket:'Yelkeni kıs, dayan',ipucu:'Tutmazsa daha çok yük gider',zar:{beceri:'surus',taban:.45},iyi:{metin:'Sabah deniz hiçbir şey olmamış gibi davrandı.',etki:{puan:1,xp:'surus'}},kotu:{metin:'Ambara su girdi. Islanan mal, artık mal değil.',etki:{yukKaybi:.35,saglik:-6}}}]},
 {id:'korsan',baslik:'Bayraksız Tekne',yer:['deniz'],metin:'Bayraksız bir tekne yanaşıyor. Güvertedekiler fazla güler yüzlü.',secenekler:[
  {etiket:'Haracı öde',ipucu:'85 sikke',iyi:{metin:'Teşekkür ettiler, hatta el salladılar. Adını da sordular.',etki:{kredi:-85,nam:8,harac:'deniz'}}},
  {etiket:'Salgın var diye bağır',ipucu:'İnanmazlarsa yükten alırlar',zar:{beceri:'konusma',taban:.4},iyi:{metin:'Bir öksürük yetti. Arkalarına bakmadan gittiler.',etki:{puan:1,xp:'konusma',nam:-4}},kotu:{metin:'İçlerinden biri hekimmiş.',etki:{yukKaybi:.3,xp:'konusma',nam:-4,harac:'deniz'}}}]},
 {id:'deniz-pazari',baslik:'Denizin Ortasında Pazar',yer:['deniz'],metin:'Başka bir tüccar gemisi selam veriyor. Fazla erzakları varmış, eksik olan haberleri.',secenekler:[
  {etiket:'Haber ver, erzak al',ipucu:'5 erzak gelir',iyi:{metin:'İki gemi yan yana yarım saat gitti. İyi bir yarım saatti.',etki:{erzak:5}}},
  {etiket:'Kaptanla zar at',ipucu:'72 sikke kazan ya da kaybet',zar:{beceri:'piyasa',taban:.45},iyi:{metin:'Kaptan zarları denize attı. Parayı atmadı, sana verdi.',etki:{kredi:72}},kotu:{metin:'Zarlar kaptanındı. Bunu sonradan düşündün.',etki:{kredi:-72}}}]},
 {id:'asker',baslik:'Yol Kontrolü',yer:['savas'],metin:'Yorgun askerler yolu tutmuş. Subay, orduya yük ve hayvan gerektiğini söylüyor.',secenekler:[
  {etiket:'Yükten pay ver',ipucu:'Yükün dörtte biri, itibar artar',iyi:{metin:'Subay sana imzalı bir kâğıt verdi. Kâğıdın değeri savaşın sonucuna bağlı.',etki:{yukKaybi:.25,itibar:6}}},
  {etiket:'İlaç taşıdığını söyle',ipucu:'Yalansa ve anlarlarsa kötü',zar:{beceri:'konusma',taban:.4},iyi:{metin:'Yolu açtılar. Biri şapkasını çıkardı, bu biraz ağır geldi.',etki:{xp:'konusma'}},kotu:{metin:'Balyaları açtılar. Yarısını geri yüklemediler.',etki:{yukKaybi:.45,itibar:-6}}},
  {etiket:'Rüşvet uzat',ipucu:'95 sikke',iyi:{metin:'Kâğıt istemediler, sayı saymayı biliyorlardı.',etki:{kredi:-95}}}]},
 {id:'multeci',baslik:'Yoldaki Aileler',yer:['savas'],metin:'Eşyalarını el arabasına yüklemiş aileler ters yöne yürüyor. Bir çocuk hayvanını seviyor.',secenekler:[
  {etiket:'Erzak paylaş',ipucu:'5 erzak gider',iyi:{metin:'İsmini sordular. Söyledin. Şimdiden üç köyde biliniyor.',etki:{erzak:-5,itibar:12,puan:1}}},
  {etiket:'Çocukları arabaya al',ipucu:'Hayvanlar yorulur, bugün durursun',iyi:{metin:'Akşama kadar arabada şarkı söylendi. Aynı şarkı.',etki:{yorgunluk:15,itibar:12,dur:true}}},
  {etiket:'Yola devam et',ipucu:'Hiçbir şey olmaz',iyi:{metin:'Kimse bir şey demedi. Yol biraz uzun sürdü.',etki:{}}}]},
 {id:'kacak',baslik:'Asker Kaçağı',yer:['savas'],metin:'Genç bir asker, balyaların arasında saklanmak istiyor. Arkadan nal sesleri geliyor.',secenekler:[
  {etiket:'Sakla',ipucu:'Yakalanırsan ceza ağır',zar:{beceri:'konusma',taban:.5},iyi:{metin:'Devriye geçti. Asker sabah gitmiş, matarasını sana bırakmış.',etki:{puan:2,xp:'konusma'}},kotu:{metin:'Balyalardan biri hapşırdı.',etki:{kredi:-125,itibar:-8,harac:'kapi'}}},
  {etiket:'Hayır de',ipucu:'Risk yok',iyi:{metin:'Tarlaya doğru koştu. Arkasından bir süre baktın.',etki:{}}}]}];
