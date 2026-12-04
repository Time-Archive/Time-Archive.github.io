// sitemap.xml 생성: node tools/sitemap.js  (식물·비바리움·생물을 추가한 뒤 다시 실행)
global.window = {};
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
for (const f of ["plants.js", ...fs.readdirSync(path.join(root, "data")).filter((f) => /^plants-.*\.js$/.test(f)), "vivariums.js", "animals.js"])
  eval(fs.readFileSync(path.join(root, "data", f), "utf8"));
const BASE = "https://time-archive.github.io/";
const last = (p) => [...(p.photos || [])].map((x) => x.date).filter(Boolean).sort().at(-1) || p.addedAt || "";
const urls = [
  ["", "1.0", "weekly"], ["plants.html", "0.9", "weekly"], ["beginner.html", "0.8", "weekly"], ["vivariums.html", "0.7", "monthly"], ["animals.html", "0.6", "monthly"],
  ["notice.html", "0.7", "weekly"], ["contact.html", "0.6", "monthly"],
].map(([u, pr, f]) => ({ loc: BASE + u, pr, f, lm: "" }));
(window.TA_PLANTS || []).forEach((p) => urls.push({ loc: `${BASE}plant.html?id=${encodeURIComponent(p.id)}`, pr: "0.8", f: "weekly", lm: last(p) }));
(window.TA_VIVARIUMS || []).forEach((v) => urls.push({ loc: `${BASE}vivarium.html?id=${encodeURIComponent(v.id)}`, pr: "0.5", f: "monthly", lm: last(v) }));
(window.TA_ANIMALS || []).forEach((a) => urls.push({ loc: `${BASE}animal.html?id=${encodeURIComponent(a.id)}`, pr: "0.5", f: "monthly", lm: last(a) }));
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u.loc.replace(/&/g, "&amp;")}</loc>${u.lm ? `<lastmod>${u.lm}</lastmod>` : ""}<changefreq>${u.f}</changefreq><priority>${u.pr}</priority></url>`).join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), xml);
console.log("sitemap.xml", urls.length, "urls");
