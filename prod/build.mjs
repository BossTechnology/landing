// Production layer for the Boss.Technology site.
//
// The site in index.html, es/, en/ and assets/ is synced from the «Website Boss» artifact and gets
// overwritten on every sync. Everything needed for production lives here instead and is applied to
// public/ at build time, after scripts/copy-site.mjs:
//   - SEO: canonical, hreflang, Open Graph/Twitter image, JSON-LD, sitemap.xml, robots.txt
//   - fixes broken relative asset paths and the "Web: " prefix in the home title
//   - removes internal pages (style guide) from the published site
//   - loads prod/static/prod.css (design and mobile fixes, cookie banner) and prod.js
//     (cookie consent + Google Analytics 4, real form submission)
//
// Env: SITE_URL (default https://boss.technology), GA_MEASUREMENT_ID (e.g. G-XXXXXXX; no GA if empty).
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const OUT = "public";
const SITE_URL = (process.env.SITE_URL || "https://boss.technology").replace(/\/+$/, "");
const GA_ID = (process.env.GA_MEASUREMENT_ID || "").trim();
const INTERNAL = ["es/guia-estilo.html", "en/guia-estilo.html", "en/style-guide.html"];

if (!existsSync(path.join(OUT, "index.html"))) {
  console.error("prod: public/index.html not found — run scripts/copy-site.mjs first");
  process.exit(1);
}
if (GA_ID && !/^G-[A-Z0-9]+$/i.test(GA_ID)) {
  console.error(`prod: GA_MEASUREMENT_ID "${GA_ID}" doesn't look like a GA4 ID (G-XXXXXXX)`);
  process.exit(1);
}

const log = [];

