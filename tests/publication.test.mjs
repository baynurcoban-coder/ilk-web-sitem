import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";
import { chromium } from "playwright";
import { inventory, select, stages, source, eligible } from "../publication.mjs";
import { generate } from "../production.mjs";
import policy from "../publication.json" with { type: "json" };

function fixture() {
  const data = source();
  data.psychologyPosts = ["ilk", "diger", "kapali"].map((slug, i) => ({
    slug, title: "Örnek " + slug, category: "Örnek", intro: "Deneme " + slug,
    sections: [{ id:"test", title:"Test", body:"İçerik " + slug }],
    related: ["ilk","diger","diger","kapali"], status: i === 2 ? "draft" : "published",
  }));
  data.pages.splice(46,25,...data.psychologyPosts.map(x =>
    ["psikoloji-yazilari/" + x.slug, x.title, x.intro]));
  data.faqItems = ["ornek","gizli"].map((id,i) => ({
    id, question: "Soru " + id, answer: "Yanıt " + id, status: i ? "draft" : "published",
  }));
  data.pages[5] = ["sss","Örnek SSS","Örnek açıklama"];
  return data;
}
function permit(r) {
  const history = stages.slice(0,7).map((status,i) => ({
    status, at:new Date(1000*i).toISOString(), by:"test", version:r.version,
  }));
  return { type:r.type, status:"published", author:"test", scientificReview:true,
    ethicsReview:true, userApproval:true, release:true, approvedVersion:r.version,
    publishedAt:history.at(-1).at, history };
}

test("Sentetik kayıt için iki ayrı karar, geçerli geçmiş ve güncel sürüm zorunlu", () => {
  const data = fixture();
  const r = inventory(data).get("post:ilk");
  const d = permit(r);
  assert(eligible(r,d));
  for (const status of [...stages.filter(s => s !== "published"), "other", null, undefined])
    assert(!eligible(r,{...d,status}));
  for (const key of Object.keys(d)) assert(!eligible(r,{...d,[key]:undefined}));
  assert(!eligible(r,{...d,history:d.history.slice(1)}));
  const rules = { records: { [r.id]:d } };
  for (const state of ["approved","invalid",undefined]) {
    data.psychologyPosts[0].status = state;
    assert.equal(select(data,rules).paths.size,0);
  }
  data.psychologyPosts[0].status = "published";
  data.psychologyPosts[0].intro += " değişti";
  assert.equal(select(data,rules).paths.size,0);
});

async function serve(t, outDir) {
  const server = await preview({ configFile:false, appType:"mpa", build:{outDir},
    preview:{host:"127.0.0.1",port:0,strictPort:true} });
  t.after(() => server.close());
  return server.resolvedUrls.local[0];
}

test("Gerçek 84 rota ve 77 inceleme kaydı yalnız önizlemede", async t => {
  const data = source();
  const all = [...inventory(data).values()];
  assert.equal(all.length,115);
  assert.equal(all.filter(r => r.status === "editorial-review").length,77);
  assert.deepEqual([data.psychologyCategories,data.psychologyArticles,data.psychologyPosts,
    data.researchReviews,data.faqItems,data.content.topics,data.legalPolicies].map(a=>a.length),
    [18,18,25,10,24,7,3]);
  assert.equal(data.pages.length,84);
  assert.equal(select(data,policy).paths.size,0);
  assert.deepEqual(readdirSync("dist",{recursive:true}).sort(),["404.html","robots.txt"]);
  const base = await serve(t,"dist");
  for (const [path] of data.pages) {
    const html = readFileSync("dist-preview/"+(path||"index")+".html","utf8");
    assert.match(html,/noindex,nofollow/);
    for (const suffix of ["", ".html", "/"]) {
      const res = await fetch(base+(path || (suffix === ".html" ? "index" : ""))+suffix);
      assert.equal(res.status,404,path+suffix);
      await res.text();
    }
  }
});

