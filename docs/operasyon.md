# Yayın ve bakım hazırlığı

Bu liste plan içindir. Barındırma, izleme hizmeti, otomatik görev ve bildirim alıcısı henüz seçilmedi. Pages ile statik çıktı veya Workers ile statik varlık ve API seçeneklerini [karar listesinde](decisions/bekleyen.md) karşılaştır.

## Yayın kontrolü

1. Yetki verilen işlem, hesap, alan adı, dal, commit, ortam ve geri dönülecek sürümü kaydet. Gizli değerleri yazma.
2. Derleme ve [kalite sonuçlarını](kalite.md) incele. Geliştirme, önizleme ve üretim kaynaklarının ayrıldığını kontrol et. Gizli değerleri VITE_ değişkenleriyle istemciye taşıma.
3. Yalnız yetkili ortamda yönlendirme, HTTPS, CSP, çerçeve ve içerik türü koruması, Referrer-Policy ve hassas yanıtların önbellek davranışını doğrula. DNS geçişi ayrıca onaylanırsa mevcut MX, SPF, DKIM ve DMARC kayıtlarının korunmasını planla.
4. Erişim kaybı, veri sızıntısı veya kritik rota hatasında ilerlemeyi durdur. Önceki sürümün veri şemasıyla uyumunu kontrol et. Geri dönüş için yetki sınırını teyit et ve sonucu tekrar ölç.

## Önerilen bakım ritmi

- Her sürümde rota, varlık, kırık bağlantı, sürüm kimliği ve geri alma kaydı.
- Günlük değerlendirme adayı: kesinti, HTTP hata oranı ve sentetik ana sayfa kontrolü. Ham URL veya kişi bilgisi kaydetme.
- Haftalık değerlendirme adayı: bağımlılık uyarıları, kilit dosyası ve geriye uyumluluk. Kritik duyuruları bekletmeden değerlendir.
- Aylık değerlendirme adayı: alan adı ve TLS sertifikası bitişi, yenileme sorumlusu, yedek kapsamı ve saklama süresi.
- Büyük geçiş öncesi ve kararlaştırılmış aralıkta izole sentetik geri yükleme provası. Hedef veri kaybı ve kurtarma süresi kullanıcı kararı bekler.

Olay kaydı: UTC zamanı, gözlenen etki, etkilenen sürüm, teknik kanıt, sorumlu, alınan önlem ve kapanış ölçütü. Zamanlama önerileri etkin otomasyon değildir.
