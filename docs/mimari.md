# Proje haritası

Başlangıç noktası `10f6133`. Türkçe tanıtım sitesi React, TypeScript, Vite ve Tailwind kullanıyor. Node 24 ve [kilit dosyası](../package-lock.json) sürüm uyumunun temelidir. Komutlar [paket tanımında](../package.json). Bootstrap veya jQuery taşıma.

- [Uygulama](../src/main.tsx) menü, sayfa ve bileşenleri birleştirir. [Sayfa dizisindeki](../src/pages.json) yollar içerik seçimini belirler. Menü ve sayfa seçimi sabit dizi sırasına bağlı değildir.
- [İçerik](../src/content.json) profil, eğitim, iletişim, konular, SSS ve yazıları besler. Bu dosyaya girilenler tarayıcıya ulaşabilir. Taslak özel veri tutma. Editör alanları için [panel hedeflerine](panel.md) bak.
- [Yerel önizleme](../routes.mjs) için gövde istemcide oluşur. [Üretim derlemesi](../production.mjs) yalnız [izinli kayıtları](decisions/0002-yayin.md) statik HTML olarak oluşturur. Arama ve ölçüm kontrollerini iki çıktıda ayrı uygula.
- [Testler](../TESTING.md) ayrı yerel önizleme ve üretim çıktıları kullanır. Form sunucusu, kalıcı randevu kaydı, CMS ve analiz bağlantısı bu başlangıç sürümünde yoktur.

Yeniden düzenlemede önce veri sözleşmesini ve çağıranları belirle. Ortak bileşenleri ihtiyaç doğdukça ayır. Teknoloji seçimleri için [karar listesini](decisions/bekleyen.md) kullan.
