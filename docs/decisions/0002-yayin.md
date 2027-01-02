# 0002 · İçerik onayı ve üretim güvenliği

Kabul edildi · Aşama 2.3 · Başlangıç sürümü 9e434cd · [Önceki kayıt](0001-calisma-kurallari.md)

## Karar ve kapsam

Önizleme bütün içeriği kullanır. Üretim yalnız açık yayın kararı olan sürümlerle React üzerinden statik HTML üretir. Menüden gizlemek, tarayıcıda filtrelemek veya robots.txt kullanmak taslakların JavaScript'ten okunmasını engellemez. Bu nedenle yayın seçimi Node üzerinde yapılır. CMS veya veritabanı kurulmaz.

- `npm run dev` yerel geliştirme sunucusunu açar. `npm run build:preview` ve `npm run preview` tam önizlemeyi dist-preview içinde oluşturur ve sunar. İkisi de yalnızca 127.0.0.1 üzerinden kullanılır. Dışarıya port paylaşmayın. Bu dizini yayınlamayın. Yerel kullanıcılar arasında kimlik doğrulama sağlamaz. Uzaktan inceleme için ayrıca kimlik doğrulamalı erişim gerekir.
- `npm run build` yalnız dist üretir. `npm run preview:production` çıktıyı yerelde SPA geri dönüşü olmadan gösterir. Boş izin listesiyle ana sayfa dahil hiçbir içerik oluşturulmaz. Yalnız 404 ve robots.txt bulunur. Bu sonuç mevcut bir canlı sitenin üzerine gönderilmemelidir.
- `publication.json` Git incelemesine tabi karar kaydıdır. Kayıt, kimlik doğrulama sistemi değildir. Yetkili depo yazarı kaydı değiştirebilir. İlk gerçek yayından önce değişiklik incelemesi, yayınlama yetkileri ve onay kanıtının saklanacağı süreç belirlenmelidir.

## Kimlik, içerik ve karar

`publication.mjs` içindeki inventory() fonksiyonu kimlik, içerik türü, kaynak durumu ve SHA-256 sürümü üretir. Kimlikler dizilimden bağımsızdır. Mevcut rehber ve sorularda id, kategori, yazı, araştırma ve belgelerde ilk slug, temel sayfalarda rota (ana sayfada home), alanlarda mevcut benzersiz simge anahtarı kullanılır. Tür öneki zorunludur. Bu anahtarları yeniden kullanmayın. Bir anahtar değişirse eski onay taşınmaz. Gelecekte anahtar geçişleri açıkça kaydedilmelidir.

| Tür | Kontrol birimi |
|---|---|
| page | 10 temel sayfa. Profil metni ana sayfa ve Hakkımda sürümüne, eski kısa yazılar Blog sürümüne, iletişim bilgileri İletişim sürümüne bağlıdır. |
| category, guide | 18 kategori ve 18 rehber. Rehberin kategorisi de yayında olmalıdır. |
| post, review | 25 yazı ve 10 araştırma. İlgili okumalar yalnız özgün listeden, yinelenmeden ve kendisi hariç seçilir. Üçten azsa derleme özeti eksikliği bildirir. |
| faq | 24 bağımsız kayıt. Liste, ana sayfa örnekleri ve arama için SSS sayfası da izinli olmalıdır. |
| area | Yedi bağımsız çalışma alanı. Kartlar yalnız izinli sayfalarda görünür. |
| legal | Üç ayrı belge. Hukuki doğrulama ve metindeki taslak ibarelerinin yeniden değerlendirilmesi gerekir. |

Başlık, açıklama, rota, kayıt gövdesi, ortak şablonlar ve marka görselleri sürüme dahildir. Durum geçişi gövde değişikliği sayılmaz. Ortak şablon değişikliği ihtiyatlı biçimde bütün onayları geçersiz kılabilir. Tür ve kimlik çakışması ya da eksik rota eşleşmesi derlemeyi durdurur.

## Yaşam döngüsü

draft → editorial-review → scientific-review → ethics-review → approval-pending → approved → published → archived

1. Yeni metin taslaktır. Geçerli yayın kararı olmayan kayıt dışarıda kalır. Mevcut 77 kayıt editorial-review durumundadır. Önceden tamamlandığı belgelenmeyen aşamaları geriye dönük varsaymayın.
2. publication.json içindeki records nesnesinde her kalıcı kimlik için type, status, author, scientificReview, ethicsReview, userApproval, approvedVersion, release, publishedAt ve history bulunur. history dizisindeki her olay status, version, by ve at alanlarını taşır. Zamanlar UTC ISO 8601 biçiminde milisaniyeli tutulur. Özel belge veya kişisel veri yerine yetkili rol kimliği kullanın.
3. Bilimsel ve etik kontroller ayrı ayrı kaydedilir. Kullanıcı onayı yalnız incelenen sürüme aittir. approved aşamasında release kapalıdır. Ayrı yayın kararı olmadan published olamaz. Kod kendiliğinden durum değiştirmez.
4. Üretim için son yedi olay aynı güncel sürümde ve sıralı olmalı, dört kontrol bayrağı açık, publishedAt son olayla aynı ve gelecekte olmamalıdır. Kaynakta durum taşıyan kayıtlar da published olmalıdır. Eksik veya geçersiz durum geçmez. Arşivleme için durum ve geçmiş birlikte güncellenir. Değişiklikte eski geçmiş korunur, yeni sürüm için inceleme yeniden başlar.
5. İndeksleme ayrıca kapalıdır. Yalnız ayrı onay alındığında indexing true ve origin doğrulanmış HTTPS kök adresi olmalıdır. Canonical ve sitemap aynı izinli listeyi kullanır. 404 daima noindex kalır. Yerel sunumda HTTP başlığı ek olarak indekslemeyi engeller.

## Doğrulama ve geri dönüş

`npm test` önizleme, üretim, gerçek envanter ve geçici sentetik kayıtları sınar. İlk gerçek yayın kararıyla boş üretim beklentisini ayrıca incelenmiş bir izin listesiyle güncelleyin. Test verilerini gerçek karar dosyasına yazmayın. Mobil ve erişilebilirlik kontrolleri [TESTING.md](../../TESTING.md) içinde yer alır.

Yayını durdurmak için ilgili kararı geri çekin, yeniden derleyin ve çıktıların temiz olduğunu doğrulayın. Önceki filtrelenmemiş sürümü üretim alternatifi olarak kullanmayın. Gerekirse son doğrulanmış güvenli çıktıya dönün. Bu kayıt dağıtım izni vermez.
