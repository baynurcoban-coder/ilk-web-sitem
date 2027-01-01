import { createRoot } from "react-dom/client";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Menu,
  X,
  Waves,
  HeartHandshake,
  Sprout,
  Plus,
  Video,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/lora";
import "@fontsource-variable/lora/wght-italic.css";
import "./style.css";
import pages from "./pages.json";

const current = pages.findIndex(
  ([path]) => path === location.pathname.split("/")[1].replace(/\.html$/, ""),
);
const link = (i: number) => "/" + pages[i][0];
const profile = {
  education: "Eğitim bilgileri yakında eklenecek.",
  contact: "İletişim bilgileri henüz yayımlanmadı.",
};
const topics = [
  {
    icon: Waves,
    title: "Kaygı ve Stres",
    body: "Günlük yaşamda baskı hissettiğiniz anları, bedeninizdeki işaretleri ve kaygıya eşlik eden düşünceleri birlikte inceleyebiliriz.",
  },
  {
    icon: HeartHandshake,
    title: "İlişkiler ve İletişim",
    body: "Yakın ilişkilerde tekrarlayan çatışmaları, ihtiyaçlarınızı ifade etmeyi ve kişisel sınırlarınızı konuşabiliriz.",
  },
  {
    icon: Sprout,
    title: "Öz Değer ve Özgüven",
    body: "Kendinizi başkalarıyla kıyasladığınız anlarda iç sesinizin size nasıl yaklaştığını ve seçimlerinizi nasıl etkilediğini araştırabiliriz.",
  },
];
const questions = [
  [
    "İlk görüşmede ne konuşulur?",
    "Sizi görüşmeye getiren konuyu ve beklentilerinizi anlatabilirsiniz. Nereden başlayacağınızı bilmiyorsanız bunu paylaşmanız da yeterli.",
  ],
  [
    "Online görüşme için neye ihtiyacım var?",
    "Kamerası ve mikrofonu çalışan bir cihaz, güvenilir bir internet bağlantısı ve konuşmanızı başkalarının duyamayacağı bir ortam hazırlayın.",
  ],
  [
    "Kaç görüşme gerekir?",
    "Süreç kişisel ihtiyaçlara göre değişir. Görüşmelerin sıklığını ve hedeflerinizi ilk görüşmede konuşabilirsiniz.",
  ],
  [
    "Ücret ve randevu bilgilerine nasıl ulaşabilirim?",
    "Ücret bilgileri henüz yayımlanmadı. Şu anda bu site üzerinden randevu alınamıyor.",
  ],
];
const posts = [
  [
    "Bir duyguyu adlandırmak",
    "“Kötü hissediyorum” dediğiniz bir anı düşünün. O anı biraz daha yakından tarif etseniz hangi kelimeleri seçerdiniz? Hayal kırıklığı, öfke ve endişe bazen bir arada bulunabilir.",
    "Örneğin bir arkadaşınız buluşmayı iptal ettiğinde hem üzülmüş hem de rahatlamış olabilirsiniz. Birini seçmek zorunda değilsiniz. Her iki duygunun da size hangi ihtiyacınızı hatırlattığını düşünebilirsiniz.",
  ],
  [
    "Yanıt vermeden önce zaman istemek",
    "Bir davet geldiğinde takviminize bakmadan evet dediğiniz oluyor mu? Bazen karşımızdakini bekletmemek için kendi ihtiyacımızı düşünmeden yanıt veririz.",
    "“Planıma bakıp akşam sana dönebilir miyim?” gibi bir cümle size düşünme alanı açabilir. Bu arada hem zamanınızı hem enerjinizi değerlendirebilir, ardından söz verdiğiniz zamanda yanıtınızı paylaşabilirsiniz.",
  ],
];
function Brand() {
  return (
    <a href="/" className="flex items-center gap-2 shrink-0">
      <svg
        width="44"
        height="52"
        viewBox="0 0 50 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M10 52Q29 35 32 10M24 34Q8 34 6 15Q21 20 24 34ZM28 26Q40 12 47 16Q43 28 28 26ZM31 17Q22 9 34 2Q36 9 31 17ZM16 44Q24 33 41 36Q31 47 16 44Z" />
      </svg>
      <span className="text-center">
        <small className="block tracking-[.32em] text-[10px] font-bold">
          PSİKOLOG
        </small>
        <span className="serif text-2xl">Aynur Çoban</span>
      </span>
    </a>
  );
}
function Appointment() {
  return (
    <a className="button" href={link(6)}>
      <CalendarDays size={18} />
      Randevu Al
    </a>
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
      <div className="wrap flex justify-between items-center py-5">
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
          {pages.slice(0, 7).map(([, title], i) => (
            <a
              key={title}
              href={link(i)}
              aria-current={current === i ? "page" : undefined}
            >
              {i === 5 ? "SSS" : title}
            </a>
          ))}
          <Appointment />
        </nav>
      </div>
    </header>
  );
}
function Topics() {
  return (
    <div className="grid md:grid-cols-3 gap-5">
      {topics.map(({ icon: Icon, title, body }, i) => (
        <article key={title} id={"alan-" + i} className="rounded-3xl p-7">
          <Icon size={38} strokeWidth={1.4} />
          <h3>{title}</h3>
          <p>{body}</p>
          {current === 0 && (
            <a className="more mt-5" href={link(2) + "#alan-" + i}>
              {"İncele"}
              <ArrowUpRight size={17} />
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
function Rows({ items }: { items: string[][] }) {
  return (
    <>
      {items.map(([title, ...body]) => (
        <details key={title} className="border-b border-green-900/20 py-5">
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
          <div className="label">Psikolog Aynur Çoban</div>
          <h1>
            Kendinize bir
            <br />
            <em>alan açın.</em>
          </h1>
          <p className="max-w-[485px]">
            Duygularınızı anlamak, kendinizi tanımak ve yaşamınızdaki zorlukları
            konuşmak için ilk adımı kendi hızınızda atın.
          </p>
          <div className="flex gap-4 flex-wrap mt-8">
            <Appointment />
            <a className="button outline-btn" href={link(3)}>
              Online Terapi <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2>Çalışma Alanlarım</h2>
          <a className="more" href={link(2)}>
            Tüm alanları gör <ArrowRight size={18} />
          </a>
        </div>
        <Topics />
      </section>
      <section className="wrap pb-20">
        <h2>Sıkça Sorulan Sorular</h2>
        <Rows items={questions} />
      </section>
    </>
  );
}
function Content() {
  switch (current) {
    case 1:
      return (
        <>
          <h2>Merhaba, ben Aynur Çoban.</h2>
          <p>
            Psikoloğum. Burada online görüşmelerin nasıl ilerleyebileceğini ve
            hangi konuları birlikte ele alabileceğimizi anlatıyorum. Başlamak
            için aklınızdaki sorulara göz atabilirsiniz.
          </p>
          <p>{profile.education}</p>
          <a className="more" href={link(5)}>
            Sıkça sorulan sorular <ArrowRight />
          </a>
        </>
      );
    case 2:
      return (
        <>
          <Topics />
          <h2>Nereden başlayabilirim?</h2>
          <p>
            Bir başlık seçmeniz gerekmiyor. Son zamanlarda zorlandığınız bir anı
            anlatmak ilk görüşme için bir başlangıç olabilir.
          </p>
        </>
      );
    case 3:
      return (
        <>
          <p>
            Online terapi, psikologla farklı mekânlardan görüntülü olarak
            görüşmenizi sağlar. Bu yöntemin size uygunluğunu psikologla birlikte
            değerlendirebilirsiniz.
          </p>
          <h3>Görüşmeden önce</h3>
          <p>
            Özel bir alan seçin. Kulaklığınızı ve bağlantınızı deneyin. Bağlantı
            kesilirse nasıl devam edeceğinizi önceden konuşun.
          </p>
          <h3>İlk görüşmede</h3>
          <p>
            Beklentilerinizi, gizliliği ve sınırlarını, görüşme sıklığını ve
            ücretleri konuşabilirsiniz. Anlatmaya hazır olmadığınız konuları
            sonraya bırakabilirsiniz.
          </p>
          <Appointment />
        </>
      );
    case 4:
      return (
        <>
          <p>
            Bu kısa yazılar genel bilgilendirme amaçlıdır. Kişisel değerlendirme
            yerine geçmez.
          </p>
          <Rows items={posts} />
        </>
      );
    case 5:
      return <Rows items={questions} />;
    case 6:
      return (
        <>
          <h2>Randevu ve iletişim</h2>
          <p>
            Bu bölüm hazırlık aşamasında. Şu anda randevu veya mesaj kabul
            edilmiyor. {profile.contact}
          </p>
          <a className="more" href={link(3)}>
            <Video /> Online görüşmeye hazırlık
          </a>
          <p>
            Acil bir tehlike durumunda Türkiye’de 112’yi arayın veya en yakın
            acil servise başvurun.
          </p>
        </>
      );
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
  if (current < 0) return <a href="/">Sayfa bulunamadı. Ana sayfaya dön</a>;
  const [, title, description] = pages[current];
  document.title = title + " | Psikolog Aynur Çoban";
  document
    .querySelector("meta[name=description]")
    ?.setAttribute("content", description);
  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#icerik">
        İçeriğe geç
      </a>
      <Header />
      <main id="icerik">
        {current === 0 ? (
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
                "wrap content py-16 " + (current === 2 ? "" : "narrow")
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
          <a href={link(6)}>İletişim</a>
          <a href={link(7)}>Gizlilik ve KVKK</a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
