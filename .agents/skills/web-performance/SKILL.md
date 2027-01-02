---
name: web-performance
description: "LCP, CLS, etkileşim, görsel, font ve paket maliyetinde kullan. İşlevsel hataları QA ile ayır."
---

# Web performansı

## Amaç ve kapsam

Yükleme darboğazlarını ölç ve karşılaştır.

## Araçlar

Lighthouse, Playwright, Vite çıktısı ve gerektiğinde cloudflare:web-perf.

## İş akışı

1. Aynı sürüm, ekran, tarayıcı ve yük koşullarında en az üç ayrı ölçümün ortancasını karşılaştır. Kısıt varsa örnek sayısını bildir.
2. LCP kaynağını belirle. Kritik görseli geciktirme. Ekran dışı resimler, font alt kümeleri, JS yükü ve önbelleği tek tek değerlendir.

## Teslim ve kabul

Önce ve sonra tablosu, kaynak boyutu ve değişiklik önerisi sun. INP saha verisi yoksa ölçülmedi yaz. Görsel ve erişilebilirlik gerilemesini kontrol et.

## Dayanak

[Proje referansı](../../../docs/kalite.md) · [Web Vitals](https://web.dev/articles/vitals)
