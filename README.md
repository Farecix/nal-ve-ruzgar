# Nal ve Rüzgâr (taslak 0.2)

Motorun hiç icat edilmediği kurgu dünya Yedirüzgâr'da geçen ticaret ve strateji oyunu. Tek kişi, aynı ekranda 2-4 kişi ya da claude.ai sayfasında online oynanır.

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
| `src/arayuz/oda.ts` | Online oda (claude.ai sayfasının ortak veri deposu) |

## Blender modeli ekleme
1. Modeli glTF Binary (`.glb`) olarak dışa aktar.
2. `src/assets/models/` içine şu adlardan biriyle koy. Kod değişikliği gerekmez, taslak modelin yerine geçer.
   - Araçlar: `araba`, `deve`, `ulak`, `okuz`, `balon`, `gemi`, `merkez`
   - Şehirler: `nal kuz ard kum tuz kor kar sel gok ipe saf bah keh mer inc fen sis`
3. Ölçü: 1 Blender birimi = bir altıgenin genişliği. Araç yaklaşık 0,5 birim uzunlukta, şehir en fazla 0,9 birim genişlikte olsun.
4. Merkez noktası yerde (0,0,0). Araçlar +X yönüne baksın. "+Y Up" seçeneği açık kalsın.
5. Hedef: araç başına 3.000, şehir başına 8.000 üçgenin altı.

## Siteyi güncelleme
Oyunun oynanan sürümü `gh-pages` dalındaki `index.html` dosyasıdır. `npm run build` sonrası oluşan `dist/index.html` oraya kopyalanınca site kendiliğinden yenilenir.
