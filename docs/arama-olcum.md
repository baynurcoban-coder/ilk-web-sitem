# Arama ve ölçüm planı

[Rota listesi](../src/pages.json) esas alınır. Derlenmiş HTML ile çalışan sayfayı karşılaştır. Ana sayfa, Hakkımda, Çalışma Alanlarım, Online Terapi, Blog, SSS, İletişim ve Gizlilik/KVKK adreslerini doğrudan aç. Geçersiz adresin HTTP 404 dönmesini ölç.

Eski bağlantılar için önerilen eşleştirme: #ana-sayfa → /, #hakkimda → /hakkimda, #hizmetlerim → /calisma-alanlarim, #iletisim ve #instagram-bolumu → /iletisim. Parça işareti sonrası sunucuya ulaşmaz. Geçişi tarayıcı tarafında test et. Üretim alan adı teyit edilince canonical ve sitemap aynı kökü kullanmalı. Önizlemeyi erişim denetimiyle ayır. Robots kuralları gizlilik sağlamaz.

### Ölçüm alternatifleri

1. Etiketsiz yaklaşım veya doğrulanmış Search Console mülkü üzerinden yalnız toplu gösterim, tıklama ve indeks durumu.
2. İhtiyaç sürerse GA4 ya da başka bir toplu ölçüm seçeneği için ayrı karar. Etiket, hesap veya aktarım onayı yoktur.

Her metrik için amaç, gerekli kırılım, süre, alıcı, sahip ve silme yöntemi belirle. Sağlık konusu, kişi, arama sorgusu veya randevu ile eşleştirme yapma. Tam URL ve form değerlerini dışarı gönderme. Otomatik olayları da incele. [Veri sınırları](veri.md) geçerlidir.
