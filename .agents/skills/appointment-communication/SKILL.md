---
name: appointment-communication
description: "Talep, uygunluk, takvim, değişiklik, iptal, e-posta ve online görüşme akışında kullan. Klinik kayıt tutma için kullanma."
---

# Randevu ve iletişim

## Amaç ve kapsam

Randevu ve bildirim akışını değerlendir.

## Araçlar

Playwright, sentetik takvim ve posta test çiftleri. Sağlayıcı seçilirse resmî belgeler ve gerekirse cloudflare:cloudflare-email-service.

## İş akışı

1. Talebi kesin randevudan ayır. Saat dilimini göster, eşzamanlı iki talepte tek onay sağla. Değişiklikte yeni saat ayrılmadan eski kaydı kaybetme.
2. Bildirimleri kısa tut. Tek kullanımlık süreli bağlantı, yetkili iptal, gönderim hatası, tekrar ve görüşme bağlantısını geçersiz kılma akışlarını tanımla. Gerçek mesaj gönderme.

## Teslim ve kabul

Durum geçişleri ve çakışma testleri sun. Kalıcı kayıt öncesi başarı gösterme. Klinik not, tanı ve şikâyet alma. Sağlayıcı ve veri aktarımı onay bekler.

## Dayanak

[Proje referansı](../../../docs/veri.md) · [KVKK Kurumu](https://www.kvkk.gov.tr/)
