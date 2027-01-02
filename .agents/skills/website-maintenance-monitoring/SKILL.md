---
name: website-maintenance-monitoring
description: "Erişilebilirlik süresi, teknik hata, kırık bağlantı, güncelleme, SSL, alan adı ve yedek kontrolünde kullan. Yayın yürütme."
---

# Site bakımı ve izleme

## Amaç ve kapsam

Bakım risklerini ve izleme planını çıkar.

## Araçlar

GitHub sürüm geçmişi, test raporları, Playwright ve yalnız yetkili izleme verileri. Cloudflare işlemi gerekirse cloudflare:cloudflare belgesine başvur.

## İş akışı

1. Rota yanıtı ve bağlantı durumlarını, anonim hata sayısını, sertifika ve alan adı bitişlerini kontrol et. Uyarı eşiğini ve sorumluyu belirt.
2. Bağımlılık güncellemelerini risk ve uyumluluğa göre sırala. Önceki sürüm, yedek tarihi, bağımsız geri yükleme provası ve doğrulama sonuçlarını kaydet.

## Teslim ve kabul

Bakım çizelgesi, olay etkisi, geri dönüş ve takip kararı ver. Kanıtı olmayan yedeği doğrulanmış sayma. Otomatik görev, yenileme veya güncelleme başlatma.

## Dayanak

[Proje referansı](../../../docs/operasyon.md) · [GitHub Actions](https://docs.github.com/en/actions)
