# Nal ve Rüzgâr (taslak 0.1)

Motorun hiç icat edilmediği alternatif 2026'da geçen ticaret ve strateji oyunu.

## Çalıştırma
Node.js 20 veya üstü gerekir.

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
| `scripts/harita-uret.mjs` | Haritayı gerçek kıyılardan üretir (`npm run harita`) |

## Blender modeli ekleme
1. Modeli glTF Binary (`.glb`) olarak dışa aktar.
2. `src/assets/models/` içine şu adlardan biriyle koy. Kod değişikliği gerekmez, taslak modelin yerine geçer.
   - Araçlar: `araba`, `deve`, `ulak`, `okuz`, `balon`, `gemi`, `tren`, `merkez`
   - Şehirler: `ist tbs bak bgt dub thr smk ksg alm krc del bom bkk sin xia sha`
3. Ölçü: 1 Blender birimi = bir altıgenin genişliği. Araç yaklaşık 0,5 birim uzunlukta, şehir en fazla 0,9 birim genişlikte olsun.
4. Merkez noktası yerde (0,0,0). Araçlar +X yönüne baksın. "+Y Up" seçeneği açık kalsın.
5. Hedef: araç başına 3.000, şehir başına 8.000 üçgenin altı.
