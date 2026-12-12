import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(packageRoot, "dist", "public");
const template = await readFile(path.join(publicDir, "index.html"), "utf8");
const seoPages = JSON.parse(
  await readFile(path.join(packageRoot, "src", "data", "seoPages.json"), "utf8"),
);
const pages = [
  ...Object.values(seoPages.pages),
  ...Object.values(seoPages.products),
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function upsertMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`<meta\\s+${attribute}=["']${escapedKey}["'][^>]*>`, "i");
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace("</head>", `  ${tag}\n  </head>`);
}

function renderPage(templateHtml, page) {
  const canonical = `${seoPages.siteUrl}${page.path}`;
  const links = page.links
    .map(({ href, label }) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`)
    .join(" · ");
  const fallback = [
    '<main style="max-width:70rem;margin:7rem auto 3rem;padding:0 1.5rem;font:1rem/1.6 sans-serif">',
    `<p>Ozy Sneakers · Pundri, Kaithal</p>`,
    `<h1>${escapeHtml(page.heading)}</h1>`,
    `<p>${escapeHtml(page.intro)}</p>`,
    `<nav aria-label="Related pages">${links}</nav>`,
    "</main>",
  ].join("");

  if (!templateHtml.includes('<div id="root"></div>')) {
    throw new Error("Vite index template is missing the expected React root.");
  }

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)}</title>`)
    .replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);

  html = upsertMeta(html, "name", "description", page.description);
  html = upsertMeta(html, "name", "title", page.title);
  html = upsertMeta(html, "property", "og:title", page.title);
  html = upsertMeta(html, "property", "og:description", page.description);
  html = upsertMeta(html, "property", "og:url", canonical);
  html = upsertMeta(html, "name", "twitter:title", page.title);
  html = upsertMeta(html, "name", "twitter:description", page.description);

  const canonicalTag = `<link rel="canonical" href="${escapeHtml(canonical)}" />`;
  const canonicalPattern = /<link\s+rel=["']canonical["'][^>]*>/i;
  html = canonicalPattern.test(html)
    ? html.replace(canonicalPattern, canonicalTag)
    : html.replace("</head>", `  ${canonicalTag}\n  </head>`);

  return html;
}

for (const page of pages) {
  const outputPath = page.path === "/"
    ? path.join(publicDir, "index.html")
    : path.join(publicDir, `${page.path.slice(1)}.html`);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, renderPage(template, page), "utf8");
  console.log(`Pre-rendered ${page.path}`);
}
