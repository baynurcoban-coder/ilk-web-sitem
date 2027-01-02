---
name: cloudflare-wrangler-deployment
description: "Yalnız açık dağıtım veya yayın hazırlığı talebinde kullan. Normal kod veya yerel test görevinde çağırma."
---

# Cloudflare ve Wrangler dağıtımı

## Amaç ve kapsam

Yayın hazırlığını ve geri dönüşü incele.

## Araçlar

cloudflare:cloudflare ve cloudflare:wrangler yönergelerine yönel. GitHub Actions ve yetkili salt okunur ortam verileriyle hazırlığı doğrula.

## İş akışı

1. Hedef hesap, ortam, dal, çıktı, uyumluluk tarihi ve geri alınacak sürümü teyit et. Pages ve Workers ayarlarını karıştırma.
2. Önizleme ve üretim sırlarını ayır. HTTPS, 404, başlıklar ve e-posta kayıtlarının korunmasını kontrol listesine al. Onaysız dağıtım, DNS veya kaynak değişikliği yapma.

## Teslim ve kabul

Hazırlık raporu, durdurma ölçütü, geri dönüş adımları ve bekleyen izinleri sun. Açık hedef ve onay olmadan plan aşamasında kal.

## Dayanak

[Proje referansı](../../../docs/operasyon.md) · [Wrangler](https://developers.cloudflare.com/workers/wrangler/)