test("Karma çıktı, arama, bağlantılar, eksik kartlar ve indeksleme", async t => {
  const dir = mkdtempSync(join(tmpdir(),"yayin-"));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const data = fixture();
  const catalogue = inventory(data);
  const rules = {records:{},indexing:true,origin:"https://example.invalid"};
  for (const id of ["page:sss","faq:ornek","post:ilk","post:diger"])
    rules.records[id] = permit(catalogue.get(id));
  const out = join(dir,"out");
  const {paths,shortage} = await generate(data,rules,out);
  assert.equal(paths.size,3);
  assert.deepEqual(shortage.map(s=>s.count),[1,1]);
  const files = readdirSync(out,{recursive:true,withFileTypes:true}).filter(f=>f.isFile());
  const forbidden = ["Deneme kapali","kapali","Soru gizli","Yanıt gizli",
    ...source().pages.map(row=>row[2]), ...source().faqItems.map(q=>q.answer)];
  for (const f of files) {
    const bytes = readFileSync(join(f.parentPath,f.name));
    assert(!/\.(map|json)$/.test(f.name));
    assert(!forbidden.some(s=>bytes.includes(s)),f.name);
  }
  const sitemap = readFileSync(join(out,"sitemap.xml"),"utf8");
  assert.equal(sitemap.match(/<loc>/g).length,3);
  const base = await serve(t,out);
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
  t.after(()=>browser.close());
  const tab = await browser.newPage({viewport:{width:320,height:800}});
  const errors=[];
  tab.on("pageerror",e=>errors.push(e.name));
  tab.on("response",r=>{if(r.status()>=400) errors.push(r.status())});
  for (const path of paths) {
    await tab.goto(base+path);
    const canonical = rules.origin+"/"+path;
    assert(sitemap.includes("<loc>"+canonical+"</loc>"));
    assert.equal(await tab.locator('link[rel=canonical]').getAttribute("href"),canonical);
    for (const p of await tab.locator('a[href^="/"]').evaluateAll(a=>a.map(e=>e.pathname.slice(1))))
      assert(paths.has(p),p);
    if (path==="sss") {
      await tab.fill("#faq-query","gizli");
      assert.equal(await tab.locator("details:visible").count(),0);
      await tab.fill("#faq-query","ornek");
      assert.equal(await tab.locator("details:visible").count(),1);
    } else assert.equal(await tab.locator(".article-related a").count(),1);
  }
  assert.deepEqual(errors,[]);
});

test("Kategori, rehber, çalışma alanı ve yasal kayıtlar birbirine izin vermez", () => {
  const data = fixture();
  const category = { slug:"deneme", title:"Kategori", description:"Örnek", subtopics:[] };
  const guide = { id:"sentetik", slug:"giris", categorySlug:"deneme", title:"Giriş", related:[], status:"published" };
  const legal = { slug:"ornek-belge", title:"Belge", intro:"Örnek", sections:[] };
  data.psychologyCategories.push(category);
  data.psychologyArticles.push(guide);
  data.legalPolicies.push(legal);
  data.content.topics.push({ icon:"ornek", title:"Alan", body:"Örnek" });
  data.pages.push(["psikoloji-konulari/deneme","Kategori","Örnek"],
    ["psikoloji-konulari/deneme/giris","Giriş","Örnek"],["ornek-belge","Belge","Örnek"]);
  const catalog = inventory(data);
  const records = {"guide:sentetik":permit(catalog.get("guide:sentetik"))};
  assert.equal(select(data,{records}).paths.size,0);
  for (const key of ["category:deneme","area:ornek","legal:ornek-belge"])
    records[key] = permit(catalog.get(key));
  const {result,paths} = select(data,{records});
  assert.equal(paths.size,3);
  assert.deepEqual(result.content.topics.map(x=>x.icon),["ornek"]);
  assert.deepEqual(result.legalPolicies,[legal]);
  assert.deepEqual(result.psychologyCategories,[category]);
  assert.equal(result.psychologyArticles.length,1);
  category.title += " yeni";
  assert.deepEqual([...select(data,{records}).paths],["ornek-belge"]);
});

test("Yayın izni indeksleme izni vermez", async () => {
  const {seo} = await import("../publication.mjs");
  const paths = new Set(["sss"]);
  assert.equal(seo(paths,{origin:"https://example.invalid"}).size,0);
  assert.throws(()=>seo(paths,{indexing:true,origin:"http://example.invalid"}));
  assert.throws(()=>seo(paths,{indexing:true,origin:"https://example.invalid/path"}));
});
