---
name: security-kvkk
description: "Kişisel veri, yetki, dosya, log, çerez veya aktarım değişiminde kullan. Hukuki uygunluk sertifikası verme."
---

# Güvenlik ve KVKK

## Amaç ve kapsam

Veri akışlarını ve erişim sınırlarını denetle.

## Araçlar

KVKK Kurumu, OWASP ASVS, GitHub farkı, yerel sentetik Playwright senaryoları. Erişim tasarımı için cloudflare:cloudflare-one.

## İş akışı

1. Veri akışındaki amaç, hukuki sebep, alıcı, aktarım, süre, yedek ve silme sahiplerini çıkar. Aydınlatma ve gerekirse açık rızayı ayır.
2. Sunucu yetkisi, MFA, oturum çerezi, CSRF, giriş sınırları, dosya türü, CSP ve hassas yanıt önbelleğini incele. Sırları ve ham kayıtları rapora alma.

## Teslim ve kabul

Risk, etki, öneri, sorumlu ve doğrulama yöntemi ver. İzin dışı erişim ve veri sızıntısı bulguları kapanmadan ilgili özelliği yayına hazır sayma.

## Dayanak

[Proje referansı](../../../docs/veri.md) · [KVKK Kurumu](https://www.kvkk.gov.tr/)
