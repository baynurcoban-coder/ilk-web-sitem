import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export const stages = [
  "draft", "editorial-review", "scientific-review", "ethics-review",
  "approval-pending", "approved", "published", "archived",
];
const files = {
  pages: "pages", content: "content", faqItems: "faq", legalPolicies: "legal-policies",
  psychologyCategories: "psychology-categories", psychologyArticles: "psychology-articles",
  psychologyPosts: "psychology-posts", researchReviews: "research-reviews",
};
export function source() {
  return Object.fromEntries(Object.entries(files).map(([key, file]) =>
    [key, JSON.parse(readFileSync("src/" + file + ".json", "utf8"))]));
}

const digest = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const date = x => typeof x === "string" && Number.isFinite(Date.parse(x)) &&
  new Date(x).toISOString() === x;
const named = x => typeof x === "string" && x.trim().length > 0;

// A decision applies to one record and revision. A missing decision is never consent.
export function eligible(record, decision, now = Date.now()) {
  if (!decision || decision.status !== "published" || decision.type !== record.type ||
      decision.approvedVersion !== record.version || !named(decision.author) ||
      !Array.isArray(decision.history) || !date(decision.publishedAt) ||
      Date.parse(decision.publishedAt) > now) return false;
  const events = decision.history.slice(-7);
  if (events.length !== 7 || !events.every((e, i) =>
    e?.status === stages[i] && e.version === record.version && named(e.by) &&
    date(e.at) && (!i || e.at >= events[i-1].at))) return false;
  return events[6].at === decision.publishedAt &&
    decision.scientificReview === true && decision.ethicsReview === true &&
    decision.userApproval === true && decision.release === true;
}

// Stable keys use original slugs/IDs, never a page's array position.
export function inventory(data) {
  const records = new Map();
  const routes = new Map(data.pages.map(row => [row[0], row]));
  if (routes.size !== data.pages.length) throw Error("Yinelenen rota");
  const template = digest(["production.mjs", "src/main.tsx", "src/interactions.ts", "public/imza.png",
    "public/aynur-480.webp", "public/aynur-960.webp", "public/vadi.webp",
    "public/favicon.svg"].map(f => digest(readFileSync(f))));
  const add = (type, key, item, path, collection) => {
    const id = type + ":" + key;
    if (!named(key) || records.has(id)) throw Error("Eksik veya yinelenen kimlik: " + id);
    if (path !== undefined && (!routes.has(path) ||
        (path && !/^[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(path)))) throw Error("Geçersiz rota: " + id);
    const { status, ...body } = item;
    const version = digest([id, path, routes.get(path), body, template]);
    records.set(id, { id, type, version, path, item, collection, status });
  };
  const {profile, contact, posts, topics} = data.content;
  const base = new Map([
    ["", {profile}], ["hakkimda", {profile}], ["calisma-alanlarim", {}],
    ["online-terapi", {}], ["blog", {posts}], ["sss", {}], ["iletisim", {contact}],
    ["psikoloji-konulari", {}], ["psikoloji-yazilari", {}], ["arastirmalar-literatur", {}],
  ]);
  for (const [path, body] of base) add("page", path || "home", body, path);
  for (const x of topics) add("area", x.icon, x);
  for (const x of data.faqItems) add("faq", x.id, x, undefined, "faqItems");
  for (const x of data.legalPolicies) add("legal", x.slug, x, x.slug, "legalPolicies");
  for (const x of data.psychologyCategories)
    add("category", x.slug, x, "psikoloji-konulari/" + x.slug, "psychologyCategories");
  for (const x of data.psychologyArticles)
    add("guide", x.id, x, "psikoloji-konulari/" + x.categorySlug + "/" + x.slug, "psychologyArticles");
  for (const x of data.psychologyPosts)
    add("post", x.slug, x, "psikoloji-yazilari/" + x.slug, "psychologyPosts");
  for (const x of data.researchReviews)
    add("review", x.slug, x, "arastirmalar-literatur/" + x.slug, "researchReviews");
  const covered = [...records.values()].map(x => x.path).filter(x => x !== undefined);
  if (covered.length !== routes.size || new Set(covered).size !== routes.size)
    throw Error("İçerik ile rota listesi eşleşmiyor");
  return records;
}

export function select(data, policy) {
  const records = inventory(data);
  const live = new Set();
  const paths = new Set();
  for (const r of records.values()) {
    const needsStatus = ["guide","post","review","faq"].includes(r.type);
    if ((needsStatus || Object.hasOwn(r.item, "status")) && r.status !== "published") continue;
    if (!eligible(r, policy.records?.[r.id])) continue;
    if (r.type === "guide" && !live.has("category:" + r.item.categorySlug)) continue;
    live.add(r.id);
    if (r.path !== undefined) paths.add(r.path);
  }
  const selected = key => [...records.values()]
    .filter(r => r.collection === key && live.has(r.id)).map(r => r.item);
  const categories = selected("psychologyCategories");
  const guides = selected("psychologyArticles");
  const posts = selected("psychologyPosts");
  const shortage = [];
  function related(item, list, key, field = "related") {
    const ids = [...new Set(item[field])].filter(id =>
      list.some(target => target !== item && target[key] === id)).slice(0, 3);
    if (ids.length < 3) shortage.push({ id: item.id || item.slug, count: ids.length });
    return { ...item, [field]: ids };
  }
  const content = data.content;
  const result = {
    pages: data.pages.filter(row => paths.has(row[0])),
    content: {
      profile: paths.has("") || paths.has("hakkimda") ? content.profile : {name:"Aynur Çoban"},
      topics: content.topics.filter(t => live.has("area:" + t.icon)),
      contact: paths.has("iletisim") ? content.contact : {},
      posts: paths.has("blog") ? content.posts : [],
    },
    psychologyCategories: categories,
    psychologyArticles: guides.map(g => related(g, guides, "categorySlug")),
    psychologyPosts: posts.map(p => related(p, posts, "slug")),
    researchReviews: selected("researchReviews").map(r => related(r, posts, "slug", "relatedPosts")),
    legalPolicies: selected("legalPolicies"),
    faqItems: paths.has("sss") ? selected("faqItems") : [],
  };
  return { result, paths, shortage };
}

export function seo(paths, policy) {
  const urls = new Map();
  if (policy.indexing === true && paths.size) {
    const url = new URL(policy.origin);
    if (url.protocol !== "https:" || url.origin !== policy.origin)
      throw Error("Doğrulanmış HTTPS kök adresi gerekli");
    for (const path of paths) urls.set(path, url.origin + "/" + path);
  }
  return urls;
}
