---
name: google-analytics-search-console
description: "Organik arama ve toplu ziyaret ölçümü için kullan. Teknik rota düzeltmeleri veya otomatik etiket kurulumu için kullanma."
---

# Analytics ve Search Console

## Amaç ve kapsam

Gizlilik odaklı ölçüm planını değerlendir.

## Araçlar

Yetkili salt okunur Search Console veya GA4 bağlantısı varsa kullan. Aksi halde toplulaştırılmış dışa aktarım iste. Playwright ile ağ isteklerini değerlendir.

## İş akışı

1. Ölçüm sorusunu, amacı, gerekli alanları ve alıcıları listele. Önce etiketsiz Search Console seçeneğini değerlendir. Gerekli tercih ve hukuki incelemeyi belirle.
2. Hassas sayfa yolları, URL parametreleri, başlıklar, form metni ve kimliklerin otomatik iletimini kontrol et. Reklam profili oluşturma. Test trafiğini ayır.

## Teslim ve kabul

Ölçüm sözlüğü ve kabul, ret, geri çekme senaryoları ver. İzin gerektiren trafik izin öncesi sıfır olmalı. Gerçek etiket etkinleştirme ayrı açık onay gerektirir.

## Dayanak

[Proje referansı](../../../docs/arama-olcum.md) · [Google Analytics](https://developers.google.com/analytics)
