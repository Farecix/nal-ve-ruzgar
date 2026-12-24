export type Beceri = 'konusma' | 'surus' | 'bakim' | 'piyasa';
export interface Etki { kredi?: number; puan?: number; itibar?: number; yorgunluk?: number; saglik?: number; erzak?: number; yukKaybi?: number; dur?: boolean; bakim?: number; xp?: Beceri; /** Karanlık nam */ nam?: number; /** Zorla alınan para: yetmezse mala el konur, kalanı borç yazılır */ harac?: 'cete' | 'deniz' | 'kapi' }
export interface Sonuc { metin: string; etki: Etki }
export interface Secenek { /** Eski bir borcun hesabı */ hesap?: { tur: string; yer: string }; /** Pis iş: seçilen rakibin başına bela açar */ suc?: { hedef: number; oran: number }; etiket: string; ipucu: string; zar?: { beceri: Beceri; taban: number }; iyi: Sonuc; kotu?: Sonuc }
export interface Olay { id: string; baslik: string; metin: string; yer: ('yol' | 'arazi' | 'col' | 'bozkir' | 'hepsi' | 'deniz' | 'savas' | 'kar' | 'orman' | 'devriye')[]; secenekler: Secenek[] }

export const OLAYLAR: Olay[] = [
  {
    id: 'eskiya', baslik: 'Yol Kesenler', yer: ['yol', 'arazi'],
    metin: 'Dört atlı yolu kapatmış. En öndeki, geçiş ücreti topladıklarını söylüyor; makbuz sorunca biraz alınıyor.',
    secenekler: [
      { etiket: 'Parayı ver, geç', ipucu: '105 sikke gider, yük güvende', iyi: { metin: 'Parayı iki kez saydılar, iyi yolculuklar dilediler. En azından kibardılar. Biri yüzünü uzun uzun inceledi.', etki: { kredi:-105, nam: 7, harac: 'cete' } } },
      { etiket: 'Lafla yumuşat', ipucu: 'Tutmazsa yükten pay alırlar', zar: { beceri: 'konusma', taban: 0.4 },
        iyi: { metin: 'Öndekinin amcasını tanıyormuşsun. Tanımıyorsun ama artık fark etmez.', etki: { puan: 1, xp: 'konusma' } },
        kotu: { metin: 'Amcası yokmuş. Yükün bir kısmını indirip gittiler.', etki: { yukKaybi: 0.2, xp: 'konusma', nam: -2, harac: 'cete' } } },
      { etiket: 'Dizginleri şaklat, kaç', ipucu: 'Hayvanlar yorulur, araba devrilebilir', zar: { beceri: 'surus', taban: 0.45 },
        iyi: { metin: 'Toz bulutu dağıldığında arkanda yalnızca küfür sesleri kaldı.', etki: { yorgunluk: 15, puan: 2, xp: 'surus', nam: -7 } },
        kotu: { metin: 'Araba hendeğe girdi. Yükün bir kısmı onlara, morluklar sana kaldı.', etki: { yorgunluk: 20, saglik: -10, yukKaybi: 0.15, xp: 'surus', nam: -4, harac: 'cete' } } },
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
      { etiket: 'Köylülere tamir ettir', ipucu: '85 sikke, adın iyi anılır', iyi: { metin: 'Öğlene kalmadan kalaslar çakıldı. Köprüye senin adını vermeyi düşünüyorlar.', etki: { kredi:-85, itibar: 6 } } },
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
      { etiket: 'Yoldan baytar çağır', ipucu: '95 sikke, kesin çözüm', iyi: { metin: 'Baytar hayvana baktı, sonra sana baktı. İkinize de aynı çayı yazdı.', etki: { kredi:-95, yorgunluk: -15, saglik: 3 } } },
      { etiket: 'Bugün dinlendir', ipucu: 'Gün biter, 2 erzak gider', iyi: { metin: 'Gölgede uzun bir gün geçti. Akşama doğru yem torbasını kendisi istedi.', etki: { dur: true, erzak: -2, yorgunluk: -20 } } },
    ],
  },
  {
    id: 'sahte-mal', baslik: 'Fazla Ucuz İpek', yer: ['yol', 'bozkir'],
    metin: 'Bir satıcı yarı fiyatına "hakiki ipek" öneriyor. Kumaş güzel parlıyor, adam ise fazla terliyor.',
    secenekler: [
      { etiket: 'Kumaşı incele, al', ipucu: 'Sahteyse 95 sikke kaybedersin', zar: { beceri: 'piyasa', taban: 0.4 },
        iyi: { metin: 'Sahteleri ayırıp gerçek topu aldın. İlk handa kârıyla sattın.', etki: { kredi:125, puan: 1, xp: 'piyasa' } },
        kotu: { metin: 'İlk yağmurda boyası aktı. Artık çok pahalı bir toz bezin var.', etki: { kredi:-95, xp: 'piyasa' } } },
      { etiket: 'Çarşı ağasına bildir', ipucu: 'İtibar artar, ifade vermek yorar', iyi: { metin: 'Üç sayfa ifade verdin. Çarşı esnafı seni artık selamlıyor.', etki: { itibar: 7, erzak: -1, yorgunluk: 5 } } },
      { etiket: 'Teşekkür edip geç', ipucu: 'Risk yok, kazanç da yok', iyi: { metin: 'Arkandan fiyatı üç kez daha düşürdü. Doğru karar verdin galiba.', etki: {} } },
    ],
  },
  {
    id: 'telgraf-hatti', baslik: 'Kopuk Telgraf Hattı', yer: ['yol', 'bozkir'],
    metin: 'Telgraf teli iki direk arasında yerde yatıyor. Üstüne konacak yer bulamayan kargalar da durumdan şikâyetçi.',
    secenekler: [
      { etiket: 'Direğe çıkıp bağla', ipucu: 'Düşme riski var', zar: { beceri: 'bakim', taban: 0.45 },
        iyi: { metin: 'Hat açıldı. İlk gelen mesaj sana teşekkür, ikincisi hava durumu.', etki: { itibar: 8, kredi:38, puan: 1, xp: 'bakim' } },
        kotu: { metin: 'Direkten beklediğinden hızlı indin. Tel hâlâ yerde.', etki: { saglik: -14, xp: 'bakim' } } },
      { etiket: 'İstasyona haber götür', ipucu: 'Sapma yorar, itibar kazandırır', iyi: { metin: 'Memur haberi deftere yazdı, sana da demli bir çay koydu.', etki: { itibar: 4, yorgunluk: 12 } } },
      { etiket: 'Teli toplayıp sat', ipucu: '85 sikke gelir, itibar düşer', iyi: { metin: 'Bakır iyi para etti. Meğer haber yayılmak için tele ihtiyaç duymuyormuş.', etki: { kredi:85, itibar: -10 } } },
    ],
  },
  {
    id: 'at-yarisi', baslik: 'Bozkırda Yarış Günü', yer: ['bozkir'],
    metin: 'Obada at yarışı şenliği var. Kazanlar kaynıyor, herkes kendi atının rüzgârdan hızlı olduğuna yemin ediyor.',
    secenekler: [
      { etiket: 'Yarışa katıl', ipucu: '38 sikke giriş, at çok yorulur', zar: { beceri: 'surus', taban: 0.35 },
        iyi: { metin: 'Bir burun farkla birinci geldin. Burun atındı, ödül senin.', etki: { kredi:160, itibar: 6, yorgunluk: 18, puan: 2, xp: 'surus' } },
        kotu: { metin: 'Sonuncu oldun ama en çok alkışı sen aldın. Kötü niyetli değillerdi.', etki: { kredi:-38, yorgunluk: 20, xp: 'surus' } } },
      { etiket: 'Tezgâh aç', ipucu: 'Az kazanç, gün biter', iyi: { metin: 'Eyer süsü, ip, kuru kayısı. Kalabalık ne bulduysa aldı.', etki: { kredi:85, dur: true, erzak: -1, xp: 'piyasa' } } },
      { etiket: 'Sofraya otur, yola çık', ipucu: 'Erzak artar, üstün başın yağlanır', iyi: { metin: 'Üç kez "doydum" dedin, üçüne de inanmadılar. Yanına azık verdiler.', etki: { erzak: 3, saglik: 4, bakim: -12 } } },
    ],
  },
  {
    id: 'baloncu', baslik: 'Ağaçtaki Baloncu', yer: ['arazi', 'bozkir'],
    metin: 'Bir sıcak hava balonu tek ağaca takılmış. Sepetteki yolcu, bunun planlı bir iniş olduğunda ısrar ediyor.',
    secenekler: [
      { etiket: 'Balonu halatla indir', ipucu: 'Yorar, kumaş yırtılabilir', zar: { beceri: 'bakim', taban: 0.5 },
        iyi: { metin: 'Balon tek parça indi. Baloncu sana ilerideki yolu ve bir kese parayı verdi.', etki: { kredi:95, yorgunluk: 8, puan: 2, xp: 'bakim' } },
        kotu: { metin: 'Kumaş boydan boya yırtıldı. Masrafı bölüştünüz, sessizliği de.', etki: { kredi:-38, yorgunluk: 10, xp: 'bakim' } } },
      { etiket: 'En yakın şehre bırak', ipucu: '2 erzak gider, itibar artar', iyi: { metin: 'Yol boyunca rüzgârları anlattı. Şehirde ise seni anlattı.', etki: { erzak: -2, itibar: 6 } } },
      { etiket: 'Balon kumaşını satın al', ipucu: 'Kâr da zarar da edebilirsin', zar: { beceri: 'piyasa', taban: 0.5 },
        iyi: { metin: 'Çadırcılar kumaşı kapıştı. Baloncu trenle dönmeye karar vermiş.', etki: { kredi:110, itibar: -2, xp: 'piyasa' } },
        kotu: { metin: 'Kumaş güve yeniğiymiş. Balonun neden indiği de anlaşıldı.', etki: { kredi:-72, xp: 'piyasa' } } },
      { etiket: 'El salla, yoluna bak', ipucu: 'Hiçbir şey olmaz', iyi: { metin: 'O da sana el salladı. İkiniz de işinize döndünüz.', etki: {} } },
    ],
  },
  {
    id: 'kuyu-bekcisi', baslik: 'Kuyunun Bekçisi', yer: ['col'],
    metin: 'Kuyunun başında bir bekçi, bir sandalye, bir de fiyat listesi var. Kova kirası ayrıca yazılmış.',
    secenekler: [
      { etiket: 'Ücreti öde', ipucu: '64 sikke, herkes suya doyar', iyi: { metin: 'Hayvanlar uzun uzun içti. Bekçi kovayı geri alırken kontrol etti.', etki: { kredi:-64, yorgunluk: -15, erzak: 2 } } },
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
      { etiket: 'Yedek tekeri pahalıya sat', ipucu: 'Kâr var, ayıplanırsın', iyi: { metin: 'Fiyatı duyunca tekerlek gibi sarardı. Yine de ödedi.', etki: { kredi:130, itibar: -7 } } },
      { etiket: 'Pazara ondan önce var', ipucu: 'Hayvanlar yorulur, sonuç belirsiz', zar: { beceri: 'piyasa', taban: 0.5 },
        iyi: { metin: 'Onun alıcısı seni bekliyormuş gibi davrandı. Güzel bir sabah.', etki: { kredi:95, yorgunluk: 14, puan: 1, xp: 'piyasa' } },
        kotu: { metin: 'Alıcı sadık çıktı, rakibini bekleyecekmiş. Boşuna ter döktün.', etki: { yorgunluk: 16, xp: 'piyasa' } } },
    ],
  },
  {
    id: 'kayip-guvercin', baslik: 'Yolunu Şaşırmış Güvercin', yer: ['hepsi'],
    metin: 'Arabaya yorgun bir posta güvercini kondu. Ayağındaki notta "Fiyatlar artmadan sat" yazıyor, gerisi mühürlü.',
    secenekler: [
      { etiket: 'Besle, yoluna gönder', ipucu: '1 erzak gider, itibar artar', iyi: { metin: 'Karnı doyunca yönünü hatırladı. Sahibi iyiliğini duymuş.', etki: { erzak: -1, itibar: 5 } } },
      { etiket: 'Mührü aç, oku', ipucu: 'Kâr edebilir ya da rezil olursun', zar: { beceri: 'piyasa', taban: 0.45 },
        iyi: { metin: 'Notta gerçek fiyatlar varmış. Bilgiyi iyi değerlendirdin.', etki: { kredi:125, puan: 1, itibar: -2, xp: 'piyasa' } },
        kotu: { metin: 'Bilgi geçen aydan kalmaymış. Açık mührü ise herkes fark etti.', etki: { kredi:-38, itibar: -7, xp: 'piyasa' } } },
      { etiket: 'Sahibini bul, teslim et', ipucu: 'Yorucu sapma, küçük ödül', iyi: { metin: 'Sahibi önce güvercine sarıldı, sonra sana ödülünü uzattı.', etki: { kredi:52, yorgunluk: 14, itibar: 2 } } },
    ],
  },
  {
    id: 'kervansaray', baslik: 'Kervansarayda Gece', yer: ['yol', 'col', 'bozkir'],
    metin: 'Gaz lambaları yanmış, avluda çorba kokusu var. Hancı iki tür oda sunuyor: pahalı olan ve horlayanların olduğu.',
    secenekler: [
      { etiket: 'İyi oda ve hamam', ipucu: '85 sikke, bugün burada kalırsın', iyi: { metin: 'Sıcak su, temiz çarşaf, sessizlik. Aynadaki kişiyi zor tanıdın.', etki: { kredi:-85, dur: true, bakim: 30, saglik: 12, yorgunluk: -22 } } },
      { etiket: 'Ortak odada sohbet et', ipucu: '22 sikke, sohbet para da götürebilir', zar: { beceri: 'konusma', taban: 0.5 },
        iyi: { metin: 'Bir tüccar sana iyi bir alıcı fısıldadı. Horlama da ritmikti.', etki: { kredi:72, dur: true, yorgunluk: -12, xp: 'konusma' } },
        kotu: { metin: 'Tavla dostluğuna başladı, parasına bitti. Uyku da yarım kaldı.', etki: { kredi:-72, dur: true, yorgunluk: -5, xp: 'konusma' } } },
      { etiket: 'Çorbanı iç, devam et', ipucu: '22 sikke, gece yolu yorar', iyi: { metin: 'Çorba güzeldi. Hancı, yatağın daha da güzel olduğunu ima etti.', etki: { kredi:-22, saglik: 3, yorgunluk: 8 } } },
      { etiket: 'Ahırda, samanın üstünde yat', ipucu: 'Bedava, ama üstün başın belli eder', iyi: { metin: 'Atlardan biri horluyordu. Muhtemelen atlardan biriydi.', etki: { dur: true, bakim: -20, yorgunluk: -8 } } },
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
      { etiket: 'Göçerlerden yakacak al', ipucu: '52 sikke, rahat bir gece', iyi: { metin: 'Ateş sabaha kadar sürdü. Yanında ikram edilen süt de sıcaktı.', etki: { kredi:-52, saglik: 6, yorgunluk: -10 } } },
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
      { etiket: 'Ek harcı öde', ipucu: '72 sikke, hemen geçersin', iyi: { metin: 'Üç damga, iki imza, bir iç çekiş. Yol açık.', etki: { kredi:-72 } } },
      { etiket: 'Yönetmeliği hatırlat', ipucu: 'Ters teperse ceza yersin', zar: { beceri: 'konusma', taban: 0.45 },
        iyi: { metin: 'Maddeyi ezbere okudun. Memur duygulandı, harcı da sildi.', etki: { itibar: 4, puan: 1, xp: 'konusma' } },
        kotu: { metin: 'O madde değişmiş. Yenisini sana yavaş yavaş, cezasıyla okudu.', etki: { kredi:-125, itibar: -3, xp: 'konusma', harac: 'kapi' } } },
      { etiket: 'Sıranı bekle', ipucu: 'Gün biter, 1 erzak gider', iyi: { metin: 'Akşama doğru mürekkep yeterince kurumuş sayıldı.', etki: { dur: true, erzak: -1, yorgunluk: -12 } } },
    ],
  },
  {
    id: 'camur', baslik: 'Dingile Kadar Çamur', yer: ['arazi', 'bozkir'],
    metin: 'Yağmur yolu yoğurmuş, araba dingiline kadar gömülü. Yoldan geçen bir öküz sana mesleki bir ilgiyle bakıyor.',
    secenekler: [
      { etiket: 'Yükün bir kısmını bırak', ipucu: 'Yükün onda biri gider', iyi: { metin: 'Araba hafifledi, hemen çıktı. Arkana bakmamaya çalıştın.', etki: { yukKaybi: 0.1 } } },
      { etiket: 'Öküz kirala', ipucu: '64 sikke, yük kalır', iyi: { metin: 'Öküz bir kez asıldı, bitti. Sahibi parayı saatlik hesapladı.', etki: { kredi:-64, bakim: -5 } } },
      { etiket: 'Dal döşe, asıl', ipucu: 'Çamura batarsın, incinebilirsin', zar: { beceri: 'surus', taban: 0.5 },
        iyi: { metin: 'Araba çıktı. Çizmenin teki orada kaldı ama araba çıktı.', etki: { yorgunluk: 12, bakim: -25, puan: 1, xp: 'surus' } },
        kotu: { metin: 'Araba akşama doğru çıktı, belin de öyle. Bugünlük bu kadar.', etki: { yorgunluk: 20, saglik: -10, bakim: -30, dur: true, xp: 'surus' } } },
    ],
  },
  {
    id: 'gezgin-berber', baslik: 'Gezgin Berber', yer: ['hepsi'],
    metin: 'Katırının sırtında aynası, elinde usturasıyla bir berber yanaşıyor. Sakalına bakıp "Geç kalmamışız" diyor.',
    secenekler: [
      { etiket: 'Tam bakım yaptır', ipucu: '38 sikke, tertemiz olursun', iyi: { metin: 'Kolonya gözünü yaktı ama artık tüccara benziyorsun.', etki: { kredi:-38, bakim: 30 } } },
      { etiket: 'Yalnızca dedikodu al', ipucu: 'Bilgi işe yarar ya da yanıltır', zar: { beceri: 'konusma', taban: 0.55 },
        iyi: { metin: 'Hangi hanın alıcısı cömert, öğrendin. Berberler her şeyi bilir.', etki: { kredi:72, puan: 1, xp: 'konusma' } },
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
        kotu: { metin: 'Bin koyun bin yöne gitti. Toplama masrafı sana yazıldı.', etki: { kredi:-85, itibar: -4, yorgunluk: 10, xp: 'surus' } } },
      { etiket: 'Yün pazarlığı aç', ipucu: 'Kâr da olur, yünle de kalırsın', zar: { beceri: 'piyasa', taban: 0.5 },
        iyi: { metin: 'Yünü ucuza aldın, ilk dokumacıya kârla verdin.', etki: { kredi:85, yorgunluk: 6, xp: 'piyasa' } },
        kotu: { metin: 'Yünün yarısı dikenmiş. Çoban bunu övünerek söylemişti, dinlememişsin.', etki: { kredi:-64, yorgunluk: 6, xp: 'piyasa' } } },
    ],
  },
  {
    id: 'eski-kule', baslik: 'Kum Altındaki Rüzgâr Kulesi', yer: ['col', 'arazi'],
    metin: 'Kumdan eski bir rüzgâr kulesinin ucu çıkmış. İçinden serin hava geliyor, bir de kilitli bir sandık görünüyor.',
    secenekler: [
      { etiket: 'İçeri inip sandığı çıkar', ipucu: 'Göçük riski, yaralanabilirsin', zar: { beceri: 'bakim', taban: 0.4 },
        iyi: { metin: 'Sandıktan eski sikkeler ve bir çorap çıktı. Çorabı bıraktın.', etki: { kredi:180, puan: 2, bakim: -12, xp: 'bakim' } },
        kotu: { metin: 'Merdiven seni taşımadı. Sandık hâlâ aşağıda, gururun da.', etki: { saglik: -18, bakim: -15, xp: 'bakim' } } },
      { etiket: 'Serinliğinde dinlen', ipucu: 'Gün biter, hayvanlar toparlar', iyi: { metin: 'Çölün ortasında hırka aradın. Hayvanlar gitmek istemedi.', etki: { dur: true, yorgunluk: -28, saglik: 5, erzak: -1 } } },
      { etiket: 'Yerini şehre bildir', ipucu: 'Yazışma 22 sikke, itibar artar', iyi: { metin: 'Kule kayda geçti. Rapora adını yanlış yazmışlar ama niyet iyi.', etki: { kredi:-22, itibar: 7, puan: 1 } } },
    ],
  },
  {
    id: 'yolda-yolcu', baslik: 'Vapurunu Kaçıran Yolcu', yer: ['yol', 'arazi'],
    metin: 'Bavulunun üstünde oturan bir yolcu, haftalık treni üç dakikayla kaçırmış. Bir sonraki için erken geldiğini söylüyor.',
    secenekler: [
      { etiket: 'Ücretle arabaya al', ipucu: '72 sikke gelir, 2 erzak gider', iyi: { metin: 'Parasını peşin verdi. Yol boyunca tarifelerden söz etti.', etki: { kredi:72, erzak: -2, yorgunluk: 6 } } },
      { etiket: 'Bedavaya götür', ipucu: '2 erzak gider, itibar artar', iyi: { metin: 'Şehre varınca seni herkese anlattı. Biraz da abarttı.', etki: { erzak: -2, itibar: 8, yorgunluk: 6 } } },
      { etiket: 'Treni yakalamayı dene', ipucu: 'Hayvanlar çok yorulur, ödül büyük', zar: { beceri: 'surus', taban: 0.35 },
        iyi: { metin: 'Trene rampada yetiştiniz. Yolcu atladı, kesesi sende kaldı.', etki: { kredi:180, yorgunluk: 22, puan: 3, xp: 'surus' } },
        kotu: { metin: 'Son vagon el salladı. Yolcu yine bavulunun üstüne oturdu.', etki: { yorgunluk: 25, xp: 'surus' } } },
    ],
  },
];