/* ---------- 0. blog posts from prod/posts/ ---------- */
// Each prod/posts/*.mjs holds a post's content. The page is built on top of an existing post of the
// artifact (same language), so header, footer and styles follow the artifact. Every piece that is
// replaced is checked: if the artifact's post template changes, the build stops instead of publishing
// a broken page. The post's card is added first in the blog index and the home page blog carousel.
const POSTS = [];
if (existsSync("prod/posts")) {
  for (const f of readdirSync("prod/posts").filter((f) => f.endsWith(".mjs")).sort()) {
    POSTS.push((await import(path.resolve("prod/posts", f))).default);
  }
}
{
  const attr = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const sub = (html, re, fn, what, file) => {
    let hit = false;
    const out = html.replace(re, (...m) => { hit = true; return typeof fn === "function" ? fn(...m) : fn; });
    if (!hit) { console.error(`prod: post ${file}: couldn't find ${what} in the template — the artifact's post layout changed`); process.exit(1); }
    return out;
  };
  // the artifact's blog index card for a post slug, re-pointed to be used from inside blog/
  const indexCard = (lang, slug) => {
    const idx = readFileSync(path.join(OUT, `${lang}/blog.html`), "utf8");
    const m = idx.match(new RegExp(`<article class="blg-card"><a href="blog/${slug}\\.html"[\\s\\S]*?</article>`));
    return m ? m[0].replace(`href="blog/${slug}.html"`, `href="${slug}.html"`).replace(/src="\.\.\/assets\//g, 'src="../../assets/') : "";
  };
  for (const p of POSTS) {
    const F = p.file;
    const slug = path.posix.basename(F, ".html");
    let t = readFileSync(path.join(OUT, p.template), "utf8");
    // head
    t = sub(t, /<title>[^<]*<\/title>/, `<title>${attr(p.title)}</title>`, "<title>", F);
    t = sub(t, /(<meta name="description" content=")[^"]*"/, (m, a) => `${a}${attr(p.description)}"`, "meta description", F);
    t = sub(t, /(<meta property="og:title" content=")[^"]*"/, (m, a) => `${a}${attr(p.title)}"`, "og:title", F);
    t = sub(t, /(<meta property="og:description" content=")[^"]*"/, (m, a) => `${a}${attr(p.description)}"`, "og:description", F);
    // language switch (header and menu data) → this post's translation
    const other = p.lang === "es" ? "en" : "es";
    const head = t.slice(t.indexOf("<header"), t.indexOf("</header>"));
    const sw = head.match(new RegExp(`href="([^"]+)"[^>]*>${other}</a>`));
    if (!sw) { console.error(`prod: post ${F}: no language switch in the template header`); process.exit(1); }
    t = t.split(sw[1]).join(path.posix.relative(path.posix.dirname(F), p.alt));
    // main
    let mi = t.indexOf("<main"), me = t.indexOf("</main>");
    // outside <main> (header switch, menu data), the template links to itself: point those to this post
    {
      const self = path.posix.basename(p.template);
      const fix = (x) => x.split(`href="${self}"`).join(`href="${slug}.html"`).split(`href=\\"${self}\\"`).join(`href=\\"${slug}.html\\"`);
      const before = fix(t.slice(0, mi)), after = fix(t.slice(me));
      t = before + t.slice(mi, me) + after;
      mi = before.length; me = t.length - after.length;
    }
    let m = t.slice(mi, me);
    m = sub(m, /<ul class="pst-chips">[\s\S]*?<\/ul>/, `<ul class="pst-chips">${p.chips.map((c) => `<li>${c}</li>`).join("")}</ul>`, "chips", F);
    m = sub(m, /<h1>[\s\S]*?<\/h1>/, `<h1>${p.h1}</h1>`, "h1", F);
    m = sub(m, /<p class="pst-dek">[\s\S]*?<\/p>/, `<p class="pst-dek">${p.dek}</p>`, "dek", F);
    m = sub(m, /<time datetime="[^"]*">[^<]*<\/time> · [^<]*/, `<time datetime="${p.date}">${p.dateText}</time> · ${p.readTime}`, "byline date", F);
    m = sub(m, /<div class="pst-cover"><img [^>]*\/?><\/div>/, `<div class="pst-cover"><img src="../../assets/blog/${p.cover.src}" alt="" width="${p.cover.w}" height="${p.cover.h}"/></div>`, "cover", F);
    m = sub(m, /(<nav class="pst-toc"[^>]*><p>[^<]*<\/p>)<ol>[\s\S]*?<\/ol>/, (x, a) => `${a}<ol>${p.toc.map(([id, txt]) => `<li><a href="#${id}">${txt}</a></li>`).join("")}</ol>`, "table of contents", F);
    m = sub(m, /(<div class="pst-body post-body">)[\s\S]*?(<\/div><\/div><\/article>)/, (x, a, b) => `${a}${p.body}${b}`, "post body", F);
    const cards = p.related.map((r) => indexCard(p.lang, r)).filter(Boolean).join("");
    m = sub(m, /(<section class="pst-rel">[\s\S]*?<div class="blg-grid[^"]*">)[\s\S]*?(<\/div><\/section>)/, (x, a, b) => `${a}${cards}${b}`, "related articles", F);
    m = sub(m, /(<section class="[^"]*sec-cta"[^>]*>[\s\S]*?<h2[^>]*>)[^<]*(<\/h2><p[^>]*>)[^<]*(<\/p><div class="mt-7"><a[^>]*href=")[^"]*("[^>]*>)[^<]*/,
      (x, a, b, c, d) => `${a}${p.cta.h2}${b}${p.cta.p}${c}../contacto.html${d}${p.cta.label}`, "closing call to action", F);
    t = t.slice(0, mi) + m + t.slice(me);
    mkdirSync(path.dirname(path.join(OUT, F)), { recursive: true });
    writeFileSync(path.join(OUT, F), t);

    // card in the blog index (cloned from its first card)
    const idxFile = path.join(OUT, `${p.lang}/blog.html`);
    let idx = readFileSync(idxFile, "utf8");
    if (!idx.includes(`href="blog/${slug}.html"`)) {
      const first = idx.match(/<article class="blg-card">[\s\S]*?<\/article>/);
      if (!first) { console.error(`prod: post ${F}: no card in ${p.lang}/blog.html to copy`); process.exit(1); }
      const c = p.card;
      const card = first[0]
        .replace(/href="blog\/[^"]+\.html"/, `href="blog/${slug}.html"`)
        .replace(/aria-label="[^"]*"/, `aria-label="${attr(c.title)}"`)
        .replace(/src="([^"]*\/blog\/)[^"]+"/, (x, a) => `src="${a}${c.thumb}"`)
        .replace(/(<span class="blg-cat">)[^<]*/, (x, a) => a + c.category)
        .replace(/<time datetime="[^"]*">[^<]*/, `<time datetime="${p.date}">${p.cardDate}`)
        .replace(/(<h3>)[^<]*/, (x, a) => a + c.title)
        .replace(/(<\/h3><p>)[^<]*/, (x, a) => a + c.text)
        .replace(/<ul class="blg-tags">[\s\S]*?<\/ul>/, `<ul class="blg-tags">${c.tags.map((g) => `<li>${g}</li>`).join("")}</ul>`);
      idx = idx.replace(first[0], card + first[0]);
      writeFileSync(idxFile, idx);
    }
    // card in the home page blog carousel (cloned from its first card)
    const homeFile = path.join(OUT, p.lang === "es" ? "index.html" : "en/index.html");
    let home = readFileSync(homeFile, "utf8");
    const bi = home.indexOf('class="blog3');
    if (bi > -1 && !home.includes(`blog/${slug}.html"`)) {
      const from = home.indexOf("<article", bi), to = home.indexOf("</article>", from) + 10;
      const first = home.slice(from, to), c = p.card;
      const card = first
        .replace(/src="([^"]*\/blog\/)[^"]+"/, (x, a) => `src="${a}${c.thumb}"`)
        .replace(/(text-body-xs[^"]*">)[^<]*(<\/span>)/, (x, a, b) => a + c.category + b)
        .replace(/(<\/div><p [^>]*>)[^<]*(<\/p>)/, (x, a, b) => a + p.cardDate + b)
        .replace(/(<h3 [^>]*>)[^<]*/, (x, a) => a + c.title)
        .replace(/href="([^"]*blog\/)[^"]+\.html"/, (x, a) => `href="${a}${slug}.html"`)
        .replace(/aria-label="[^"]*"/, `aria-label="${attr(c.title)}"`);
      home = home.slice(0, from) + card + home.slice(from);
      writeFileSync(homeFile, home);
    } else if (bi < 0) log.push(`post ${F}: no blog carousel on the home page, card not added`);
    log.push(`post: ${F}`);
  }
}

