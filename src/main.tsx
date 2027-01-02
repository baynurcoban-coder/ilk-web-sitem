import { createRoot } from "react-dom/client";
import { createElement, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MessageCircle,
  ShieldCheck,
  Menu,
  X,
  Waves,
  HeartHandshake,
  Sprout,
  UsersRound,
  House,
  MessagesSquare,
  BriefcaseBusiness,
  Plus,
  Video,
} from "lucide-react";
import "./fonts";
import pages from "./pages.json";
import psychologyCategories from "./psychology-categories.json";
import psychologyArticles from "./psychology-articles.json";
import psychologyPosts from "./psychology-posts.json";
import researchReviews from "./research-reviews.json";
import legalPolicies from "./legal-policies.json";
import faqItems from "./faq.json";

import content from "./content.json";
const source = { pages, psychologyCategories, psychologyArticles, psychologyPosts, researchReviews, legalPolicies, faqItems, content };

// Each render closes over one catalogue. The browser preview uses the full source.
export function createSite(data: typeof source, currentPath: string) {
const { pages, psychologyCategories, psychologyArticles, psychologyPosts, researchReviews, legalPolicies, faqItems, content } = data;
const current = pages.findIndex(([path]) => path === currentPath);

const { profile, topics, posts, contact } = content;
const paths = new Set(pages.filter(row => row.length).map(([path]) => "/" + path));
function Link(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const href = props.href ?? "";
  if (href.startsWith("/") && !paths.has(href.split("#")[0]))
    return href === "/" ? <>{props.children}</> : null;
  return <a {...props} />;
}
const icons: Record<string, typeof Waves> = { Waves, HeartHandshake, Sprout, UsersRound, House, MessagesSquare, BriefcaseBusiness };
function Brand() {
  return (
    <Link href="/" aria-label={profile.name + " ana sayfa"}>
      <img
        className="signature"
        width="1267"
        height="405"
        src="/imza.png"
        alt={profile.name}
      />
    </Link>
  );
}
function Intro() {
  const home = currentPath === "";
  return (
    <section className="intro">
      <img
        src="/aynur-480.webp"
        srcSet="/aynur-480.webp 480w, /aynur-960.webp 960w"
        sizes="(max-width: 700px) 80vw, 380px"
        width="960"
        height="960"
        alt={profile.role + " " + profile.name}
      />
      <div>
        <span className="label">{profile.role}</span>
        <h2>
          Merhaba, ben <em>{profile.name}.</em>
        </h2>
        <p>{profile.intro}</p>
        <Link className="more" href={home ? "/hakkimda" : "/sss"}>
          {home ? "Hakkımda" : "Sıkça sorulan sorular"} <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <Intro />
      <div className="about-sections">
        <section aria-labelledby="mesleki-yolculugum">
          <h2 id="mesleki-yolculugum">Mesleki Yolculuğum</h2>
          <p>Mesleki yaşamıma özel eğitim ve rehabilitasyon alanında psikolog olarak başladım. Bu süreçte bireylerin gelişimsel ve psikolojik ihtiyaçlarını değerlendirme, ailelerle psikolojik danışmanlık görüşmeleri yürütme, bireysel ve grup çalışmaları gerçekleştirme ve psikoeğitim faaliyetleri düzenleme fırsatı buldum. Danışanlarla yürüttüğüm görüşmeler, her bireyin yaşadığı güçlükleri kendi yaşam öyküsü, ilişkileri ve içinde bulunduğu koşullar çerçevesinde değerlendirmenin önemini daha yakından görmemi sağladı.</p>
          <p>Bireysel psikolojik danışmanlık çalışmalarımda empatik ve yargılamayan bir dinleme yaklaşımını, bilimsel bilgiye dayalı ve yapılandırılmış değerlendirme süreçleriyle bir arada ele almayı önemsiyorum. Danışanların duygu, düşünce ve davranışlarını daha iyi anlamalarına, kendi ihtiyaçlarını fark etmelerine ve kendilerini keşfetme süreçlerine destek olmayı mesleki yaklaşımımın önemli bir parçası olarak görüyorum.</p>
          <p>Mesleki yolculuğumun ilerleyen dönemlerinde çalışma yaşamının psikolojik boyutlarına da yöneldim. Kurumlarda çalışan ilişkileri, çalışan deneyimi, aidiyet, iletişim ve organizasyonel gelişim alanlarında görev almak, insan davranışlarını yalnızca bireysel değil, sosyal ve örgütsel bağlamda da değerlendirmeme katkı sağladı.</p>
          <p>Bireysel psikoloji alanındaki deneyimlerimle örgüt psikolojisi alanındaki çalışmalarımı bir araya getirmek, insanı farklı yaşam alanları içerisinde daha bütüncül bir bakış açısıyla değerlendirmemi sağlıyor.</p>
        </section>
        <section aria-labelledby="egitim-ve-akademik-gecmisim">
          <h2 id="egitim-ve-akademik-gecmisim">Eğitim ve Akademik Geçmişim</h2>
          <p>Psikoloji lisans eğitimimi 2020 yılında İzmir Kâtip Çelebi Üniversitesinde onur derecesiyle tamamladım. Bunun yanı sıra İstanbul Üniversitesinde Çocuk Gelişimi lisans eğitimi aldım. Bu iki alan, insan davranışlarını ve gelişimsel süreçleri farklı açılardan değerlendirebilmem için birbirini tamamlayan bir akademik temel oluşturdu.</p>
          <p>Akademik gelişimimi İstanbul Bilgi Üniversitesi Endüstri ve Örgüt Psikolojisi tezli yüksek lisans programında sürdürüyorum. Şu anda tez aşamasında olduğum bu programda, psikolojik süreçlerin çalışma yaşamındaki yansımalarına odaklanıyorum.</p>
          <p>Özellikle psikolojik esneklik, duygu düzenleme, çalışan iyi oluşu ve teknolojinin insan davranışları üzerindeki etkileri akademik ilgi alanlarım arasında yer alıyor.</p>
        </section>
        <section aria-labelledby="psikolojiye-yaklasimim">
          <h2 id="psikolojiye-yaklasimim">Psikolojiye Yaklaşımım</h2>
          <p>Her bireyin kendine özgü bir yaşam öyküsü ve dünyayı anlamlandırma biçimi olduğuna inanıyorum. Bu nedenle mesleki yaklaşımımda empatik, önyargısız ve açık fikirli bir tutumu benimsiyor; insanları kendi deneyimleri ve yaşam koşulları içinde anlamayı önemsiyorum.</p>
          <p>Bilimsel bilgiye ve yapılandırılmış değerlendirmeye dayanan yaklaşımımı, anlayışlı ve yargılamayan bir dinleme biçimiyle birleştiriyorum. Amacım, kişinin kendisini daha yakından tanımasına, duygu ve düşüncelerini keşfetmesine ve kendi yaşamına ilişkin farkındalık geliştirmesine destek olmak.</p>
        </section>
      </div>
    </>
  );
}
function ContactLink() {
  return (
    <Link className="button" href="/iletisim">
      <Mail size={18} />
      İletişim
    </Link>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          document.getElementById("toggle")?.focus();
        }
      }}
    >
      <div className="wrap flex justify-between items-center py-3">
        <Brand />
        <button
          id="toggle"
          className="xl:hidden p-2"
          aria-label="Menü"
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="nav"
          className={(open ? "flex" : "hidden") + " xl:flex items-center gap-6"}
        >
          {["", "hakkimda", "psikoloji-konulari", "psikoloji-yazilari", "arastirmalar-literatur", "calisma-alanlarim", "sss"].map(path => {
            const row = pages.find(([slug]) => slug === path);
            if (!row) return null;
            const active = currentPath === path || currentPath.startsWith(path + "/");
            return <Link key={path} href={"/" + path} aria-current={active ? "page" : undefined}>
              {path === "sss" ? "SSS" : row[1]}
            </Link>;
          })}
          <ContactLink />
        </nav>
      </div>
    </header>
  );
}
function Topics() {
  const home = currentPath === "";
  const featured = topics.map((_, i) => i).filter(i =>
    !home || ["Waves", "UsersRound", "BriefcaseBusiness"].includes(topics[i].icon)
  );
  return (
    <div className="grid md:grid-cols-3 gap-5 working-areas">
      {featured.map((i) => {
        const { icon, title, body } = topics[i];
        return (
          <article key={title} id={home ? undefined : "alan-" + i} className="rounded-3xl p-7">
            {createElement(icons[icon] ?? Waves, { size: 38, strokeWidth: 1.4, "aria-hidden": true })}
            <h3>{title}</h3>
            <p>{body}</p>
            {home && (
              <Link className="more mt-5" href={"/calisma-alanlarim" + "#alan-" + i}>
                Alanı incele <ArrowUpRight size={17} />
              </Link>
            )}
          </article>
        );
      })}
    </div>
  );
}
function PsychologyTopicsIndex() {
  return (
    <div className="psychology-topics">
      <p className="topics-lead">İnsan davranışını, duyguları ve ilişkileri farklı yönleriyle anlamak için hazırlanan konu rehberlerini keşfedebilirsiniz. Bu alan genel psikoeğitim amaçlıdır; tanı veya kişisel değerlendirme yerine geçmez.</p>
      <div className="topic-category-grid">
        {psychologyCategories.map((category) => (
          <Link className="topic-category-card" key={category.slug} href={"/psikoloji-konulari/" + category.slug}>
            <span className="topic-category-label">PSİKOLOJİ KONULARI</span>
            <h2>{category.title}</h2>
            <p>{category.description}</p>
            <span className="topic-category-link">Konuları keşfet <ArrowUpRight size={17} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
function PsychologyCategory() {
  const category = psychologyCategories.find((item) => "/psikoloji-konulari/" + item.slug === "/" + currentPath);
  if (!category) return <p>Bu kategori henüz hazırlanmadı.</p>;
  return (
    <div className="psychology-category">
      <Link className="more" href="/psikoloji-konulari"><ArrowRight className="back-arrow" size={17} aria-hidden="true" /> Tüm psikoloji konuları</Link>
      <p className="topics-lead">{category.description}</p>
      {psychologyArticles.some(a => a.categorySlug === category.slug) && <h2>Bu kategorinin başlangıç rehberi</h2>}
      {psychologyArticles.filter((article) => article.categorySlug === category.slug).map((article) => (
        <Link className="category-guide-link" key={article.slug} href={"/psikoloji-konulari/" + article.categorySlug + "/" + article.slug}>
          <strong>{article.title}</strong>
          <span>Rehberi oku <ArrowUpRight size={17} aria-hidden="true" /></span>
        </Link>
      ))}
      <h2>Gelecek yazıların konu başlıkları</h2>
      <ul className="category-subtopics">
        {category.subtopics.map((topic) => <li key={topic}>{topic}</li>)}
      </ul>
      <p className="category-editorial-note">Bu başlıkların ayrıntılı yazıları editoryal hazırlık aşamasındadır. Henüz yayımlanmamış yazılara yönlendiren bağlantılar bulunmamaktadır.</p>
    </div>
  );
}
function PsychologyArticle() {
  const article = psychologyArticles.find((item) => "psikoloji-konulari/" + item.categorySlug + "/" + item.slug === currentPath);
  if (!article) return <p>Aradığınız yazı bulunamadı.</p>;
  const category = psychologyCategories.find((item) => item.slug === article.categorySlug);
  const related = article.related.map((slug) => psychologyArticles.find((item) => item.categorySlug === slug)).filter((item) => item !== undefined);
  return (
    <article className="psychology-article">
      <nav aria-label="İçerik yolu" className="article-breadcrumbs">
        <Link href="/psikoloji-konulari">Psikoloji Konuları</Link>
        <span aria-hidden="true">/</span>
        <Link href={"/psikoloji-konulari/" + article.categorySlug}>{category?.title}</Link>
      </nav>
      <p className="article-lead">{article.lead}</p>
      <section aria-labelledby="kisa-yanit">
        <h2 id="kisa-yanit">Kısa yanıt</h2>
        <p>{article.shortAnswer}</p>
      </section>
      <nav aria-label="Bu yazının içindekiler" className="article-toc">
        <h2>Bu yazıda</h2>
        <ul>
          <li><Link href="#kisa-yanit">Kısa yanıt</Link></li>
          {article.sections.map((section) => <li key={section.id}><Link href={"#" + section.id}>{section.title}</Link></li>)}
          <li><Link href="#kaynaklar">Temel kaynaklar</Link></li>
          <li><Link href="#ilgili-okumalar">İlgili okumalar</Link></li>
        </ul>
      </nav>
      {article.sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id}>
          <h2 id={section.id}>{section.title}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
      <section aria-labelledby="kaynaklar">
        <h2 id="kaynaklar">Temel kaynaklar</h2>
        <ul className="article-references">
          {article.references.map((reference) => <li key={reference.url}><Link href={reference.url} target="_blank" rel="noopener noreferrer">{reference.label} <ArrowUpRight size={14} aria-hidden="true" /></Link></li>)}
        </ul>
        <p className="article-editor-note">Bu sayfadaki kaynaklar genel kavramsal çerçeveye yönlendirir. İddiaların doğrudan araştırmalarla eşleştirilmesi ve yayın öncesi editoryal kontrol sürmektedir.</p>
      </section>
      <section aria-labelledby="ilgili-okumalar">
        <h2 id="ilgili-okumalar">İlgili okumalar</h2>
        <div className="article-related">
          {related.map((item) => (
            <Link href={"/psikoloji-konulari/" + item.categorySlug + "/" + item.slug} key={item.categorySlug}>
              <strong>{item.title}</strong>
              <span>Rehberi oku <ArrowUpRight size={16} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>
      <p className="article-editor-note">Bu yazı genel psikoeğitim amaçlıdır; tanı, tedavi veya kişisel değerlendirme yerine geçmez.</p>
    </article>
  );
}
function PsychologyPostsIndex() {
  return (
    <div className="psychology-posts-index">
      <p className="topics-lead">Gündelik yaşamda bazen fark ettiğimiz ama adını koymakta zorlandığımız düşünce, duygu ve ilişkileri birlikte keşfetmek için yazılmış okumalar. Bu yazılar genel bilgilendirme amaçlıdır; kişisel değerlendirme yerine geçmez.</p>
      <div className="topic-category-grid">
        {psychologyPosts.map((post) => (
          <Link className="topic-category-card" key={post.slug} href={"/psikoloji-yazilari/" + post.slug}>
            <span className="topic-category-label">{post.category}</span>
            <h2>{post.title}</h2>
            <p>{post.intro}</p>
            <span className="topic-category-link">Yazıyı oku <ArrowUpRight size={17} aria-hidden="true"/></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
function PsychologyPost() {
  const post = psychologyPosts.find((item) => "psikoloji-yazilari/" + item.slug === currentPath);
  if (!post) return <p>Aradığınız yazı bulunamadı.</p>;
  const related = post.related.map((slug) => psychologyPosts.find((item) => item.slug === slug)).filter((item) => item !== undefined);
  return (
    <div className="psychology-article psychology-post">
      <nav aria-label="İçerik yolu" className="article-breadcrumbs">
        <Link href="/psikoloji-yazilari">Psikoloji Yazıları</Link>
        <span aria-hidden="true">/</span>
        <span>{post.category}</span>
      </nav>
      <p className="article-lead">{post.intro}</p>
      <nav aria-label="Bu yazının içindekiler" className="article-toc">
        <h2>Bu yazıda</h2>
        <ul>{post.sections.map((section) => <li key={section.id}><Link href={"#" + section.id}>{section.title}</Link></li>)}</ul>
      </nav>
      {post.sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id}>
          <h2 id={section.id}>{section.title}</h2>
          {section.body.split(/\n\n+/).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
      {post.closing && <p className="post-closing">{post.closing}</p>}
      <section aria-labelledby="ilgili-okumalar">
        <h2 id="ilgili-okumalar">{related.length === 3 ? "İlginizi çekebilecek üç yazı" : "İlgili okumalar"}</h2>
        <div className="article-related">{related.map((item) => (
          <Link key={item.slug} href={"/psikoloji-yazilari/" + item.slug}>
            <strong>{item.title}</strong>
            <span>Yazıyı oku <ArrowUpRight size={16} aria-hidden="true"/></span>
          </Link>
        ))}</div>
      </section>
      <p className="article-editor-note">Bu yazı genel bilgilendirme amaçlıdır; tanı veya kişiye özel değerlendirme değildir. Bilimsel dayanakların yazıdaki iddialarla eşleştirilmesine yönelik editoryal kontrol sürmektedir.</p>
    </div>
  );
}
function ResearchIndex() {
  return (
    <div className="research-index">
      <p className="topics-lead">Bir araştırmanın sonucunu anlamak için neyi, kimlerle ve nasıl incelediğine de bakmak gerekir. Burada psikolojinin farklı alanlarındaki araştırmaların sorularını, bulgularını, yöntemlerini ve sınırlarını kaynaklarıyla birlikte ele alıyoruz.</p>
      <p className="article-editor-note">Bu incelemeler yayın öncesi editoryal taslaklardır. Tam metin ve bibliyografik doğrulama devam ediyor.</p>
      <div className="topic-category-grid">
        {researchReviews.map((review) => (
          <Link className="topic-category-card" key={review.slug} href={"/arastirmalar-literatur/" + review.slug}>
            <span className="topic-category-label">{review.category}</span>
            <h2>{review.title}</h2>
            <p>{review.shortAnswer}</p>
            <span className="topic-category-link">Araştırmayı incele <ArrowUpRight size={17} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
function ResearchDetail() {
  const review = researchReviews.find((item) => "arastirmalar-literatur/" + item.slug === currentPath);
  if (!review) return <p>Aradığınız inceleme bulunamadı.</p>;
  const related = review.relatedPosts.map((slug) => psychologyPosts.find((post) => post.slug === slug)).filter((post) => post !== undefined);
  return (
    <div className="psychology-article research-detail">
      <nav aria-label="İçerik yolu" className="article-breadcrumbs"><Link href="/arastirmalar-literatur">Araştırmalar & Literatür</Link><span aria-hidden="true">/</span><span>{review.category}</span></nav>
      <p className="article-lead">{review.intro}</p>
      <section aria-labelledby="arastirma-sorusu"><h2 id="arastirma-sorusu">Araştırmanın sorusu ve kısa yanıt</h2><p><strong>{review.title}</strong></p><p>{review.shortAnswer}</p></section>
      <nav aria-label="Araştırmanın içindekiler" className="article-toc">
        <h2>Bu incelemede</h2>
        <ul>
          {[["arastirma-sorusu","Araştırma sorusu ve kısa yanıt"],["yontem","Yöntem ve örneklem"],["bulgular","Bulgular"],["sinirliliklar","Sınırlılıklar"],["neden-onemli","Neden önemli?"],["kaynak","Orijinal yayın"],["ilgili-okumalar","İlgili okumalar"]].map(([id,label]) => <li key={id}><Link href={"#"+id}>{label}</Link></li>)}
        </ul>
      </nav>
      <section aria-labelledby="yontem"><h2 id="yontem">Yöntem ve örneklem</h2><dl className="research-facts"><dt>Yayın türü ve yöntem</dt><dd>{review.method}</dd><dt>Örneklem</dt><dd>{review.sample}</dd><dt>İncelenen kavramlar</dt><dd>{review.concepts}</dd></dl></section>
      <section aria-labelledby="bulgular"><h2 id="bulgular">Temel bulgular</h2><p>{review.findings}</p></section>
      <section aria-labelledby="sinirliliklar"><h2 id="sinirliliklar">Sınırlılıklar ve yorum sınırı</h2><p>{review.limitations}</p></section>
      <section aria-labelledby="neden-onemli"><h2 id="neden-onemli">Neden dikkate değer?</h2><p>{review.why}</p></section>
      <section aria-labelledby="kaynak"><h2 id="kaynak">Orijinal yayın</h2><p>{review.citation}</p><Link className="more" href={review.doi} target="_blank" rel="noopener noreferrer">DOI ve kaynak sayfası <ArrowUpRight size={16} aria-hidden="true" /></Link></section>
      <section aria-labelledby="ilgili-okumalar"><h2 id="ilgili-okumalar">İlgili okumalar</h2><div className="article-related">
        {related.map((post) => <Link key={post.slug} href={"/psikoloji-yazilari/"+post.slug}><strong>{post.title}</strong><span>Yazıyı oku <ArrowUpRight size={16} aria-hidden="true" /></span></Link>)}
      </div></section>
      <p className="article-editor-note">Bu içerik araştırma özetleri esas alınarak hazırlanmış bir editoryal taslaktır. Tam metin, APA künyesi ve iddia-kaynak eşleşmesi yayın öncesinde yeniden kontrol edilecektir. Kişisel tanı veya terapi önerisi değildir.</p>
    </div>
  );
}
function normalizeFaqSearch(value: string) {
  return value.toLocaleLowerCase("tr-TR").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function FaqPreview() {
  return (
    <section className="wrap faq-preview py-16 border-t border-green-900/15" aria-labelledby="faq-preview-title">
      <div>
        <h2 id="faq-preview-title">Sıkça Sorulan Sorular</h2>
        <p>Psikolojik bilgilendirme ve site hakkında merak edilenler.</p>
        <Link className="more" href="/sss">Tüm soruları gör <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
      <div>
        {faqItems.slice(0, 2).map((item) => (
          <details key={item.id} className="faq-item">
            <summary>{item.question} <Plus aria-hidden="true" size={19} /></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
function FaqPage() {
  const [query, setQuery] = useState("");
  const normalized = normalizeFaqSearch(query);
  const filtered = faqItems.filter((item) => normalizeFaqSearch(item.question + " " + item.answer).includes(normalized));
  return (
    <div className="faq-page">
      <p className="topics-lead">Psikoloji, yazılarımız, iletişim ve genel görüşme süreçleri hakkında merak edilen soruları burada bulabilirsiniz. Bu sayfa bilgilendirme amaçlıdır ve aktif randevu hizmeti sunulduğu anlamına gelmez.</p>
      <div className="faq-search">
        <label htmlFor="faq-query">Sorular arasında ara</label>
        <input id="faq-query" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Örneğin gizlilik, online görüşme, kaygı..." autoComplete="off" aria-describedby="faq-results" />
        <p id="faq-results" aria-live="polite" role="status">{filtered.length} soru bulundu.</p>
      </div>
      {filtered.length === 0 ? (
        <p className="faq-no-results">Aramanızla eşleşen soru bulunamadı. Başka bir kelime deneyebilir veya iletişim sayfasını inceleyebilirsiniz.</p>
      ) : (
        <div className="faq-results-list">
          {filtered.map((item) => (
            <details className="faq-item" key={item.id}>
              <summary>{item.question} <Plus aria-hidden="true" size={19} /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      )}
      <section className="faq-contact" aria-labelledby="faq-contact-title">
        <h2 id="faq-contact-title">Aradığınız cevabı bulamadınız mı?</h2>
        <p>Sorularınız ve görüşleriniz için iletişim sayfasını inceleyebilirsiniz. Henüz etkin bir mesaj formu yoktur; hassas sağlık bilgilerinizi açık kanallarda paylaşmayın.</p>
        <Link className="button" href="/iletisim">İletişim bilgilerine git <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
function Rows({ items }: { items: string[][] }) {
  return (
    <>
      {items.map(([title, ...body], i) => (
        <details
          id={currentPath === "blog" ? "yazi-" + i : undefined}
          open={!import.meta.env.SSR && currentPath === "blog" && location.hash === "#yazi-" + i}
          key={title}
          className="border-b border-green-900/20 py-5"
        >
          <summary className="flex justify-between gap-4 cursor-pointer font-semibold">
            {title}
            <Plus className="shrink-0" />
          </summary>
          {body.map((t) => (
            <p className="mt-4" key={t}>
              {t}
            </p>
          ))}
        </details>
      ))}
    </>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="label">
            {profile.role} {profile.name}
          </div>
          <h1>
            Kendinize bir
            <br />
            <em>alan açın.</em>
          </h1>
          <p className="max-w-[485px]">
            Günlük hayatta hissettiklerimizi ve ilişkilerimizi psikoloji
            araştırmaları ışığında ele alıyorum.
          </p>
          <div className="flex gap-4 flex-wrap mt-8">
            <ContactLink />
            <Link className="button outline-btn" href="/psikoloji-konulari">
              Psikoloji Konuları <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <div className="wrap">
        <Intro />
      </div>
      {topics.length > 0 && <section className="wrap py-16 border-t border-green-900/15">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2>Çalışma Alanlarım</h2>
          <Link className="more" href="/calisma-alanlarim">
            Tüm alanları gör <ArrowRight size={18} />
          </Link>
        </div>
        <p className="mb-6">Bu başlıklar eğitimimi, geçmiş deneyimlerimi ve bilimsel ilgi alanlarımı tanıtır. Aktif hizmet veya randevu duyurusu içermez.</p>
        <Topics />
      </section>}
      <section className="process">
        <div className="wrap split">
          <div>
            <span className="label">Araştırmalar ve literatür</span>
            <h2>Bir araştırmayı okurken</h2>
            <Link className="more" href="/arastirmalar-literatur">
              Araştırmaları inceleyin <ArrowRight size={18} />
            </Link>
          </div>
          <ol>
            {[
              "Araştırmacılar hangi soruya yanıt aradı?",
              "Çalışmaya kimler katıldı?",
              "Bulgular neyi açıklıyor, hangi sorular açık kalıyor?",
            ].map((step, i) => (
              <li key={step}>
                <em>0{i + 1}</em>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>
      {psychologyPosts.length > 0 && <section className="wrap py-16">
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <h2>Psikoloji Yazıları</h2>
          <Link className="more" href="/psikoloji-yazilari">
            Tüm yazılar <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {psychologyPosts.slice(0, 2).map((post) => (
            <Link className="reading" key={post.slug} href={"/psikoloji-yazilari/" + post.slug}>
              <h3>{post.title} <ArrowUpRight size={22} /></h3>
              <p>{post.intro}</p>
            </Link>
          ))}
        </div>
      </section>}
      {paths.has("/sss") && faqItems.length > 0 && <FaqPreview />}
      {paths.has("/iletisim") && <section className="wrap contact">
        <div>
          <h2>İletişim</h2>
          <p>{contact.notice}</p>
        </div>
        <Link className="button" href="/iletisim">
          İletişim bilgileri <ArrowRight size={18} />
        </Link>
      </section>}
    </>
  );
}
function ContactPage() {
  return (
    <div className="contact-page">
      <p className="topics-lead">Bu kanallar genel sorular ve yazılarla ilgili geri bildirimler içindir. Telefon, WhatsApp veya e-posta üzerinden kişisel klinik değerlendirme ya da acil müdahale yapılmaz. Acil bir tehlike varsa Türkiye’de 112’yi arayın.</p>
      <div className="contact-channel-grid">
        <section className="contact-channel" aria-labelledby="contact-whatsapp">
          <MessageCircle size={30} strokeWidth={1.6} aria-hidden="true" />
          <h2 id="contact-whatsapp">WhatsApp</h2>
          <p>Bu bağlantı WhatsApp’ı açar. Lütfen mesajınızda sağlık bilgilerinizi paylaşmayın.</p>
          <Link className="more" href={"https://wa.me/" + contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp'ta iletişime geç <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </section>
        <section className="contact-channel" aria-labelledby="contact-email">
          <Mail size={30} strokeWidth={1.6} aria-hidden="true" />
          <h2 id="contact-email">E-posta</h2>
          <p>Yazılar hakkında görüşlerinizi iletebilirsiniz. Lütfen sağlık bilgisi veya tıbbi belge göndermeyin.</p>
          <Link className="more" href={"mailto:" + contact.email}>{contact.email} <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </section>
        <section className="contact-channel" aria-labelledby="contact-phone">
          <Phone size={30} strokeWidth={1.6} aria-hidden="true" />
          <h2 id="contact-phone">Telefon</h2>
          <p>Telefon numarası üzerinden doğrudan iletişime geçebilirsiniz. Aramalara her zaman anında dönüş sağlanacağı garanti edilmez.</p>
          <Link className="more" href={"tel:+" + contact.whatsapp}>{contact.phone} <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </section>
      </div>
      <section className="contact-safety" aria-labelledby="contact-safety-heading">
        <ShieldCheck size={26} strokeWidth={1.6} aria-hidden="true"/>
        <div>
          <h2 id="contact-safety-heading">İletişim ve gizlilik hakkında</h2>
          <p>Mesajınızda yalnızca sorunuz için gerekli bilgilere yer verin.</p>
          <p>WhatsApp ve e-posta bağlantıları üçüncü taraf uygulamalara yönlendirir. Bu kanallarda paylaşılan bilgilerin işlenmesi ilgili hizmet sağlayıcıların koşullarına da tabidir.</p>
          <p>Bu sayfada çalışan bir mesaj gönderme veya randevu formu bulunmuyor. Site üzerinden terapi, danışmanlık veya acil müdahale hizmeti sunulmuyor.</p>
          <div className="contact-legal-links">
            <Link className="more" href="/gizlilik-kvkk">Gizlilik Politikası <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="more" href="/kvkk-aydinlatma">KVKK Aydınlatma <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="more" href="/cerez-politikasi">Çerez Politikası <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <p className="contact-emergency">Acil bir güvenlik tehlikesi yaşıyorsanız Türkiye'de 112'yi arayın veya en yakın acil servise başvurun. Bu iletişim kanalları acil destek hattı değildir.</p>
    </div>
  );
}
function LegalPolicyPage() {
  const policy = legalPolicies.find((item) => item.slug === currentPath);
  if (!policy) return <p>Bilgilendirme sayfası bulunamadı.</p>;
  return (
    <div className="legal-policy">
      <p className="legal-draft-status"><ShieldCheck size={20} aria-hidden="true"/> Yayın öncesi taslak — hukuki ve teknik doğrulama bekleniyor</p>
      <p className="topics-lead">{policy.intro}</p>
      <nav aria-label="Diğer bilgilendirme sayfaları" className="legal-links">
        {legalPolicies.filter((item) => item.slug !== policy.slug).map((item) => (
          <Link key={item.slug} href={"/" + item.slug}>{item.title} <ArrowUpRight size={14} aria-hidden="true" /></Link>
        ))}
      </nav>
      {policy.sections.map((section, i) => (
        <section key={section.title} aria-labelledby={"legal-section-" + i}>
          <h2 id={"legal-section-" + i}>{section.title}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
      {paths.has("/iletisim") && <p className="legal-policy-footer">İletişim: <Link href={"mailto:" + contact.email}>{contact.email}</Link>. Bu adres, KVKK kapsamındaki başvurular için kesinleşmiş resmî bir başvuru kanalı olarak ilan edilmemektedir.</p>}
    </div>
  );
}
function Content() {
  if (legalPolicies.some((item) => item.slug === currentPath)) return <LegalPolicyPage />;
  if (currentPath.startsWith("arastirmalar-literatur/")) return <ResearchDetail />;
  if (currentPath === "arastirmalar-literatur") return <ResearchIndex />;
  if (currentPath.startsWith("psikoloji-yazilari/")) return <PsychologyPost />;
  if (currentPath === "psikoloji-yazilari") return <PsychologyPostsIndex />;
  if (currentPath.split("/").length === 3 && currentPath.startsWith("psikoloji-konulari/")) return <PsychologyArticle />;
  if (currentPath.startsWith("psikoloji-konulari/")) return <PsychologyCategory />;
  switch (currentPath) {
    case "hakkimda":
      return <About />;
    case "psikoloji-konulari":
      return <PsychologyTopicsIndex />;
    case "calisma-alanlarim":
      return (
        <>
          <div className="working-intro">
            <p>Bu bölümde eğitimimi, geçmiş mesleki deneyimlerimi ve bilimsel ilgi alanlarımı anlatıyorum. Aşağıdaki başlıklar aktif danışmanlık veya terapi hizmeti duyurusu değildir.</p>
            <p>
              Psikoloji alanındaki mesleki deneyimlerim ve farklı disiplinlerdeki eğitimlerim,
              bireyi yalnızca yaşadığı güçlükler üzerinden değil; gelişimi, ilişkileri ve
              içinde bulunduğu yaşam koşullarıyla birlikte değerlendirmeme katkı sağlıyor.
            </p>
          </div>
          <Topics />
          <p className="working-disclaimer">
            Bu site üzerinden görüşme veya randevu talebi alınmıyor.
          </p>
        </>
      );
    case "online-terapi":
      return (
        <>
          <p><strong>Bilgilendirme taslağı.</strong> Bu sitede çevrim içi görüşme yapılmıyor ve randevu alınmıyor.</p>
          <h3>Mahremiyet</h3>
          <p>Çevrim içi görüşmelerde konuşmanın kimler tarafından duyulabileceği ve kişisel bilgilerin nasıl korunduğu önemlidir.</p>
          <h3>Bağlantı güvenliği</h3>
          <p>Kullanılan uygulamanın verileri nerede sakladığı ve bağlantı kesilirse nasıl iletişim kurulacağı önceden açıklığa kavuşturulmalıdır.</p>
          <Link className="more" href="/sss">Sık sorulan sorular <ArrowRight size={18} /></Link>
        </>
      );
    case "blog":
      return (
        <>
          <p>
            Bu kısa yazılar genel bilgilendirme amaçlıdır. Kişisel değerlendirme
            yerine geçmez.
          </p>
          <Rows items={posts} />
        </>
      );
    case "sss":
      return <FaqPage />;
    case "iletisim":
      return <ContactPage />;
    default:
      return (
        <>
          <strong>Ön bilgilendirme taslağı · Hukuki inceleme bekliyor</strong>
          <p>
            Bu sürümde iletişim ve randevu formu yoktur. Site sizden sağlık
            bilgisi istemez. Uygulama analiz veya reklam çerezi kullanmaz.
          </p>
          <p>
            Sayfaları sunan hizmet sağlayıcı, bağlantı sırasında IP adresi ve
            istek zamanı gibi teknik verileri işleyebilir.
          </p>
          <p>
            Veri sorumlusunun kimliği, işleme amaçları ve hukuki sebepleri,
            toplama yöntemi, aktarım, saklama süreleri, KVKK kapsamındaki haklar
            ve başvuru kanalları yayın öncesinde doğrulanıp tamamlanacaktır.
          </p>
        </>
      );
  }
}
function App() {
  useEffect(() => {
    function followFragment() {
      const hash = location.hash;
      if (!hash) return;
      let id;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (!target?.matches("main, main h2, main article, main details")) return;
      if (target instanceof HTMLDetailsElement) target.open = true;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView();
      // Initial font loading can move the heading after React mounts.
      document.fonts.ready.then(() => {
        if (location.hash === hash && document.activeElement === target)
          target.scrollIntoView();
      });
    }
    followFragment();
    window.addEventListener("hashchange", followFragment);
    return () => window.removeEventListener("hashchange", followFragment);
  }, []);

  if (current < 0) return <Link href="/">Sayfa bulunamadı. Ana sayfaya dön</Link>;
  const [, title, description] = pages[current];
  if (!import.meta.env.SSR) {
    document.title = title + " | Psikolog Aynur Çoban";
    document
      .querySelector("meta[name=description]")
      ?.setAttribute("content", description);
  }
  return (
    <>
      <Link className="sr-only focus:not-sr-only" href="#icerik">
        İçeriğe geç
      </Link>
      <Header />
      <main id="icerik">
        {currentPath === "" ? (
          <Home />
        ) : (
          <>
            <div className="hero inner">
              <div className="wrap">
                <h1>{title}</h1>
              </div>
            </div>
            <section
              className={
                "wrap content py-16 " +
                (!["online-terapi", "blog", "sss", "iletisim", "gizlilik-kvkk"].includes(currentPath) ? "" : "narrow")
              }
            >
              <Content />
            </section>
          </>
        )}
      </main>
      <footer>
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10">
          <Brand />
          <Link href="/iletisim">İletişim</Link>
          <Link href="/gizlilik-kvkk">Gizlilik Politikası</Link>
          <Link href="/kvkk-aydinlatma">KVKK Aydınlatma</Link>
          <Link href="/cerez-politikasi">Çerez Politikası</Link>
        </div>
      </footer>
    </>
  );
}
return App;
}

if (!import.meta.env.SSR) {
  const path = decodeURI(location.pathname).replace(/^\/+|\/+$/g, "").replace(/\.html$/, "");
  const Site = createSite(source, path);
  createRoot(document.getElementById("root")!).render(<Site />);
}
