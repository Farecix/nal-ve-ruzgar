export type Beceri = 'konusma' | 'surus' | 'bakim' | 'piyasa';
export interface Etki { kredi?: number; puan?: number; itibar?: number; yorgunluk?: number; saglik?: number; erzak?: number; yukKaybi?: number; dur?: boolean; bakim?: number; xp?: Beceri }
export interface Sonuc { metin: string; etki: Etki }
export interface Secenek { etiket: string; ipucu: string; zar?: { beceri: Beceri; taban: number }; iyi: Sonuc; kotu?: Sonuc }
export interface Olay { id: string; baslik: string; metin: string; yer: ('yol' | 'arazi' | 'col' | 'bozkir' | 'hepsi')[]; secenekler: Secenek[] }

export const OLAYLAR: Olay[] = [
  {
    id: 'eskiya', baslik: 'Yol Kesenler', yer: ['yol', 'arazi'],
    metin: 'Dört atlı yolu kapatmış. En öndeki, geçiş ücreti topladıklarını söylüyor; makbuz sorunca biraz alınıyor.',
    secenekler: [
      { etiket: 'Parayı ver, geç', ipucu: '90 kredi gider, yük güvende', iyi: { metin: 'Parayı iki kez saydılar, iyi yolculuklar dilediler. En azından kibardılar.', etki: { kredi: -90 } } },
      { etiket: 'Lafla yumuşat', ipucu: 'Tutmazsa yükten pay alırlar', zar: { beceri: 'konusma', taban: 0.4 },
        iyi: { metin: 'Öndekinin amcasını tanıyormuşsun. Tanımıyorsun ama artık fark etmez.', etki: { puan: 1, xp: 'konusma' } },
        kotu: { metin: 'Amcası yokmuş. Yükün bir kısmını indirip gittiler.', etki: { yukKaybi: 0.2, xp: 'konusma' } } },
      { etiket: 'Dizginleri şaklat, kaç', ipucu: 'Hayvanlar yorulur, araba devrilebilir', zar: { beceri: 'surus', taban: 0.45 },
        iyi: { metin: 'Toz bulutu dağıldığında arkanda yalnızca küfür sesleri kaldı.', etki: { yorgunluk: 15, puan: 2, xp: 'surus' } },
        kotu: { metin: 'Araba hendeğe girdi. Yükün bir kısmı onlara, morluklar sana kaldı.', etki: { yorgunluk: 20, saglik: -10, yukKaybi: 0.15, xp: 'surus' } } },
    ],
  },
  {
    id: 'kum-firtinasi', baslik: 'Kum Fırtınası', yer: ['col'],
    metin: 'Ufuk kahverengiye döndü, develer durup burunlarını kapattı. Onların fikrini sormadan önce gökyüzüne bir daha bak.',
    secenekler: [
      { etiket: 'Develeri çöktür, bekle', ipucu: 'Gün biter, 2 erzak gider', iyi: { metin: 'Bütün gün battaniye altında kum dinledin. Yük sapasağlam.', etki: { dur: true, erzak: -2, yorgunluk: -10, bakim: -15 } } },
      { etiket: 'Fırtınanın kenarından dolan', ipucu: 'Yorar, yük savrulabilir', zar: { beceri: 'surus', taban: 0.4 },
        iyi: { metin: 'Fırtına sağından geçip gitti. Kulağındaki kum hatıra kalsın.', etki: { yorgunluk: 12, bakim: -10, puan: 2, xp: 'surus' } },
        kotu: { metin: 'Fırtına da aynı yöne dolanmış. Bağlar koptu, balyalar uçtu.', etki: { yorgunluk: 22, yukKaybi: 0.2, saglik: -8, bakim: -25, xp: 'surus' } } },
    ],
  },
  {
    id: 'cokmus-kopru', baslik: 'Çökmüş Köprü', yer: ['yol', 'arazi'],
    metin: 'Köprünün ortası dereye inmiş. Başındaki levhada "Onarım yakında" yazıyor, levha da epey eskimiş.',
    secenekler: [
      { etiket: 'Sığ yerden geç', ipucu: 'Yük ıslanabilir', zar: { beceri: 'surus', taban: 0.5 },
        iyi: { metin: 'Su dingile kadar geldi, yüke değmedi. Hayvanlar seninle gurur duyuyor olabilir.', etki: { yorgunluk: 8, puan: 1, xp: 'surus' } },
        kotu: { metin: 'Tekerlek taşa takıldı. İki sandık denize doğru yola çıktı.', etki: { yorgunluk: 15, yukKaybi: 0.15, xp: 'surus' } } },
      { etiket: 'Köylülere tamir ettir', ipucu: '70 kredi, adın iyi anılır', iyi: { metin: 'Öğlene kalmadan kalaslar çakıldı. Köprüye senin adını vermeyi düşünüyorlar.', etki: { kredi: -70, itibar: 6 } } },
      { etiket: 'Uzun yoldan dolan', ipucu: 'Hayvanlar yorulur, 2 erzak gider', iyi: { metin: 'Üç tepe, iki yanlış sapak. Yine de kuru kaldın.', etki: { yorgunluk: 18, erzak: -2 } } },
    ],
  },
  {
    id: 'hasta-hayvan', baslik: 'İştahsız Hayvan', yer: ['hepsi'],
    metin: 'Hayvanlardan biri sabahtan beri yemine bakıp iç çekiyor. Karnı şiş, bakışları da biraz sitemli.',
    secenekler: [
      { etiket: 'Kendin tedavi et', ipucu: 'Yanlış ilaç durumu ağırlaştırır', zar: { beceri: 'bakim', taban: 0.45 },
        iyi: { metin: 'Rezene suyu ve ağır bir yürüyüş işe yaradı. Yem torbası yine boş.', etki: { yorgunluk: -8, puan: 1, xp: 'bakim' } },
        kotu: { metin: 'İlaç ters tepti. Hayvan bitkin, sen de tekmeyi yedin.', etki: { yorgunluk: 22, saglik: -8, xp: 'bakim' } } },
      { etiket: 'Yoldan baytar çağır', ipucu: '80 kredi, kesin çözüm', iyi: { metin: 'Baytar hayvana baktı, sonra sana baktı. İkinize de aynı çayı yazdı.', etki: { kredi: -80, yorgunluk: -15, saglik: 3 } } },
      { etiket: 'Bugün dinlendir', ipucu: 'Gün biter, 2 erzak gider', iyi: { metin: 'Gölgede uzun bir gün geçti. Akşama doğru yem torbasını kendisi istedi.', etki: { dur: true, erzak: -2, yorgunluk: -20 } } },
    ],
  },
  {
    id: 'sahte-mal', baslik: 'Fazla Ucuz İpek', yer: ['yol', 'bozkir'],
    metin: 'Bir satıcı yarı fiyatına "hakiki ipek" öneriyor. Kumaş güzel parlıyor, adam ise fazla terliyor.',
    secenekler: [
      { etiket: 'Kumaşı incele, al', ipucu: 'Sahteyse 80 kredi kaybedersin', zar: { beceri: 'piyasa', taban: 0.4 },
        iyi: { metin: 'Sahteleri ayırıp gerçek topu aldın. İlk handa kârıyla sattın.', etki: { kredi: 110, puan: 1, xp: 'piyasa' } },
        kotu: { metin: 'İlk yağmurda boyası aktı. Artık çok pahalı bir toz bezin var.', etki: { kredi: -80, xp: 'piyasa' } } },
      { etiket: 'Çarşı ağasına bildir', ipucu: 'İtibar artar, ifade vermek yorar', iyi: { metin: 'Üç sayfa ifade verdin. Çarşı esnafı seni artık selamlıyor.', etki: { itibar: 7, erzak: -1, yorgunluk: 5 } } },
      { etiket: 'Teşekkür edip geç', ipucu: 'Risk yok, kazanç da yok', iyi: { metin: 'Arkandan fiyatı üç kez daha düşürdü. Doğru karar verdin galiba.', etki: {} } },
    ],
  },
  {
    id: 'telgraf-hatti', baslik: 'Kopuk Telgraf Hattı', yer: ['yol', 'bozkir'],
    metin: 'Telgraf teli iki direk arasında yerde yatıyor. Üstüne konacak yer bulamayan kargalar da durumdan şikâyetçi.',
    secenekler: [
      { etiket: 'Direğe çıkıp bağla', ipucu: 'Düşme riski var', zar: { beceri: 'bakim', taban: 0.45 },
        iyi: { metin: 'Hat açıldı. İlk gelen mesaj sana teşekkür, ikincisi hava durumu.', etki: { itibar: 8, kredi: 40, puan: 1, xp: 'bakim' } },
        kotu: { metin: 'Direkten beklediğinden hızlı indin. Tel hâlâ yerde.', etki: { saglik: -14, xp: 'bakim' } } },
      { etiket: 'İstasyona haber götür', ipucu: 'Sapma yorar, itibar kazandırır', iyi: { metin: 'Memur haberi deftere yazdı, sana da demli bir çay koydu.', etki: { itibar: 4, yorgunluk: 12 } } },
      { etiket: 'Teli toplayıp sat', ipucu: '70 kredi gelir, itibar düşer', iyi: { metin: 'Bakır iyi para etti. Meğer haber yayılmak için tele ihtiyaç duymuyormuş.', etki: { kredi: 70, itibar: -10 } } },
    ],
  },
  {
    id: 'at-yarisi', baslik: 'Bozkırda Yarış Günü', yer: ['bozkir'],
    metin: 'Obada at yarışı şenliği var. Kazanlar kaynıyor, herkes kendi atının rüzgârdan hızlı olduğuna yemin ediyor.',
    secenekler: [
      { etiket: 'Yarışa katıl', ipucu: '40 kredi giriş, at çok yorulur', zar: { beceri: 'surus', taban: 0.35 },
        iyi: { metin: 'Bir burun farkla birinci geldin. Burun atındı, ödül senin.', etki: { kredi: 140, itibar: 6, yorgunluk: 18, puan: 2, xp: 'surus' } },
        kotu: { metin: 'Sonuncu oldun ama en çok alkışı sen aldın. Kötü niyetli değillerdi.', etki: { kredi: -40, yorgunluk: 20, xp: 'surus' } } },
      { etiket: 'Tezgâh aç', ipucu: 'Az kazanç, gün biter', iyi: { metin: 'Eyer süsü, ip, kuru kayısı. Kalabalık ne bulduysa aldı.', etki: { kredi: 70, dur: true, erzak: -1, xp: 'piyasa' } } },
      { etiket: 'Sofraya otur, yola çık', ipucu: 'Erzak artar, üstün başın yağlanır', iyi: { metin: 'Üç kez "doydum" dedin, üçüne de inanmadılar. Yanına azık verdiler.', etki: { erzak: 3, saglik: 4, bakim: -12 } } },
    ],
  },
  {
    id: 'baloncu', baslik: 'Ağaçtaki Baloncu', yer: ['arazi', 'bozkir'],
    metin: 'Bir sıcak hava balonu tek ağaca takılmış. Sepetteki yolcu, bunun planlı bir iniş olduğunda ısrar ediyor.',
    secenekler: [
      { etiket: 'Balonu halatla indir', ipucu: 'Yorar, kumaş yırtılabilir', zar: { beceri: 'bakim', taban: 0.5 },
        iyi: { metin: 'Balon tek parça indi. Baloncu sana ilerideki yolu ve bir kese parayı verdi.', etki: { kredi: 80, yorgunluk: 8, puan: 2, xp: 'bakim' } },
        kotu: { metin: 'Kumaş boydan boya yırtıldı. Masrafı bölüştünüz, sessizliği de.', etki: { kredi: -40, yorgunluk: 10, xp: 'bakim' } } },
      { etiket: 'En yakın şehre bırak', ipucu: '2 erzak gider, itibar artar', iyi: { metin: 'Yol boyunca rüzgârları anlattı. Şehirde ise seni anlattı.', etki: { erzak: -2, itibar: 6 } } },
      { etiket: 'Balon kumaşını satın al', ipucu: 'Kâr da zarar da edebilirsin', zar: { beceri: 'piyasa', taban: 0.5 },
        iyi: { metin: 'Çadırcılar kumaşı kapıştı. Baloncu trenle dönmeye karar vermiş.', etki: { kredi: 100, itibar: -2, xp: 'piyasa' } },
        kotu: { metin: 'Kumaş güve yeniğiymiş. Balonun neden indiği de anlaşıldı.', etki: { kredi: -60, xp: 'piyasa' } } },
    ],
  },
  {
    id: 'kuyu-bekcisi', baslik: 'Kuyunun Bekçisi', yer: ['col'],
    metin: 'Kuyunun başında bir bekçi, bir sandalye, bir de fiyat listesi var. Kova kirası ayrıca yazılmış.',
    secenekler: [
      { etiket: 'Ücreti öde', ipucu: '50 kredi, herkes suya doyar', iyi: { metin: 'Hayvanlar uzun uzun içti. Bekçi kovayı geri alırken kontrol etti.', etki: { kredi: -50, yorgunluk: -15, erzak: 2 } } },
      { etiket: 'Pazarlık et', ipucu: 'Kızarsa susuz devam edersin', zar: { beceri: 'konusma', taban: 0.5 },
        iyi: { metin: 'Bir saat sohbet karşılığı bedava su. Adamın asıl derdi yalnızlıkmış.', etki: { yorgunluk: -12, erzak: 1, itibar: 2, xp: 'konusma' } },
        kotu: { metin: 'Bekçi kapağı kapatıp üstüne oturdu. Yola susuz devam ettin.', etki: { yorgunluk: 15, saglik: -5, xp: 'konusma' } } },
      { etiket: 'Kuyunun çıkrığını onar', ipucu: 'Su bedava, gün biter', iyi: { metin: 'Çıkrık artık gıcırdamıyor. Bekçi buna alışmakta zorlanacak.', etki: { dur: true, yorgunluk: -18, itibar: 4, bakim: -8, xp: 'bakim' } } },
    ],
  },
  {
    id: 'rakip-teker', baslik: 'Rakibin Kırık Tekeri', yer: ['yol', 'arazi'],
    metin: 'Rakip bir kervan yolun kenarında, tekerleği ikiye ayrılmış. Tüccar seni görünce manzaraya bakıyormuş gibi yapıyor.',
    secenekler: [
      { etiket: 'Yardım et', ipucu: 'Yorar, itibar kazandırır', iyi: { metin: 'Teşekkür ederken dişlerini sıktı ama etti. Çevredekiler de duydu.', etki: { yorgunluk: 10, itibar: 7, xp: 'bakim' } } },
      { etiket: 'Yedek tekeri pahalıya sat', ipucu: 'Kâr var, ayıplanırsın', iyi: { metin: 'Fiyatı duyunca tekerlek gibi sarardı. Yine de ödedi.', etki: { kredi: 120, itibar: -7 } } },
      { etiket: 'Pazara ondan önce var', ipucu: 'Hayvanlar yorulur, sonuç belirsiz', zar: { beceri: 'piyasa', taban: 0.5 },
        iyi: { metin: 'Onun alıcısı seni bekliyormuş gibi davrandı. Güzel bir sabah.', etki: { kredi: 80, yorgunluk: 14, puan: 1, xp: 'piyasa' } },
        kotu: { metin: 'Alıcı sadık çıktı, rakibini bekleyecekmiş. Boşuna ter döktün.', etki: { yorgunluk: 16, xp: 'piyasa' } } },
    ],
  },
  {
    id: 'kayip-guvercin', baslik: 'Yolunu Şaşırmış Güvercin', yer: ['hepsi'],
    metin: 'Arabaya yorgun bir posta güvercini kondu. Ayağındaki notta "Fiyatlar artmadan sat" yazıyor, gerisi mühürlü.',
    secenekler: [
      { etiket: 'Besle, yoluna gönder', ipucu: '1 erzak gider, itibar artar', iyi: { metin: 'Karnı doyunca yönünü hatırladı. Sahibi iyiliğini duymuş.', etki: { erzak: -1, itibar: 5 } } },
      { etiket: 'Mührü aç, oku', ipucu: 'Kâr edebilir ya da rezil olursun', zar: { beceri: 'piyasa', taban: 0.45 },
        iyi: { metin: 'Notta gerçek fiyatlar varmış. Bilgiyi iyi değerlendirdin.', etki: { kredi: 110, puan: 1, itibar: -2, xp: 'piyasa' } },
        kotu: { metin: 'Bilgi geçen aydan kalmaymış. Açık mührü ise herkes fark etti.', etki: { kredi: -40, itibar: -7, xp: 'piyasa' } } },
      { etiket: 'Sahibini bul, teslim et', ipucu: 'Yorucu sapma, küçük ödül', iyi: { metin: 'Sahibi önce güvercine sarıldı, sonra sana ödülünü uzattı.', etki: { kredi: 45, yorgunluk: 14, itibar: 2 } } },
    ],
  },
  {
    id: 'kervansaray', baslik: 'Kervansarayda Gece', yer: ['yol', 'col', 'bozkir'],
    metin: 'Gaz lambaları yanmış, avluda çorba kokusu var. Hancı iki tür oda sunuyor: pahalı olan ve horlayanların olduğu.',
    secenekler: [
      { etiket: 'İyi oda ve hamam', ipucu: '75 kredi, bugün burada kalırsın', iyi: { metin: 'Sıcak su, temiz çarşaf, sessizlik. Aynadaki kişiyi zor tanıdın.', etki: { kredi: -75, dur: true, bakim: 30, saglik: 12, yorgunluk: -22 } } },
      { etiket: 'Ortak odada sohbet et', ipucu: '20 kredi, sohbet para da götürebilir', zar: { beceri: 'konusma', taban: 0.5 },
        iyi: { metin: 'Bir tüccar sana iyi bir alıcı fısıldadı. Horlama da ritmikti.', etki: { kredi: 65, dur: true, yorgunluk: -12, xp: 'konusma' } },
        kotu: { metin: 'Tavla dostluğuna başladı, parasına bitti. Uyku da yarım kaldı.', etki: { kredi: -60, dur: true, yorgunluk: -5, xp: 'konusma' } } },
      { etiket: 'Çorbanı iç, devam et', ipucu: '15 kredi, gece yolu yorar', iyi: { metin: 'Çorba güzeldi. Hancı, yatağın daha da güzel olduğunu ima etti.', etki: { kredi: -15, saglik: 3, yorgunluk: 8 } } },
    ],
  },
  {
    id: 'serap', baslik: 'Ufuktaki Göl', yer: ['col'],
    metin: 'İleride pırıl pırıl bir göl görünüyor. Harita orada göl olmadığını söylüyor, develer de haritadan yana.',
    secenekler: [
      { etiket: 'Göle doğru sür', ipucu: 'Serapsa boşuna yorulursun', zar: { beceri: 'surus', taban: 0.3 },
        iyi: { metin: 'Göl değil ama küçük bir pınar çıktı. Haritaya kendi elinle ekledin.', etki: { erzak: 4, yorgunluk: -10, puan: 3, xp: 'surus' } },
        kotu: { metin: 'Göl sen yaklaştıkça uzaklaştı. Develer "demiştik" der gibi baktı.', etki: { yorgunluk: 18, erzak: -2, xp: 'surus' } } },
      { etiket: 'Haritaya güven', ipucu: 'Güvenli, 1 erzak gider', iyi: { metin: 'Göl akşama doğru kendiliğinden kayboldu. Harita haklıymış.', etki: { erzak: -1 } } },
    ],
  },
  {
    id: 'gece-ayazi', baslik: 'Çöl Ayazı', yer: ['col'],
    metin: 'Gündüz taşta yumurta pişiyordu, şimdi matarada buz var. Yakacak az, battaniye ondan da az.',
    secenekler: [
      { etiket: 'Göçerlerden yakacak al', ipucu: '45 kredi, rahat bir gece', iyi: { metin: 'Ateş sabaha kadar sürdü. Yanında ikram edilen süt de sıcaktı.', etki: { kredi: -45, saglik: 6, yorgunluk: -10 } } },
      { etiket: 'Hayvanlara sokulup uyu', ipucu: 'Bedava, epey kokarsın', iyi: { metin: 'Deve iyi bir soba, kötü bir yastık. Kokusu birkaç gün seninle.', etki: { bakim: -28, saglik: -2 } } },
      { etiket: 'Geceyi yürüyerek geçir', ipucu: 'Yol kısalır ama kaybolabilirsin', zar: { beceri: 'surus', taban: 0.5 },
        iyi: { metin: 'Yıldızlar yerindeydi, sen de öyle. Sabaha epey yol almıştın.', etki: { yorgunluk: 12, puan: 2, xp: 'surus' } },
        kotu: { metin: 'Sabah kendi ayak izlerine rastladın. Tanıdık geldiler.', etki: { yorgunluk: 22, saglik: -10, xp: 'surus' } } },
    ],
  },
  {
    id: 'gumruk', baslik: 'Titiz Gümrük Memuru', yer: ['yol'],
    metin: 'Memur sandıkları tek tek açtırıyor. Mührünün mürekkebini beğenmedi, şimdi gözlüğünü siliyor.',
    secenekler: [
      { etiket: 'Ek harcı öde', ipucu: '65 kredi, hemen geçersin', iyi: { metin: 'Üç damga, iki imza, bir iç çekiş. Yol açık.', etki: { kredi: -65 } } },
      { etiket: 'Yönetmeliği hatırlat', ipucu: 'Ters teperse ceza yersin', zar: { beceri: 'konusma', taban: 0.45 },
        iyi: { metin: 'Maddeyi ezbere okudun. Memur duygulandı, harcı da sildi.', etki: { itibar: 4, puan: 1, xp: 'konusma' } },
        kotu: { metin: 'O madde değişmiş. Yenisini sana yavaş yavaş, cezasıyla okudu.', etki: { kredi: -110, itibar: -3, xp: 'konusma' } } },
      { etiket: 'Sıranı bekle', ipucu: 'Gün biter, 1 erzak gider', iyi: { metin: 'Akşama doğru mürekkep yeterince kurumuş sayıldı.', etki: { dur: true, erzak: -1, yorgunluk: -12 } } },
    ],
  },
  {
    id: 'camur', baslik: 'Dingile Kadar Çamur', yer: ['arazi', 'bozkir'],
    metin: 'Yağmur yolu yoğurmuş, araba dingiline kadar gömülü. Yoldan geçen bir öküz sana mesleki bir ilgiyle bakıyor.',
    secenekler: [
      { etiket: 'Yükün bir kısmını bırak', ipucu: 'Yükün onda biri gider', iyi: { metin: 'Araba hafifledi, hemen çıktı. Arkana bakmamaya çalıştın.', etki: { yukKaybi: 0.1 } } },
      { etiket: 'Öküz kirala', ipucu: '55 kredi, yük kalır', iyi: { metin: 'Öküz bir kez asıldı, bitti. Sahibi parayı saatlik hesapladı.', etki: { kredi: -55, bakim: -5 } } },
      { etiket: 'Dal döşe, asıl', ipucu: 'Çamura batarsın, incinebilirsin', zar: { beceri: 'surus', taban: 0.5 },
        iyi: { metin: 'Araba çıktı. Çizmenin teki orada kaldı ama araba çıktı.', etki: { yorgunluk: 12, bakim: -25, puan: 1, xp: 'surus' } },
        kotu: { metin: 'Araba akşama doğru çıktı, belin de öyle. Bugünlük bu kadar.', etki: { yorgunluk: 20, saglik: -10, bakim: -30, dur: true, xp: 'surus' } } },
    ],
  },
  {
    id: 'gezgin-berber', baslik: 'Gezgin Berber', yer: ['hepsi'],
    metin: 'Katırının sırtında aynası, elinde usturasıyla bir berber yanaşıyor. Sakalına bakıp "Geç kalmamışız" diyor.',
    secenekler: [
      { etiket: 'Tam bakım yaptır', ipucu: '40 kredi, tertemiz olursun', iyi: { metin: 'Kolonya gözünü yaktı ama artık tüccara benziyorsun.', etki: { kredi: -40, bakim: 30 } } },
      { etiket: 'Yalnızca dedikodu al', ipucu: 'Bilgi işe yarar ya da yanıltır', zar: { beceri: 'konusma', taban: 0.55 },
        iyi: { metin: 'Hangi hanın alıcısı cömert, öğrendin. Berberler her şeyi bilir.', etki: { kredi: 60, puan: 1, xp: 'konusma' } },
        kotu: { metin: 'Dediği han üç yıl önce kapanmış. Boşuna saptın.', etki: { yorgunluk: 14, erzak: -1, xp: 'konusma' } } },
      { etiket: 'Katırının nalını düzelt', ipucu: 'Yorar, karşılığında tıraş', iyi: { metin: 'Sen nalı çaktın, o saçını kesti. İkiniz de makul iş çıkardınız.', etki: { yorgunluk: 10, bakim: 15, itibar: 2, xp: 'bakim' } } },
    ],
  },
  {
    id: 'koyun-surusu', baslik: 'Bin Koyun Bir Çoban', yer: ['yol', 'bozkir'],
    metin: 'Yolu uçtan uca koyun kaplamış. Çoban acele etmiyor, koyunlar da bu konuda onu örnek alıyor.',
    secenekler: [
      { etiket: 'Çobanla oturup bekle', ipucu: 'Gün biter, karnın doyar', iyi: { metin: 'Peynir, ekmek, uzun sessizlikler. Son koyun akşam geçti.', etki: { dur: true, erzak: 3, saglik: 5, yorgunluk: -12 } } },
      { etiket: 'Sürünün içinden süz', ipucu: 'Sürü ürkerse tazminat ödersin', zar: { beceri: 'surus', taban: 0.5 },
        iyi: { metin: 'Koyunlar su gibi iki yana açıldı. Çoban şapkasını çıkardı.', etki: { puan: 1, itibar: 2, xp: 'surus' } },
        kotu: { metin: 'Bin koyun bin yöne gitti. Toplama masrafı sana yazıldı.', etki: { kredi: -70, itibar: -4, yorgunluk: 10, xp: 'surus' } } },
      { etiket: 'Yün pazarlığı aç', ipucu: 'Kâr da olur, yünle de kalırsın', zar: { beceri: 'piyasa', taban: 0.5 },
        iyi: { metin: 'Yünü ucuza aldın, ilk dokumacıya kârla verdin.', etki: { kredi: 75, yorgunluk: 6, xp: 'piyasa' } },
        kotu: { metin: 'Yünün yarısı dikenmiş. Çoban bunu övünerek söylemişti, dinlememişsin.', etki: { kredi: -50, yorgunluk: 6, xp: 'piyasa' } } },
    ],
  },
  {
    id: 'eski-kule', baslik: 'Kum Altındaki Rüzgâr Kulesi', yer: ['col', 'arazi'],
    metin: 'Kumdan eski bir rüzgâr kulesinin ucu çıkmış. İçinden serin hava geliyor, bir de kilitli bir sandık görünüyor.',
    secenekler: [
      { etiket: 'İçeri inip sandığı çıkar', ipucu: 'Göçük riski, yaralanabilirsin', zar: { beceri: 'bakim', taban: 0.4 },
        iyi: { metin: 'Sandıktan eski sikkeler ve bir çorap çıktı. Çorabı bıraktın.', etki: { kredi: 150, puan: 2, bakim: -12, xp: 'bakim' } },
        kotu: { metin: 'Merdiven seni taşımadı. Sandık hâlâ aşağıda, gururun da.', etki: { saglik: -18, bakim: -15, xp: 'bakim' } } },
      { etiket: 'Serinliğinde dinlen', ipucu: 'Gün biter, hayvanlar toparlar', iyi: { metin: 'Çölün ortasında hırka aradın. Hayvanlar gitmek istemedi.', etki: { dur: true, yorgunluk: -28, saglik: 5, erzak: -1 } } },
      { etiket: 'Yerini şehre bildir', ipucu: 'Yazışma 15 kredi, itibar artar', iyi: { metin: 'Kule kayda geçti. Rapora adını yanlış yazmışlar ama niyet iyi.', etki: { kredi: -15, itibar: 7, puan: 1 } } },
    ],
  },
  {
    id: 'yolda-yolcu', baslik: 'Trenini Kaçıran Yolcu', yer: ['yol', 'arazi'],
    metin: 'Bavulunun üstünde oturan bir yolcu, haftalık treni üç dakikayla kaçırmış. Bir sonraki için erken geldiğini söylüyor.',
    secenekler: [
      { etiket: 'Ücretle arabaya al', ipucu: '60 kredi gelir, 2 erzak gider', iyi: { metin: 'Parasını peşin verdi. Yol boyunca tarifelerden söz etti.', etki: { kredi: 60, erzak: -2, yorgunluk: 6 } } },
      { etiket: 'Bedavaya götür', ipucu: '2 erzak gider, itibar artar', iyi: { metin: 'Şehre varınca seni herkese anlattı. Biraz da abarttı.', etki: { erzak: -2, itibar: 8, yorgunluk: 6 } } },
      { etiket: 'Treni yakalamayı dene', ipucu: 'Hayvanlar çok yorulur, ödül büyük', zar: { beceri: 'surus', taban: 0.35 },
        iyi: { metin: 'Trene rampada yetiştiniz. Yolcu atladı, kesesi sende kaldı.', etki: { kredi: 150, yorgunluk: 22, puan: 3, xp: 'surus' } },
        kotu: { metin: 'Son vagon el salladı. Yolcu yine bavulunun üstüne oturdu.', etki: { yorgunluk: 25, xp: 'surus' } } },
    ],
  },
];