/* ---------- helpers ---------- */
const htmlFiles = [];
(function walk(dir) {
  for (const f of readdirSync(path.join(OUT, dir))) {
    const rel = path.posix.join(dir, f);
    if (statSync(path.join(OUT, rel)).isDirectory()) { if (!["assets", "prod"].includes(f)) walk(rel); }
    else if (f.endsWith(".html")) htmlFiles.push(rel);
  }
})("");

// Clean URLs (served by proxy.js): "index.html" → "/", "en/index.html" → "/en", "es/compania.html" → "/es/compania"
const urlOf = (file) => (file === "index.html" || file === "es/index.html" ? "/" : "/" + file.replace(/(\/index)?\.html$/, ""));
const abs = (file) => SITE_URL + urlOf(file);
const langOf = (file) => (file.startsWith("en/") ? "en" : "es");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const resolve = (from, href) => path.posix.normalize(path.posix.join(path.posix.dirname(from), href.split(/[?#]/)[0]));

/* ---------- 1. internal pages are not published ---------- */
for (const f of INTERNAL) {
  if (existsSync(path.join(OUT, f))) { rmSync(path.join(OUT, f)); log.push(`removed internal page ${f}`); }
}
const pages = htmlFiles.filter((f) => !INTERNAL.includes(f));

/* ---------- 2. read pages, fix broken relative paths, find language alternates ---------- */
const docs = {};
if (readFileSync(path.join(OUT, "index.html"), "utf8").includes("<!-- prod -->")) {
  console.error("prod: public/ was already processed — run scripts/copy-site.mjs first");
  process.exit(1);
}
for (const file of pages) {
  let html = readFileSync(path.join(OUT, file), "utf8");
  // Relative asset paths that don't exist from this page but do from the site root
  // (content copied between the root home and en/ without adjusting the path).
  html = html.replace(/\b(src|href|poster)="(?!https?:|\/|#|data:|mailto:|tel:)([^"]+)"/g, (m, attr, val) => {
    const target = resolve(file, val);
    if (existsSync(path.join(OUT, target)) || !existsSync(path.join(OUT, val.split(/[?#]/)[0]))) return m;
    const fixed = path.posix.relative(path.posix.dirname(file), val) || val;
    log.push(`fixed path in ${file}: ${val} → ${fixed}`);
    return `${attr}="${fixed}"`;
  });
  html = html.replace(/<title>Web: /, "<title>");
  docs[file] = html;
}
const alt = {};
for (const file of pages) {
  const other = langOf(file) === "es" ? "en" : "es";
  const header = docs[file].slice(docs[file].indexOf("<header"), docs[file].indexOf("</header>"));
  const m = header.match(new RegExp(`href="([^"]+)"[^>]*>${other}</a>`));
  const target = m && resolve(file, m[1]);
  if (target && docs[target]) alt[file] = target;
}

/* ---------- 3. SEO and production assets in every page ---------- */
// Social networks cache the preview image by URL: version it by content so a new image shows up.
const OG_VERSION = Object.fromEntries(["es", "en"].map((l) =>
  [l, createHash("sha256").update(readFileSync(`prod/static/og-${l}.jpg`)).digest("hex").slice(0, 8)]));
const ORG = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Boss.Technology",
  url: SITE_URL + "/",
  logo: SITE_URL + "/assets/brand/isotipo.svg",
  email: "admin@boss.technology",
  sameAs: ["https://www.linkedin.com/company/bosstechnology"],
};
for (const file of pages) {
  let html = docs[file];
  const lang = langOf(file);
  const es = lang === "es" ? file : alt[file];
  const en = lang === "en" ? file : alt[file];
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "Boss.Technology";
  const post = POSTS.find((x) => x.file === file);
  // a post's own image is versioned by the overrides step (it lives in prod/overrides/)
  const img = post && post.og ? `${SITE_URL}${post.og}` : `${SITE_URL}/prod/og-${lang}.jpg?v=${OG_VERSION[lang]}`;
  const tags = [
    `<link rel="canonical" href="${abs(file)}"/>`,
    ...(es && en ? [
      `<link rel="alternate" hreflang="es" href="${abs(es)}"/>`,
      `<link rel="alternate" hreflang="en" href="${abs(en)}"/>`,
      `<link rel="alternate" hreflang="x-default" href="${abs(es)}"/>`,
    ] : []),
    `<meta property="og:url" content="${abs(file)}"/>`,
    `<meta property="og:image" content="${img}"/>`,
    `<meta property="og:image:width" content="1200"/>`,
    `<meta property="og:image:height" content="630"/>`,
    `<meta property="og:image:alt" content="${esc(title)}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:image" content="${img}"/>`,
  ];
  if (!/property="og:type"/.test(html)) tags.push(`<meta property="og:type" content="website"/>`);
  if (post) {
    html = html.replace(/<meta property="og:type" content="website"\/>/, `<meta property="og:type" content="article"/>`);
    tags.push(`<meta property="article:published_time" content="${post.date}"/>`);
  }
  if (lang === "en") html = html.replace(/<meta property="og:locale" content="es_PE"\/>/, `<meta property="og:locale" content="en_US"/>`);
  if (file === "index.html" || file === "en/index.html") {
    const site = { "@context": "https://schema.org", "@type": "WebSite", name: "Boss.Technology", url: SITE_URL + "/", inLanguage: lang };
    tags.push(`<script type="application/ld+json">${JSON.stringify([ORG, site])}</script>`);
  }
  tags.push(`<link rel="stylesheet" href="/prod/prod.css"/>`);
  tags.push(`<script defer src="/prod/prod.js"${GA_ID ? ` data-ga="${GA_ID}"` : ""}></script>`);
  // Internal page links → absolute clean URLs. Also matches the escaped hrefs inside the menu HTML
  // that the artifact keeps as a JSON string in window.BOSS.
  html = html.replace(/href=(\\?")([^"\\]+?\.html)(#[^"\\]*)?\1/g, (m, q, val, hash) => {
    if (/^(https?:|\/\/|mailto:|tel:)/.test(val)) return m;
    const target = val.startsWith("/") ? val.slice(1) : resolve(file, val);
    if (!existsSync(path.join(OUT, target)) && !INTERNAL.includes(target)) return m;
    return `href=${q}${INTERNAL.includes(target) ? "/" : urlOf(target)}${hash || ""}${q}`;
  });
  html = html.replace(/<\/head>/, `<!-- prod -->${tags.join("")}<!-- /prod --></head>`);
  writeFileSync(path.join(OUT, file), html);
}

/* ---------- 3b. next.config.mjs (from the artifact) ---------- */
// It redirects "/en" to "/en/index.html". Config redirects run before proxy.js, so together with the
// ".html → clean URL" redirect it would loop. The artifact sync brings the rule back, so remove it on every build.
{
  const cfgFile = "next.config.mjs";
  const cfg = readFileSync(cfgFile, "utf8");
  const rule = /^[ \t]*\{\s*source:\s*["']\/en["'],\s*destination:\s*["']\/en\/index\.html["'][^}]*\},?[ \t]*\r?\n/m;
  if (rule.test(cfg)) { writeFileSync(cfgFile, cfg.replace(rule, "")); log.push("next.config.mjs: removed the /en → /en/index.html redirect (clean URLs)"); }
}

/* ---------- 4. sitemap.xml and robots.txt ---------- */
const lastmod = new Date().toISOString().slice(0, 10);
const sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
for (const file of [...pages].sort()) {
  const lang = langOf(file), es = lang === "es" ? file : alt[file], en = lang === "en" ? file : alt[file];
  const links = es && en ? `<xhtml:link rel="alternate" hreflang="es" href="${abs(es)}"/><xhtml:link rel="alternate" hreflang="en" href="${abs(en)}"/>` : "";
  sm.push(`  <url><loc>${abs(file)}</loc><lastmod>${lastmod}</lastmod>${links}</url>`);
}
sm.push("</urlset>", "");
writeFileSync(path.join(OUT, "sitemap.xml"), sm.join("\n"));
writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

/* ---------- 5. production assets ---------- */
mkdirSync(path.join(OUT, "prod"), { recursive: true });
cpSync("prod/static", path.join(OUT, "prod"), { recursive: true });

/* ---------- 6. asset overrides ---------- */
// Files in prod/overrides/ replace the artifact's file at the same path in public/
// (e.g. a new case photo that the artifact still has the old version of).
// The artifact's next.config.mjs serves /assets/* as "immutable" for a year, so a replaced file keeps the
// same URL and browsers would keep showing the old one: every reference gets "?v=<content hash>".
if (existsSync("prod/overrides")) {
  cpSync("prod/overrides", OUT, { recursive: true });
  const overrides = [];
  (function list(dir) {
    for (const f of readdirSync(dir)) {
      const p = path.join(dir, f);
      if (statSync(p).isDirectory()) list(p);
      else overrides.push({ rel: path.relative("prod/overrides", p).split(path.sep).join("/"), v: createHash("sha256").update(readFileSync(p)).digest("hex").slice(0, 8) });
    }
  })("prod/overrides");
  const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const textFiles = [];
  (function walk(dir) {
    for (const f of readdirSync(dir)) {
      const p = path.join(dir, f);
      if (statSync(p).isDirectory()) walk(p); else if (/\.(html|css|js)$/.test(f)) textFiles.push(p);
    }
  })(OUT);
  for (const o of overrides) {
    // relative or absolute reference to the file, not already versioned
    const ref = new RegExp(`((?:\\.\\.\\/)*\\/?${reEsc(o.rel)})(?![?\\w.-])`, "g");
    let n = 0;
    for (const t of textFiles) {
      const src = readFileSync(t, "utf8");
      const out = src.replace(ref, (m) => { n++; return `${m}?v=${o.v}`; });
      if (out !== src) writeFileSync(t, out);
    }
    log.push(`override: ${o.rel} (v=${o.v}, ${n} references)`);
  }
}

for (const l of log) console.log("prod:", l);
console.log(`prod: ${pages.length} pages ready for ${SITE_URL}${GA_ID ? ` · GA4 ${GA_ID}` : " · GA4 off (no GA_MEASUREMENT_ID)"}`);
