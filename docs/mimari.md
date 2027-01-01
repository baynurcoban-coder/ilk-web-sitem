# Proje haritası

Başlangıç noktası `10f6133`. Türkçe tanıtım sitesi React, TypeScript, Vite ve Tailwind kullanıyor. Node 24 ve [kilit dosyası](../package-lock.json) sürüm uyumunun temelidir. Komutlar [paket tanımında](../package.json). Bootstrap veya jQuery taşıma.

- [Uygulama](../src/main.tsx) menü, sayfa ve bileşenleri birleştirir. [Sayfa dizisinin](../src/pages.json) sırası menü, bağlantı ve içerik seçimini etkiler. Sırayı değiştirmeden önce kalıcı kimlik geçişi ve rota testleri planla.
- [İçerik](../src/content.json) profil, eğitim, iletişim, konular, SSS ve yazıları besler. Bu dosyaya girilenler tarayıcıya ulaşabilir. Taslak özel veri tutma. Editör alanları için [panel hedeflerine](panel.md) bak.
- [Derleme sonrası adım](../routes.mjs) sayfa başlığı, açıklama ve 404 çıktısı üretir. Gövde istemcide oluşur. [Arama ve ölçüm](arama-olcum.md) kontrollerini derlenmiş çıktıya uygula.
- [Testler](../TESTING.md) yerel üretim önizlemesi kullanır. Form sunucusu, kalıcı randevu kaydı, CMS ve analiz bağlantısı bu başlangıç sürümünde yoktur.

Yeniden düzenlemede önce veri sözleşmesini ve çağıranları belirle. Ortak bileşenleri ihtiyaç doğdukça ayır. Teknoloji seçimleri için [karar listesini](decisions/bekleyen.md) kullan.
