# Yayın öncesi veri koruma denetimi — 2 Ocak 2027

**Durum:** Yayın izni veya hukuki uygunluk teyidi değildir. Sayfalar geliştirme dalında taslak durumundadır.

## Kapsam

- Korunan mevcut URL: `/gizlilik-kvkk`.
- Ayrı taslak adresleri: `/kvkk-aydinlatma`, `/cerez-politikasi`.
- Bu belgeler, açık rıza isteme veya çerez kullanımına otomatik izin verme işlevi taşımaz.
- WhatsApp, e-posta ve telefon harici iletişim kanallarıdır; sitede mesaj/randevu veritabanı veya otomatik form gönderimi etkin değildir.

## Canlı yayından önce kanıtlanması gerekenler

1. **Veri sorumlusu:** İşleme amaç ve araçlarını belirleyen kişi/tüzel kişi, varsa temsilci, doğrulanmış kimlik ve başvuru iletişim bilgisi.
2. **Altyapı:** Cloudflare ve/veya diğer gerçek hosting, DNS, CDN, güvenlik ve erişim logu işleyicileri; her biri için veri işleme rolü.
3. **Toplama:** Site istekleri, IP ve erişim zamanı; iletişim mesajlarının alınma yöntemi; hangi alanlarda hangi kişisel verinin işlendiği.
4. **Amaç ve hukuki sebep:** Her veri işleme faaliyeti için belirli amaç ve 6698 sayılı Kanun m.5, özel nitelikli veri söz konusuysa m.6 kapsamındaki somut şart.
5. **Alıcılar/aktarımı:** Hizmet sağlayıcı, yetkili kurum ve varsa yurt dışı aktarım; ilgili hukuki şartların fiilen değerlendirilmesi.
6. **Saklama ve güvenlik:** Log, e-posta, mesaj, yedek ve teknik veriler için ölçülebilir saklama süreleri veya kriterleri ve yetki sınırları.
7. **Çerez envanteri:** Canlı alan adında tarayıcı ve ağ kontrolü: `Set-Cookie` başlıkları, `document.cookie`, `localStorage`, `sessionStorage`, üçüncü taraf script/iframe istekleri, WAF ve güvenlik servisleri. Çerez adı/sağlayıcısı/amacı/süresi/birinci-üçüncü taraf bilgisi.
8. **Rıza ihtiyacı:** Gerçekten kullanılan isteğe bağlı teknolojilere göre gerekirse ret/kabul/tercih mekanizması. Otomatik rıza ya da sahte banner oluşturma.
9. **KVKK başvuru kanalı:** Hukuka uygun ilgili kişi başvurusu usulü ve uygulanabilir doğrulanmış adres; genel `mailto` bağlantısı tek başına resmî başvuru kanalı olarak teyitli değildir.
10. **Erişilebilirlik/SEO:** Sayfaların doğru başlık, URL, erişim ve indeksleme durumu; yayın öncesi taslaklarla nihai aydınlatma metnini karıştırmama.
11. **Hukuki kontrol:** Yayımlanacak metnin gerçek veri işleme faaliyetiyle eşleştiğini ilgili uzmanla gözden geçirme.
12. **Gelecekteki özellikler:** Mesaj formu, sorular/görüşler, moderasyon paneli, analytics veya randevu eklenecekse veri akışını yeniden değerlendirme.

## Resmî dayanaklar

- KVKK — Aydınlatma Yükümlülüğü: https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-
- KVKK — Aydınlatma Tebliği: https://www.kvkk.gov.tr/Icerik/4132/aydinlatma-yukumlulugunun-yerine-getirilmesinde-uyulacak-usul-ve-esaslar-hakkinda-teblig
- KVKK — 18.02.2026 tarih ve 2026/347 sayılı İlke Kararı duyurusu: https://www.kvkk.gov.tr/Icerik/8710/veri-sorumlulari-tarafindan-acik-riza-ve-aydinlatma-metinlerinin-ayri-ayri-duzenlenmesi-gerektigi-hakkinda-kisisel-verileri-koruma-kurulunun-18-02-2026-tarihli-ve-2026-347-sayili-ilke-kararina-iliskin-kamuoyu-duyurusu
- KVKK — Çerezler hakkında karar örneği: https://www.kvkk.gov.tr/Icerik/7765/2023-1645

**Not:** Güncel metinlerde hukukî kesinlik iddiası yoktur. Bu kontrol listesi de yayın/deploy izni vermez; yalnızca hazırlık ve denetim içindir.
