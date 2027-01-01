---
name: quality-assurance
description: "Test kapsamı, regresyon, CI ve hata incelemesinde kullan. Üretime geçiş yetkisi vermez."
---

# Kalite ve test

## Amaç ve kapsam

Tarayıcı ve erişilebilirlik testlerini seç.

## Araçlar

Playwright Test, Chromium, Firefox, WebKit, axe, Lighthouse ve GitHub Actions. Komutlar için TESTING.md dosyasını oku.

## İş akışı

1. Değişikliğe göre rota, cihaz, klavye, görsel ve veri risklerini eşleştir. Test ortamını doğrula. Varsayılan referansları otomatik yenileme.
2. İlk koşuyu sakla. Ortam hatasını uygulama hatasından ayır. Tekrarı ayrı say. Maskeli görselin denetlemediği logo ve portreyi ayrıca yerel incele.

## Teslim ve kabul

Geçen, kalan, atlanan, çalışmayan ve tekrar edilen testleri kapsam ve motor bazında bildir. Manuel kontrolleri belirt. Ham ekran, iz veya kişisel veri paylaşma.

## Dayanak

[Proje referansı](../../../docs/kalite.md) · [Playwright](https://playwright.dev/docs/intro) · [Test komutları](../../../TESTING.md)
