# Nal ve Rüzgâr (taslak 0.3)

Motorun hiç icat edilmediği kurgu dünya Yedirüzgâr'da geçen ticaret ve strateji oyunu. Tek kişi, aynı ekranda 2-4 kişi ya da online (oda koduyla, üyeliksiz) oynanır.

**Hemen oyna:** https://farecix.github.io/nal-ve-ruzgar/

Online oda bu adreste çalışmaz, tek başına ve aynı ekranda modları çalışır.

## Çalıştırma
Node.js 20 veya üstü (harita üretmek için 22.18 veya üstü) gerekir.

    npm install
    npm run dev      # tarayıcıda açılır, dosya değişince yenilenir
    npm run build    # dist/index.html: tek dosyalık oyun
    npm test         # kurallar ve denge testi

## Dosyalar
| Yer | Ne var |
|---|---|
| `src/data/veri.ts` | Fiyatlar, araçlar, şehirler, puanlar. Denge ayarı burada |
| `src/data/icerik.ts` | Yol olayları, bilgi soruları, isimler |
| `src/motor/` | Oyun kuralları, görüntüden bağımsız |
| `src/sahne/` | 3D ve 2D harita, taslak modeller |
| `src/arayuz/` | Paneller, sesler, oyun akışı |
| `src/motor/dunya.ts` | Kıtaların, dağların ve nehirlerin biçimi. Değiştirince `npm run harita` çalıştır |
| `scripts/harita-uret.ts` | Dünyayı altıgen oyun verisine çevirir |
| `src/arayuz/oda.ts` | Online oda. claude.ai sayfasında ortak veri deposunu, diğer yerlerde `hat.ts`i kullanır |
| `src/arayuz/hat.ts` | Hesapsız online bağlantı: herkese açık üç MQTT sunucusu, oda koduyla şifreli |

## Blender modelleri
Oyundaki bütün araçlar, şehirler, kasabalar ve ağaçlar Blender'da üretildi.

- `blender/nal-ve-ruzgar.blend`: 29 modelin hepsi, animasyonlarıyla. Blender 5 ile aç.
- `blender/modeller.py`: modelleri üreten betik. `pip install bpy` sonrası `npm run modeller` hepsini yeniden üretir ve elle değiştirdiğin `.glb` dosyalarının üstüne yazar.

Kendi modelini kullanmak için:
1. glTF Binary (`.glb`) olarak dışa aktar ve `src/assets/models/` içindeki aynı adlı dosyayla değiştir.
   - Araçlar: `araba deve ulak okuz balon gemi merkez`
   - Şehirler: `nal kuz ard kum tuz kor kar sel gok ipe saf bah keh mer`, kasabalar: `inc fen sis`
   - Ağaçlar (tek nesne): `palmiye tropik cam yesilcam kaktus`
2. Ölçü: 1 birim = bir altıgenin genişliği. Merkez yerde. Araçlar +X yönüne bakar, limanların iskelesi -Y yönündedir.
3. Animasyonlar NLA izi olarak `dur` ve `yuru` adını taşırsa kendiliğinden oynar.
4. Köşe rengi mor (1, 0, 1) olan yerler oyuncunun rengini alır.

## Siteyi güncelleme
Oyunun oynanan sürümü `gh-pages` dalındaki `index.html` dosyasıdır. `npm run build` sonrası oluşan `dist/index.html` oraya kopyalanınca site kendiliğinden yenilenir.

## 0.4 ile gelenler
- **Şehirler** `scripts/harita-uret.ts` içindeki `S` tablosunda durur: yaklaşık yer, liman mı, kaç altıgen. Şehir merkezden araziye uyarak düzensiz büyür. Evler `ev_<iklim><0-2>.glb` modellerinden serpilir.
- **Ülkeler** `src/data/veri.ts` içindeki `DEVLETLER`. Aynı ülkenin şehirleri tek damga, ortak pazar ve devriyeli yol paylaşır. `devlet:null` bağımsız demektir.
- **Karanlık nam** `motor.ts` içinde `korsanNam`. `baskinUcret`, `baskinPay`, `kirliSecenek` ve `masaVar` ayarlarını belirler.

## 0.5 ile gelenler
- **Hamle süresi** `src/arayuz/kontrol.ts` içinde: `HAMLE_SURE` (90 sn), `AFK` (hareketsizlik cezası), `ATLA` (online'da cevap vermeyenin sırasının geçme süresi).
- **Borçlar** `motor.ts` içinde `tahsil`, `borcYaz`, `hesapOlayi`. Olaylarda zorla alınan para `harac` alanıyla işaretlenir.
- **Olay sıklığı** `olayYok`: turda en fazla bir olay, iki olay arasında en az bir boş gün.