export interface Soru { soru: string; secenekler: [string, string, string]; dogru: 0 | 1 | 2; bilgi: string }

export const SORULAR: Soru[] = [
  { soru: '"İpek Yolu" adını 19. yüzyılda yaygınlaştıran coğrafyacı kimdir?', secenekler: ['Ferdinand von Richthofen', 'Alexander von Humboldt', 'Gerardus Mercator'], dogru: 0, bilgi: 'Alman coğrafyacı Richthofen terimi 1877\'de kullanarak yaygınlaştırdı.' },
  { soru: 'İstanbul\'daki Kapalıçarşı\'nın yapımı hangi padişah döneminde başladı?', secenekler: ['III. Selim', 'Fatih Sultan Mehmet', 'II. Mahmut'], dogru: 1, bilgi: 'Çarşının çekirdeği olan bedesten, 15. yüzyılda Fatih döneminde yapıldı.' },
  { soru: 'İstanbul Boğazı hangi iki denizi birbirine bağlar?', secenekler: ['Ege ile Akdeniz', 'Marmara ile Ege', 'Karadeniz ile Marmara'], dogru: 2, bilgi: 'Boğaz, kuzeydeki Karadeniz\'i güneydeki Marmara Denizi\'ne bağlar.' },
  { soru: 'Tiflis hangi nehrin kıyısında kuruludur?', secenekler: ['Volga', 'Kura', 'Tuna'], dogru: 1, bilgi: 'Kura Nehri Tiflis\'in içinden geçer ve Hazar Denizi\'ne dökülür.' },
  { soru: 'Tiflis\'in eski mahallesi Abanotubani neyle ünlüdür?', secenekler: ['Kükürtlü hamamlar', 'Tuz madenleri', 'Deniz fenerleri'], dogru: 0, bilgi: 'Mahalle, doğal sıcak su kaynaklarıyla beslenen kükürtlü hamamlarıyla bilinir.' },
  { soru: 'Bakü hangi denizin kıyısındadır?', secenekler: ['Karadeniz', 'Kızıldeniz', 'Hazar Denizi'], dogru: 2, bilgi: 'Bakü, Hazar\'a uzanan Abşeron Yarımadası\'nda yer alır.' },
  { soru: 'Bakü\'nün İçerişehir bölgesindeki ünlü tarihî yapı hangisidir?', secenekler: ['Kız Kalesi', 'Galata Kulesi', 'Registan'], dogru: 0, bilgi: 'Taş bir kule olan Kız Kalesi, Bakü\'nün simgelerinden biridir.' },
  { soru: 'Bağdat hangi nehrin iki yakasına yayılır?', secenekler: ['Nil', 'İndus', 'Dicle'], dogru: 2, bilgi: 'Dicle şehrin ortasından geçer; Fırat ise daha batıdadır.' },
  { soru: 'Bağdat 762 yılında hangi hanedanın başkenti olarak kuruldu?', secenekler: ['Safeviler', 'Abbasiler', 'Timurlular'], dogru: 1, bilgi: 'Abbasi hükümdarı Mansur şehri yeni başkent olarak kurdurdu.' },
  { soru: '20. yüzyılın başında Dubai\'nin başlıca geçim kaynaklarından biri neydi?', secenekler: ['İnci avcılığı', 'Çay tarımı', 'Kürk ticareti'], dogru: 0, bilgi: 'Dalgıçların çıkardığı doğal inciler bölgenin önemli ihraç malıydı.' },
  { soru: 'Dubai\'de haliçte yolcu taşıyan geleneksel ahşap teknenin adı nedir?', secenekler: ['Gondol', 'Abra', 'Sampan'], dogru: 1, bilgi: 'Abralar, Deira ile Bur Dubai yakaları arasında yolcu taşır.' },
  { soru: 'Tahran hangi sıradağların güney eteklerindedir?', secenekler: ['Himalayalar', 'Toroslar', 'Elburz'], dogru: 2, bilgi: 'Elburz Dağları, Tahran ile Hazar kıyısı arasında yükselir.' },
  { soru: 'Semerkant\'ın üç anıtsal medreseyle çevrili ünlü meydanı hangisidir?', secenekler: ['Nakş-ı Cihan', 'Registan', 'Tiananmen'], dogru: 1, bilgi: 'Registan\'ı Uluğ Bey, Şirdar ve Tilla Kari medreseleri çevreler.' },
  { soru: 'Semerkant 14. yüzyılda hangi hükümdarın başkentiydi?', secenekler: ['Timur', 'Kubilay Han', 'Ekber Şah'], dogru: 0, bilgi: 'Timur, Semerkant\'ı imparatorluğunun merkezi yapıp anıtsal yapılarla donattı.' },
  { soru: 'Orta Çağ\'da Semerkant hangi ürünün üretimiyle ün kazandı?', secenekler: ['Porselen', 'Zeytinyağı', 'Kâğıt'], dogru: 2, bilgi: 'Semerkant kâğıdı kalitesiyle tanınır, uzak şehirlere satılırdı.' },
  { soru: 'Kaşgar hangi çölün batı kenarındadır?', secenekler: ['Taklamakan', 'Sahra', 'Karakum'], dogru: 0, bilgi: 'Taklamakan\'ı kuzeyden ve güneyden dolaşan yollar Kaşgar\'da birleşirdi.' },
  { soru: 'Almatı\'nın adı hangi meyveyle ilişkilendirilir?', secenekler: ['Nar', 'Elma', 'İncir'], dogru: 1, bilgi: 'Kazakçada "alma" elma demektir; yabani elma ormanları şehre yakındır.' },
  { soru: 'Almatı\'nın güneyinde hangi dağ sistemi yükselir?', secenekler: ['Kafkaslar', 'Zagroslar', 'Tanrı Dağları'], dogru: 2, bilgi: 'Şehir, Tanrı Dağları\'nın bir kolu olan İle Aladağı\'nın eteğindedir.' },
  { soru: 'Karaçi hangi ülkenin en büyük liman şehridir?', secenekler: ['Pakistan', 'İran', 'Bangladeş'], dogru: 0, bilgi: 'Karaçi, Pakistan\'ın Umman Denizi kıyısındaki en kalabalık şehridir.' },
  { soru: 'Delhi hangi nehrin kıyısındadır?', secenekler: ['Mekong', 'Yamuna', 'Ceyhun'], dogru: 1, bilgi: 'Yamuna, Ganj\'ın en büyük kollarından biridir ve Delhi\'den geçer.' },
  { soru: 'Mumbai\'nin 1995\'e kadar kullanılan resmî adı neydi?', secenekler: ['Madras', 'Kalküta', 'Bombay'], dogru: 2, bilgi: 'Şehrin İngilizcedeki resmî adı 1995\'te Bombay\'dan Mumbai\'ye çevrildi.' },
  { soru: 'Bangkok\'un içinden geçen nehir hangisidir?', secenekler: ['Chao Phraya', 'Yangtze', 'Ganj'], dogru: 0, bilgi: 'Chao Phraya, Bangkok\'tan geçip Tayland Körfezi\'ne dökülür.' },
  { soru: 'Singapur hangi önemli deniz geçidinin güneydoğu ucuna yakındır?', secenekler: ['Hürmüz Boğazı', 'Malakka Boğazı', 'Bering Boğazı'], dogru: 1, bilgi: 'Malakka Boğazı, Hint Okyanusu ile Güney Çin Denizi arasındaki ana geçittir.' },
  { soru: 'Singapur adının Sanskritçe kökeni ne anlama gelir?', secenekler: ['Altın liman', 'İnci adası', 'Aslan şehri'], dogru: 2, bilgi: '"Simha" aslan, "pura" şehir demektir.' },
  { soru: 'Xi\'an yakınındaki Terrakotta Ordusu hangi hükümdarın mezarı için yapıldı?', secenekler: ['Kubilay Han', 'Qin Shi Huang', 'Han Wudi'], dogru: 1, bilgi: 'Pişmiş toprak askerler, Çin\'in ilk imparatoruna eşlik etsin diye yapıldı.' },
  { soru: 'İpek Yolu\'nun önemli başkenti Çang\'an bugün hangi şehirdir?', secenekler: ['Şanghay', 'Pekin', 'Xi\'an'], dogru: 2, bilgi: 'Çang\'an, Han ve Tang dönemlerinde başkentlik yapmış, bugünkü Xi\'an\'dır.' },
  { soru: 'Şanghay hangi büyük nehrin ağzına yakındır?', secenekler: ['Yangtze', 'Sarı Irmak', 'Amur'], dogru: 0, bilgi: 'Asya\'nın en uzun nehri Yangtze, Şanghay yakınında denize ulaşır.' },
  { soru: 'Şanghay\'ın tarihî rıhtımı Bund hangi nehrin kıyısındadır?', secenekler: ['Mekong', 'Huangpu', 'İnci Nehri'], dogru: 1, bilgi: 'Huangpu şehri ikiye böler; Bund batı yakasında uzanır.' },
  { soru: 'İpek böceği başlıca hangi ağacın yaprağıyla beslenir?', secenekler: ['Dut', 'Çınar', 'Ceviz'], dogru: 0, bilgi: 'Evcil ipek böceğinin temel besini, özellikle ak dutun yaprağıdır.' },
  { soru: 'Çift hörgüçlü deveye ne ad verilir?', secenekler: ['Hecin devesi', 'Lama', 'Baktriya devesi'], dogru: 2, bilgi: 'Baktriya devesi soğuğa dayanıklıdır; tek hörgüçlü olana hecin denir.' },
  { soru: 'Devenin hörgücünde ne depolanır?', secenekler: ['Su', 'Yağ', 'Süt'], dogru: 1, bilgi: 'Hörgüç, yiyecek azaldığında enerjiye dönüşen yağ dokusudur.' },
  { soru: 'Kervansarayların temel işlevi neydi?', secenekler: ['Yolculara ve hayvanlara konaklama', 'Gemi yapımı', 'Para basımı'], dogru: 0, bilgi: 'Kervanlar bu yapılarda geceler, hayvanlarını dinlendirir ve ticaret yapardı.' },
  { soru: 'MÖ 2. yüzyılda Han sarayının Orta Asya\'ya gönderdiği ünlü elçi kimdir?', secenekler: ['Zheng He', 'Konfüçyüs', 'Zhang Qian'], dogru: 2, bilgi: 'Zhang Qian\'ın raporları batıdaki ülkelerle temasın kapısını açtı.' },
  { soru: 'Safran hangi bitkiden elde edilir?', secenekler: ['Bir çiğdem türünden', 'Zencefil kökünden', 'Nar kabuğundan'], dogru: 0, bilgi: 'Safran, Crocus sativus çiçeğinin elle toplanan kırmızı tepecikleridir.' },
  { soru: 'Marco Polo hangi şehrin tüccar ailelerinden birindendi?', secenekler: ['Lizbon', 'Venedik', 'Marsilya'], dogru: 1, bilgi: 'Venedikli Polo, 13. yüzyılda Kubilay Han\'ın ülkesine yolculuğuyla tanınır.' },
  { soru: 'Lapis lazulinin en ünlü tarihî madenleri nerededir?', secenekler: ['Tayland\'da Phuket', 'Hindistan\'da Kerala', 'Afganistan\'da Bedahşan'], dogru: 2, bilgi: 'Bedahşan\'ın lacivert taşı binlerce yıldır uzak ülkelere satılmıştır.' },
];