export interface Soru { soru: string; secenekler: [string, string, string]; dogru: 0 | 1 | 2; bilgi: string }

export const SORULAR: Soru[] = [
  { soru: 'Bir tüccar 8 sikkeye aldığı malı 10 sikkeye sattı. Kârı maliyetinin yüzde kaçı?', secenekler: ['%20', '%25', '%80'], dogru: 1, bilgi: '2 sikke kâr, 8 sikkenin dörtte biridir.' },
  { soru: 'Deve hörgücünde ne depolar?', secenekler: ['Su', 'Yağ', 'Hava'], dogru: 1, bilgi: 'Hörgüç yağ deposudur. Enerji oradan gelir.' },
  { soru: 'Bir malın arzı azalır, isteyeni aynı kalırsa fiyatı ne olur?', secenekler: ['Düşer', 'Değişmez', 'Yükselir'], dogru: 2, bilgi: 'Az bulunan mal için alıcılar yarışır.' },
  { soru: 'Atın yaşı kabaca neresine bakılarak anlaşılır?', secenekler: ['Dişlerine', 'Kuyruğuna', 'Nalına'], dogru: 0, bilgi: 'Dişler yaşla birlikte aşınır ve şekil değiştirir.' },
  { soru: 'İpek hangi canlının ürünüdür?', secenekler: ['Örümcek', 'İpek böceği tırtılı', 'Arı'], dogru: 1, bilgi: 'Tırtıl, kozasını tek bir uzun iplikle örer.' },
  { soru: 'Camın ana maddesi nedir?', secenekler: ['Kil', 'Kireç', 'Kum'], dogru: 2, bilgi: 'Kumdaki silis yüksek ısıda eriyip cama dönüşür.' },
  { soru: 'Sıcak hava balonu neden yükselir?', secenekler: ['Isınan hava hafifler', 'Ateş yukarı iter', 'Kumaş hafiftir'], dogru: 0, bilgi: 'Isınan hava genleşir ve çevresindeki soğuk havadan daha az yoğun olur.' },
  { soru: 'Üç sikkelik kahveden 7 çuval aldın, 30 sikke verdin. Para üstü kaç?', secenekler: ['9', '7', '12'], dogru: 0, bilgi: '3 çarpı 7, 21 eder.' },
  { soru: 'Pusula iğnesi hangi etkiyle yön gösterir?', secenekler: ['Rüzgâr', 'Dünyanın manyetik alanı', 'Yıldızlar'], dogru: 1, bilgi: 'İğne küçük bir mıknatıstır ve manyetik alana göre döner.' },
  { soru: 'Kervan günde 5 kare gidiyor. 18 kare için kaç gün gerekir?', secenekler: ['3', '4', '5'], dogru: 1, bilgi: 'Üç günde 15 kare olur, kalan 3 kare dördüncü güne sarkar.' },
  { soru: 'Çay ve kahvede uykuyu açan ortak madde nedir?', secenekler: ['Kafein', 'Tuz', 'Demir'], dogru: 0, bilgi: 'İkisinde de doğal olarak kafein bulunur.' },
  { soru: 'Demirin paslanması için ne gerekir?', secenekler: ['Yalnız ısı', 'Su ve hava', 'Yalnız toprak'], dogru: 1, bilgi: 'Demir, nem ve oksijenle birleşince paslanır.' },
  { soru: 'Açık gecede kuzey yarımkürede kuzeyi hangi yıldız gösterir?', secenekler: ['Kutup Yıldızı', 'Çoban Yıldızı', 'Güneş'], dogru: 0, bilgi: 'Kutup Yıldızı neredeyse hep aynı yerde durur.' },
  { soru: 'Güvercin neden haber taşıyabilir?', secenekler: ['Okuma bilir', 'Yuvasına dönmeyi bilir', 'Rüzgârı izler'], dogru: 1, bilgi: 'Posta güvercini uzaktan yuvasını bulur. Bu yüzden tek yönlü çalışır.' },
  { soru: 'Tuz yiyecekleri nasıl korur?', secenekler: ['Soğutur', 'Renklendirir', 'Suyunu çeker'], dogru: 2, bilgi: 'Suyu azalan yiyecekte bakteri zor çoğalır.' },
  { soru: '4 malı 5 sikkeden, 1 malı 10 sikkeden aldın. Ortalama maliyet kaç?', secenekler: ['6', '7,5', '5'], dogru: 0, bilgi: 'Toplam 30 sikke, 5 mala bölünür.' },
  { soru: 'Halıda düğüm sıklığı artınca ne olur?', secenekler: ['Hafifler', 'Desen incelir, emek artar', 'Rengi solar'], dogru: 1, bilgi: 'Sık düğüm daha ince desen ve daha uzun işçilik demektir.' },
  { soru: 'Borçla mal alan tüccarın asıl riski nedir?', secenekler: ['Mal satılmasa da borç durur', 'Mal ağırlaşır', 'Yol uzar'], dogru: 0, bilgi: 'Fiyat düşse bile borcun tutarı değişmez.' },
  { soru: 'Yelkenli rüzgâra karşı nasıl ilerler?', secenekler: ['Dümdüz', 'Hiç ilerleyemez', 'Zikzak çizerek'], dogru: 2, bilgi: 'Böylece rüzgârı hep yandan alır.' },
  { soru: 'Kehribar aslında nedir?', secenekler: ['Volkan taşı', 'Fosilleşmiş reçine', 'Cam'], dogru: 1, bilgi: 'Eski ağaçların reçinesi milyonlarca yılda sertleşir.' },
  { soru: 'Söylentiyi sınamanın en sağlam yolu hangisi?', secenekler: ['Yüksek sesle söyleyene inanmak', 'Birbirinden habersiz iki kişiye sormak', 'İlk duyduğuna güvenmek'], dogru: 1, bilgi: 'Bağımsız kaynaklar aynı şeyi söylüyorsa doğru olma ihtimali artar.' },
  { soru: 'Öküz atı neden ağır yükte geçer?', secenekler: ['Daha hızlıdır', 'Daha az su içer', 'Yavaş ama güçlü ve sabırlı çeker'], dogru: 2, bilgi: 'Öküz ağır yükü uzun süre düşük hızda çekebilir.' },
  { soru: '%50 zam gören mal, sonra %50 ucuzlarsa fiyatı ne olur?', secenekler: ['Eskisiyle aynı', 'Eskisinden az', 'Eskisinden çok'], dogru: 1, bilgi: '10 sikke önce 15, sonra 7,5 olur.' },
  { soru: 'Çölde gündüz sıcak, gece neden soğuktur?', secenekler: ['Kum ışık saçar', 'Rüzgâr durur', 'Nem az olduğu için ısı kaçar'], dogru: 2, bilgi: 'Kuru hava ısıyı tutamaz.' },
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
