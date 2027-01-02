# Site testleri

Node 24 ve kilit dosyasını kullanın. Komutlar proje kökünde çalışır. Yeni bir uygulama veya Cloudflare hesabı gerekmez.

1. `npm ci`
2. `./node_modules/.bin/playwright install --with-deps chromium firefox webkit` (Linux sistem kitaplıkları için yetki gerekebilir)
3. `npm run build` ve `npm run build:preview`
4. `npm run test:e2e`
5. `npm run test:lh`
6. `npm run report`

Vite önizlemeleri yalnızca 127.0.0.1 üzerinde açılır. Playwright 4289, Lighthouse 4291, geçici Chrome hata ayıklaması 9293 kullanır. Önceden çalışan bir sunucuya bağlanılmaz. Her kod değişikliğinden sonra derleyin. Sürüm ve sistem farklılıklarını azaltmak için CI ile aynı Linux ortamını ve Playwright tarayıcılarını kullanın. CHROME_PATH ancak farklı bir Chromium bilinçli olarak seçiliyorsa ayarlanmalıdır.

## Kapsam

- npm test, 84 rotayı 1440, 1280, 768, 375 ve 320 piksel genişlikte denetler. Üretim ve önizleme yeniden derlenir. Test kendi yerel sunucusunu açar. Yayın kontrolleri de çalışır. BROWSER=firefox seçeneği mevcut. SHOTS ayarlamayın, eski komut maskesiz yerel görüntü üretebilir.
- 756 işlev testi 84 rotayı üç motor ve üç boyutta açar. Ekran boyutları 1440×900, 768×1024 ve 390×844. Tablet ve telefonda dokunma etkin. Fiziksel cihaz testi değildir.
- 252 axe denetimi Chromium üzerinde üç boyutta çalışır. WCAG 2.0, 2.1 ve 2.2 A/AA ile ilişkili seçili axe etiketleri kullanılır. İhlaller testi durdurur. İnsan incelemesi gereken kural kimlikleri rapordaki audit ekinde bulunur. Tek başına uygunluk beyanı sağlamaz.
- Chromium için üç ana sayfa düzeni referansı sürümlenir. Metin, imza, profil ve form alanları gizlenir. Yükleme ve başlıklar ayrıca denetlenir. Karşılaştırma toleransı %0,1. Varsayılan çalıştırma eksik referansı oluşturmaz. Yalnızca onaylı tasarım değişikliği için Linux üzerinde npm run test:visual -- --update-snapshots=all çalıştırıp farkları gözden geçirin.
- Tek proje örneği için npm run test:e2e -- --project=firefox-mobile kullanın. npm run test:axe yalnızca axe grubunu yürütür.
- Lighthouse varsayılan mobil laboratuvar profilinde her rota için tek ölçüm yapar. reports/lighthouse.json yalnızca rotayı, puanları ve denetim kimliklerini tutar. Ölçüm hataları başarısızlık sayılır. Puanlar için otomatik bir geçiş eşiği tanımlanmamıştır. Karşılaştırma için yüksüz ortamda ayrı koşuların ortancasını alın.

## Gizlilik ve GitHub

Gerçek danışan verisi, oturum kaydı veya üretim bağlantısı kullanmayın. Video ve iz kayıtları kapalıdır. Hata görüntüsü yalnız maskelemeden sonra alınır. Yeni kişisel veri içeren bileşenlerde maskeleme kurallarını yeniden değerlendirin. Raporlar ve ham çıktılar Git dışındadır. Sadece maskeli görsel referanslar sürümlenir.

PR açılması, değişiklik gönderilmesi veya yeniden açılması Site tests / quality işini tetikler. Manuel başlatma geliştirme dalıyla sınırlıdır. Actions çalışmasının Test reports adımındaki quality arşivini indirin. HTML raporunu incelemek için arşivi açıp npm run report çalıştırın. Raporlar yedi gün saklanır. İş akışı salt okunur depo yetkisi kullanır. Otomatik birleştirme veya yayın adımı yoktur.

Depo düzeyinde diğer birleştirmelerin de engellenmesi istenirse ilk CI çalışmasından sonra hedef dalın GitHub Ruleset ayarlarında quality zorunlu durum kontrolü olarak seçilmelidir. Bu ayar iş akışı dosyasıyla uygulanmaz.
