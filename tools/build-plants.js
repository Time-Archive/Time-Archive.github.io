// 식물 상세 정적 페이지 생성: node tools/build-plants.js
// plant.html을 틀로 식물마다 plant/<id>.html을 만듭니다. 제목·설명·공유 미리보기·본문 요약을 HTML에 미리 넣어
// 검색 로봇(네이버·구글)과 카카오톡 등이 식물별 내용을 읽을 수 있게 합니다. 화면은 app.js가 기존과 똑같이 다시 그립니다.
// 식물 데이터나 stock.js를 바꾼 뒤 sitemap.js와 함께 다시 실행해서 커밋하세요.
global.window = {};
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
for (const f of ["plants.js", ...fs.readdirSync(path.join(root, "data")).filter((f) => /^plants-.*\.js$/.test(f)).sort(), "stock.js"])
  eval(fs.readFileSync(path.join(root, "data", f), "utf8"));
const PLANTS = window.TA_PLANTS || [];
const STOCK = (window.TA_STOCK && window.TA_STOCK.items) || {};
const BASE = "https://time-archive.github.io/";
const SITE = "플랜티멀X카이";
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tpl = fs.readFileSync(path.join(root, "plant.html"), "utf8");
const outDir = path.join(root, "plant");
fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (f.endsWith(".html")) fs.unlinkSync(path.join(outDir, f));

const photos = (p) => [...(p.photos || [])].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
const cover = (p) => photos(p).find((x) => !x.noCover) || photos(p)[0];
const fmtDate = (d) => (d ? String(d).slice(0, 10).replace(/-/g, ".") : "");
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/[\s·,]+\S*$/, "") + "…");
const won = (n) => `${Number(n).toLocaleString("ko-KR")}원`;
const chOf = (u) => (String(u || "").match(/products\/(\d+)/) || [])[1];

let n = 0;
for (const p of PLANTS) {
  const name = p.koreanName || p.scientificName;
  const title = `${name} ${p.scientificName} — ${SITE}`;
  const place = p.locality ? `산지 ${p.locality}` : p.nativeRange ? `자생지 ${p.nativeRange}` : "";
  // 설명문은 80자 이내(네이버 권고): 넘치면 과 → 산지 순으로 빼고, 그래도 넘치면 자름
  const tail = `. 날짜별 사진 기록과 구매 정보 — ${SITE}`;
  const head0 = `${name}(${p.scientificName})`;
  const desc = [[head0, p.family, place], [head0, place], [head0]].map((a) => a.filter(Boolean).join(" · ") + tail).find((d) => d.length <= 80) || cut(head0, 80);
  const url = `${BASE}plant/${encodeURIComponent(p.id)}.html`;
  const c = cover(p);
  const img = c ? BASE + c.src : BASE + "share.jpg";
  const st = STOCK[chOf(p.buy)];
  const price = st ? st.p : p.price;
  const status = !p.buy ? "판매 예정" : st && st.s === 0 ? "품절" : "판매 중";

  const rows = [
    ["학명", `${p.scientificName}${p.author ? " " + p.author : ""}`],
    ["국명", p.koreanName],
    ["과", p.family],
    ["산지", p.locality],
    ["자생지", p.nativeRange],
    ["채집 번호", p.collector ? `[${p.collector}]` : ""],
    ["자생 환경", p.habitat],
    ["해발", p.elevation],
  ].filter(([, v]) => v);
  const pics = photos(p).slice(0, 12);
  const body = `<article class="wrap static-plant">
<nav class="crumbs"><a href="plants.html">식물</a> › ${esc(name)}</nav>
<h1>${esc(name)}</h1>
<p class="sci"><i>${esc(p.scientificName)}</i>${p.author ? " " + esc(p.author) : ""}</p>
<p>${esc(status)}${price ? " · " + won(price) : ""}${p.buy ? ` · <a href="${esc(p.buy)}">네이버 스마트스토어에서 구매하기</a>` : ""}</p>
<table>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join("")}</table>
${p.notes ? `<p>${esc(p.notes)}</p>` : ""}
${(p.tags || []).length ? `<p>태그: ${p.tags.map(esc).join(", ")}</p>` : ""}
${pics.length ? `<h2>시간의 기록</h2>\n<ul>${pics.map((x) => `<li><img src="${esc(x.src)}" alt="${esc(name)} ${fmtDate(x.date)}" loading="lazy" width="1400" height="1400"> ${fmtDate(x.date)}${x.title ? " " + esc(x.title) : ""}</li>`).join("")}</ul>` : ""}
</article>`;

  const head = `<base href="/">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(`${name} ${p.scientificName}`)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">`;

  let html = tpl
    .replace(/<title>[\s\S]*?<\/title>\s*\n?/, "")
    .replace(/<meta name="description"[^>]*>\s*\n?/, "")
    .replace('<meta name="viewport" content="width=device-width, initial-scale=1">', `<meta name="viewport" content="width=device-width, initial-scale=1">\n${head}`)
    .replace('<body data-page="plant">', `<body data-page="plant" data-id="${esc(p.id)}">`)
    .replace('<main id="app"></main>', `<main id="app">${body}</main>`);
  if (!html.includes('data-id="') || !html.includes("<base href")) throw new Error("template changed: " + p.id);
  fs.writeFileSync(path.join(outDir, `${p.id}.html`), html);
  n++;
}
console.log("plant pages", n);
