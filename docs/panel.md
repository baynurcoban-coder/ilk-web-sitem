# Kodsuz Türkçe yönetim paneli hedefleri

Henüz uygulanmadı. Aşağıdaki roller tasarım önerisidir. Her işlem sunucuda ayrı yetkilendirilmeli. Menü görünürlüğü tek başına koruma sağlamaz.

| Alan | Önerilen rol | Kabul örneği |
|---|---|---|
| Profil ve özgeçmiş | Editör | Metni düzenler, mobil önizler ve onaya gönderir |
| Eğitim ve sertifikalar | Yayın sorumlusu | Yalnız teyitli satırı görünür yapar |
| Çalışma alanları | Editör | Sıralama değişse de bağlantılar korunur |
| Sayfalar | Yayın sorumlusu | Adres değişiminde yönlendirme incelemesi açılır |
| Blog ve makaleler | Editör | Taslağı yayımlamadan kaydeder |
| Randevu ve takvim | Randevu sorumlusu | Ayrı yetkili modülde uygunluk ve iptali yönetir |
| İletişim bilgileri | Yayın sorumlusu | Onaylı kanalı önizler ve kapatabilir |
| SSS | Editör | Soruyu değiştirir ve önceki sürüme döner |
| Görsel kütüphanesi | Editör | Dosya türü, boyut, hak ve alternatif metin kontrol edilir |
| Tasarım ve tema ayarları | Tasarım sorumlusu | İzinli paleti seçer, kontrast sorunu gösterilir |
| SEO | Yayın sorumlusu | Başlık ve açıklama önizlenir, adres çakışması reddedilir |
| Ziyaretçi istatistikleri | Analist | Yalnız onaylı toplu metriklere erişir |
| Gizlilik ve KVKK | Yetkili inceleyici | Metin sürümü ve yürürlük tarihi takip edilir |
| Yedekleme ve sürüm geçmişi | Sistem yöneticisi | İçerik geri alımı ve tam sistem kurtarması ayrı onaylanır |
| Sistem ayarları | Sistem yöneticisi | Sırlar gösterilmeden değişiklik farkı incelenir |

Önerilen alanlar: kalıcı kimlik, dil, içerik türü, sürüm, durum, güncelleme tarihi ve onay kapsamı. Aynı sürümü iki kişi değiştirirse çakışmayı göster. İçerik düzenleyicisi klinik veya randevu kayıtlarını göremez. [Veri sınırları](veri.md) ve [içerik onayı](icerik.md) geçerlidir.
