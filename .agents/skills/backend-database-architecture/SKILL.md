---
name: backend-database-architecture
description: "API sözleşmesi, kimlik, veri modeli, migration ve geri yükleme tasarımında kullan. Panel görünümü için çağırma."
---

# Backend ve veritabanı mimarisi

## Amaç ve kapsam

API ve veri modeli seçeneklerini kıyasla.

## Araçlar

Context7, cloudflare:workers-best-practices ve gerektiğinde cloudflare:durable-objects. Workers, D1 ve R2 yalnız aday.

## İş akışı

1. İstek, yanıt, hata kodu, rol, sahiplik ve tekrar güvenliğini uç nokta bazında tanımla. Oturum kimliğini doğrula, her nesneye erişim iznini sunucuda denetle.
2. Anahtarlar, ilişkiler, benzersizlik, indeks ve saklama planını çıkar. Geliştirme, önizleme ve üretimde ayrı bağlar ve sırlar tasarla. Migration öncesi yedek, uyumlu geçiş, doğrulama ve geri alma planla.

## Teslim ve kabul

Şema, rol matrisi ve sentetik geri yükleme senaryosu ver. Kayıt sayıları, ilişkiler ve izinler doğrulanabilmeli. Plan gerçek veritabanı oluşturma veya migration izni vermez.

## Dayanak

[Proje referansı](../../../docs/veri.md) · [D1](https://developers.cloudflare.com/d1/)