export interface Huy { id: string; ad: string; aciklama: string }

export const YOLDAS_ADLARI: string[] = [
  'Defne', 'Kerem', 'Nino', 'Giorgi', 'Leyla', 'Rauf', 'Şirin', 'Behram',
  'Gülnara', 'Timur', 'Aruzhan', 'Kabir', 'Meera', 'Somchai', 'Mei', 'Jian',
];

export const HAYVAN_ADLARI: string[] = [
  'Karabiber', 'Tarçın', 'Lokum', 'Poyraz', 'Lodos', 'Fındık', 'Paşa', 'Boncuk', 'Yıldız', 'Duman',
  'Zeytin', 'Kestane', 'Pekmez', 'Safran', 'Bulut', 'Şimşek', 'Tembel', 'Nazlı', 'Karamel', 'Çakıl',
  'Kaymak', 'Susam', 'Fırtına', 'Leblebi', 'Aksak', 'Efendi', 'Ayaz', 'Ceviz', 'Pamuk', 'Bakır',
  'Gölge', 'Simit', 'Kısmet', 'Kehribar', 'Dikkafa', 'Üzüm', 'Rüzgâr', 'Helva', 'Menekşe', 'Çıngırak',
];

export const RAKIP_LAFLARI: string[] = [
  'Pazara vardım. Sana da tozumu bıraktım.',
  'İpeğin iyisini aldım. Kalanı da fena sayılmaz, sen al.',
  'Haritan ters mi duruyor? Bir kontrol et istersen.',
  'Hancı seni sordu. Borcun varmış galiba.',
  'Devem seni geçerken esnedi. Üstüne alınma.',
  'Kelime başı ücret ödüyorum, yine de yazayım: Geç kaldın.',
  'Fiyatları yükselttim. Teşekküre gerek yok.',
  'Yolda bir nal buldum. Seninse uğurun bende.',
  'Acele etme. Ben ettim, yeterli.',
  'Bu kez iyi kâr ettin. Tekrarı olmasın.',
];
