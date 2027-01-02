# Psikolog Aynur Çoban

Türkçe tanıtım sitesi. React, TypeScript, Vite ve Tailwind CSS kullanır. Sunucu uygulaması, randevu kaydı, form ve izleme kodu içermez. İletişim bağlantıları bilgilendirme sayfasına gider.

## Bilgisayarda çalıştırma

Node.js 24 ve npm kurulu olmalı. Proje klasöründe terminal açın.

1. `npm ci` ile kilit dosyasındaki paketleri kurun.
2. `npm run dev` ile geliştirme sunucusunu başlatın. Terminaldeki yerel adresi açın.
3. `npm run build` ile TypeScript kontrolünü yapıp yayın dosyalarını dist klasöründe oluşturun.
4. `npm run build:preview` ve `npm run preview` ile yerel editoryal sürümü inceleyin. Üretimi incelemek için `npm run preview:production` kullanın.
5. Chromium hazırken `npm test` çalıştırın. Test kendi sunucusunu açar. [Yayın güvenliği ve içerik kararları](docs/decisions/0002-yayin.md).

## Dosyalar

- src/main.tsx içinde ortak menü, altbilgi, konu kartları, açılır sorular ve sayfa içerikleri bulunur. src/content.json içinde profile, education (profile altında), contact, topics, posts ve questions alanlarını düzenleyin. Yalnızca herkese açık, onaylı bilgiler girin. Boş eğitim, telefon ve e-posta alanları gösterilmez.
- src/pages.json sayfa yollarını, başlıkları ve arama açıklamalarını içerir.
- src/style.css görünümü ve ekran boyutlarına uyumu belirler.
- public/vadi.webp özgün manzara çizimidir. Manrope ve Lora paketlerden yerel olarak yüklenir.
- routes.mjs tam yerel önizlemeyi hazırlar. production.mjs yalnız izinli sürümlerden statik HTML üretir.
- test.mjs 84 adresi beş genişlikte kontrol eder. tests/publication.test.mjs üretim sınırlarını denetler.

## Yayın öncesi

Henüz hiçbir kayıt yayın izni taşımıyor. Boş üretim çıktısını veya dist-preview dizinini dağıtmayın. Yayın ve indeksleme ayrı onay gerektirir.
