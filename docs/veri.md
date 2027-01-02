# Veri akışları ve güvenlik incelemesi

## Bugünkü durum

Tarayıcı → statik sunucu → genel sayfa ve görsel. Barındırma sağlayıcısının IP, istek zamanı ve saklama koşulları teyit edilmedi. KVKK metni taslaktır. Mevcut testlerde sentetik örnek kullanılır.

## Gelecek için sınırlar

| Akış | Asgari kapsam | Ayrım |
|---|---|---|
| İçerik → inceleme → genel site | Onaylı metin ve görsel | Taslak ve özel belgeler kamu paketine girmez |
| Talep → yetkili takvim | Gerekli tek dönüş kanalı, uygun zaman, durum ve rastgele kimlik | Genel CMS, analiz ve klinik kayıtlardan ayrı |
| Takvim → bildirim | Alıcı ve gerekli işlem bilgisi | Konu satırında sağlık ayrıntısı, logda erişim bağlantısı yok |
| Yönetim → denetim | Yetkili rol, işlem türü, zaman ve sonuç | Parola, token, serbest metin ve form gövdesi yok |

Her yeni akış için veri sorumlusu, amaç, hukuki sebep, özel nitelik, aydınlatma, aktarım ülkesi, alıcı, süre, silme, yedek süresi ve başvuru yöntemini teyit et. İhlal halinde erişimi sınırlandırma ve yetkili bildirim değerlendirmesini belgele. Hukuki incelemeyi teknik testten ayrı tut.

### Randevu durumları

Taslak → talep alındı → onaylandı veya reddedildi. İptal ve değişiklik için kimliği ve işlem yetkisini yeniden doğrula. Aynı saat için eşzamanlı onayları atomik kısıtla sınırla. Tekrarlı istekte aynı sonucu döndür. Değişiklik başarısızsa eski randevuyu koru. Bildirim hatasını kayıt durumundan ayrı izle. Online görüşme bağlantısına süre ve erişim sınırı uygula. Klinik kayıtların yönetimi bu sitenin kapsamı dışındadır.

### Backend seçenekleri

Workers istek doğrulama ve API için, D1 ilişkisel kayıtlar için, R2 medya için değerlendirilebilir. Bunlar seçilmiş servisler değildir. Her ortamın erişim kimliği ve verisi ayrı olmalı. Önizlemede yalnız sentetik veri kullan. Migration provasında şema sürümü, bütünlük, yetki, yedekten dönüş ve kayıpsız geri alma kanıtı iste. [İşletim ilkeleri](operasyon.md).
