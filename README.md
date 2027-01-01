# Psikolog Aynur Çoban

Türkçe tanıtım sitesi. React, TypeScript, Vite ve Tailwind CSS kullanır. Sunucu uygulaması, randevu kaydı, form ve izleme kodu içermez. İletişim bağlantıları bilgilendirme sayfasına gider.

## Bilgisayarda çalıştırma

Node.js 24 ve npm kurulu olmalı. Proje klasöründe terminal açın.

1. `npm ci` ile kilit dosyasındaki paketleri kurun.
2. `npm run dev` ile geliştirme sunucusunu başlatın. Terminaldeki yerel adresi açın.
3. `npm run build` ile TypeScript kontrolünü yapıp yayın dosyalarını dist klasöründe oluşturun.
4. `npm run preview` ile bu sürümü inceleyin. Test için 4173 numaralı port boş olmalı.
5. Sunucu çalışırken ikinci terminalde `npx playwright install chromium` ve ardından `npm test` çalıştırın. Kurulu Chromium için CHROME_PATH ortam değişkenine tarayıcı yolunu verebilirsiniz.

## Dosyalar

- src/main.tsx içinde ortak menü, altbilgi, konu kartları, açılır sorular ve sayfa içerikleri bulunur. src/content.json içinde profile, education (profile altında), contact, topics, posts ve questions alanlarını düzenleyin. Yalnızca herkese açık, onaylı bilgiler girin. Boş eğitim, telefon ve e-posta alanları gösterilmez.
- src/pages.json sayfa yollarını, başlıkları ve arama açıklamalarını içerir. Dizinin sırası menü ve sayfa eşleşmelerinde kullanılır.
- src/style.css görünümü ve ekran boyutlarına uyumu belirler.
- public/vadi.webp özgün manzara çizimidir. Manrope ve Lora paketlerden yerel olarak yüklenir.
- routes.mjs derlemeden sonra her adres için ayrı HTML başlığı ve açıklaması yazar. Sayfa gövdesi tarayıcıda JavaScript ile görüntülenir.
- test.mjs sekiz sayfayı dört genişlikte kontrol eder. Mobil menüyü, iletişim bağlantısını, görselleri, blog geçişini ve klavye ile soru açmayı dener.

## Yayın öncesi

Çalışma alanlarını, yazıları ve görüşme açıklamalarını Aynur Çoban ile doğrulayın. Eğitim ve iletişim yer tutucularını güncelleyin. Gizlilik ve KVKK taslağını gerçek barındırma koşulları ve veri akışlarına göre hukuk uzmanıyla tamamlayın. Hassas bilgileri GitHub'a eklemeyin.

## Cloudflare Pages

1. Yalnızca onay ve birleştirme sonrasında Cloudflare panelinde Workers & Pages bölümünden Pages projesi oluşturup GitHub bağlantısını seçin.
2. baynurcoban-coder/ilk-web-sitem deposunu ve üretim dalı olarak main dalını seçin.
3. Kök dizini boş bırakın. Derleme komutu olarak `npm run build`, çıktı klasörü olarak `dist` ve ortam değişkeni olarak NODE_VERSION değerini 24 girin.
4. Kaydedip dağıtımı başlatın. Verilen pages.dev adresinde menüyü ve /online-terapi gibi alt sayfaları doğrudan açarak kontrol edin. Sonraki main güncellemeleri otomatik yayınlanabilir.
