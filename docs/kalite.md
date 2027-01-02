# Kalite ve ölçüm rehberi

Komutların kaynağı [TESTING.md](../TESTING.md). [Test ayarları](../playwright.config.ts) ile [CI iş akışı](../.github/workflows/quality.yml) değişirse rehberi uyum açısından kontrol et.

| Değişiklik | Kontrol |
|---|---|
| Yalnız belge veya Skill | Metadata, göreve eşleşme, bağlantı, karar durumu, Git kapsamı |
| İçerik veya rota | Mesleki teyit, adres, metadata, klavye, mobil taşma |
| Stil veya bileşen | Derleme, üç motor, axe, maskeli düzen karşılaştırması ve yerel görsel inceleme |
| Performans | Ayrı Lighthouse koşuları, ağ maliyeti ve görsel gerileme |
| Veri işleme | Sentetik ret, tekrar, iptal, yetki, saklama ve sızıntı kontrolleri |

Başlangıç hedefleri: Lighthouse performans ≥90, erişilebilirlik ve SEO ≥95, iyi uygulamalar ≥95. Laboratuvar TBT hedefi ≤200 ms. Yeterli gerçek trafik varsa 75. yüzdelikte LCP ≤2,5 sn, CLS ≤0,1, INP ≤200 ms. Bunlar hedeflerdir. CI puan eşiği ve depo koruması kendiliğinden uygulanmaz.

İlk hata ve tekrarın ortamını ayrı kaydet. Otomatik axe sonucu manuel WCAG incelemesini tamamlamaz. Eski SHOTS seçeneği maskesiz çıktı oluşturabileceğinden kapalı tut. Başarısızlık ekranlarını ve HTML raporlarını paylaşmadan önce denetle.
