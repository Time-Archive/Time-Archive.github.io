/* Time Archive — 홈 (index.html) 전용
   - 식물·비바리움·생물 수를 데이터에서 세어 [data-n], [data-cat] 자리에 넣음
   - "새로 들어온 식물": 최근 사진을 올린 식물 6종을 목록 + 사진(마우스를 올린 줄의 사진으로 바뀜)으로 그림
   system.js(모듈)보다 먼저 실행되므로, 목록이 그려진 뒤 system.js가 사진 바꾸기를 연결합니다. */
(() => {
  const P = window.TA_PLANTS || [], V = window.TA_VIVARIUMS || [], A = window.TA_ANIMALS || [];
  const STOCK = (window.TA_STOCK && window.TA_STOCK.items) || {};
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // 숫자 채우기
  const n = { plants: P.length, vivs: V.length, animals: A.length };
  document.querySelectorAll("[data-n]").forEach((el) => { if (n[el.dataset.n]) el.textContent = n[el.dataset.n]; });
  document.querySelectorAll("[data-cat]").forEach((el) => {
    const c = P.filter((p) => p.category === el.dataset.cat).length;
    if (c) el.textContent = c;
  });

  // 학명: 속·종명은 기울임, sp.·품종명은 바로 (app.js와 같은 규칙)
  const sci = (name) => String(name || "").split(/\s+/).map((w, i) =>
    /^(sp\.|spp\.|cf\.|aff\.|var\.|subsp\.|ssp\.|f\.|gen\.|×|x)$/i.test(w) || /^['‘"(]/.test(w) || /['’")]$/.test(w) || (i > 0 && /^[A-Z]/.test(w)) || /aceae$/.test(w)
      ? esc(w) : `<i>${esc(w)}</i>`).join(" ");
  const photos = (p) => [...(p.photos || [])].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const cover = (p) => photos(p).find((x) => !x.noCover) || photos(p)[0];
  const updated = (p) => (photos(p)[0] && photos(p)[0].date) || p.addedAt || "";
  const stockOf = (p) => { const m = p.buy && String(p.buy).match(/products\/(\d+)/); return m ? STOCK[m[1]] : null; };
  const value = (p) => {
    const s = stockOf(p);
    if (p.buy && s && (s.s <= 0 || (s.st && s.st !== "SALE"))) return "품절";
    const price = (s && s.p) || p.price;
    if (p.buy && price) return Number(price).toLocaleString("ko-KR") + "원";
    return p.buy ? "판매 중" : "판매 예정";
  };

  const dates = (p) => [...new Set((p.photos || []).map((x) => x.date).filter(Boolean))].sort();
  const fmt = (d) => String(d || "").slice(0, 10).replace(/-/g, ".");
  const used = new Set([...document.querySelectorAll("main img")].map((i) => (i.getAttribute("src") || "").split("?")[0]));
  // 홈의 고정 칸(분류·기록·구매 안내)에 쓴 식물은 넘겨 보기에서 뺌 (같은 사진 두 번 방지)
  const FIXED = new Set(["dz", "bn", "eup", "avn", "n", "atis", "mnb"]);
  const usedBy = (p) => FIXED.has(p.id) || (p.photos || []).some((x) => used.has(x.src));

  // 신규 입고: 기존 기록 없이 한 날짜의 사진만 있는 식물 중 최신 6종 → 목록 + 넘겨 보는 사진
  const rows = document.getElementById("new-rows"), pics = document.getElementById("new-pics");
  if (rows && pics) {
    const list = P.filter((p) => cover(p) && dates(p).length === 1 && !usedBy(p))
      .sort((a, b) => String(updated(b)).localeCompare(String(updated(a))))
      .slice(0, 6);
    if (list.length) {
      rows.innerHTML = list.map((p, i) => `
        <li data-slide="${i}">
          <a class="rows__name" href="plant.html?id=${encodeURIComponent(p.id)}"><span class="sci">${sci(p.scientificName)}</span><small>${esc(p.koreanName || "")}</small></a>
          <span class="rows__value">${esc(value(p))}</span>
        </li>`).join("");
      pics.innerHTML = list.map((p, i) =>
        `<li class="gal__slide"><a href="plant.html?id=${encodeURIComponent(p.id)}" tabindex="-1"><img src="${esc(cover(p).src)}" width="1400" height="1400" alt="${esc((p.koreanName || p.scientificName) + " 입고 사진")}" decoding="async"></a></li>`).join("");
      list.forEach((p) => used.add(cover(p).src));
    }
  }

  // 식물 기록 (스크롤로 넘기는 사진): 예전 기록이 있고(사진 날짜 2개 이상) 최근에 사진을 더한 식물, 최신순 5종
  //  - 사진: 그 식물의 최신 사진 / 사진 안: 번호(moment가 표시)와 최근 날짜 / 위 제목: 지금 보이는 식물의 학명·국명
  const recList = document.getElementById("record-list"), recName = document.getElementById("record-h");
  if (recList && recName) {
    const list = P.filter((p) => dates(p).length >= 2 && !usedBy(p))
      .sort((a, b) => String(dates(b).at(-1)).localeCompare(String(dates(a).at(-1))))
      .slice(0, 5);
    const nameHTML = (p) => `<a href="plant.html?id=${encodeURIComponent(p.id)}"><span class="sci">${sci(p.scientificName)}</span><small>${esc(p.koreanName || "")}</small></a>`;
    recList.innerHTML = list.map((p) => {
      const c = cover(p);
      return `<li class="mo-ph__ch" data-id="${esc(p.id)}">
        <figure class="mo-ph__pic"><img src="${esc(c.src)}" alt="${esc((p.koreanName || p.scientificName) + " " + fmt(c.date) + " 사진")}" width="1400" height="1400" decoding="async"></figure>
        <h3 class="rec__date">${esc(fmt(dates(p).at(-1)))}</h3>
        <p class="rec__plant">${nameHTML(p)}</p>
      </li>`;
    }).join("");
    list.forEach((p) => used.add(cover(p).src));
    if (list[0]) recName.innerHTML = nameHTML(list[0]);
    // 넘어가는 사진에 맞춰 위 제목(학명·국명)을 바꿈
    const chs = [...recList.children];
    const sync = () => { const i = chs.findIndex((c) => c.classList.contains("is-on")); if (i >= 0) recName.innerHTML = nameHTML(list[i]); };
    new MutationObserver(sync).observe(recList, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  // 넘겨 보기: 버튼(이전·다음), 손가락으로 밀기는 브라우저 가로 스크롤 그대로
  const step = (el) => { const c = el.firstElementChild; return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0) : el.clientWidth; };
  document.querySelectorAll("[data-swipe-for]").forEach((ctrl) => {
    const el = document.getElementById(ctrl.dataset.swipeFor);
    if (!el) return;
    const btns = ctrl.querySelectorAll("[data-dir]");
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth - 2;
      btns[0].disabled = el.scrollLeft <= 2;
      btns[btns.length - 1].disabled = el.scrollLeft >= max;
    };
    btns.forEach((b) => b.addEventListener("click", () => el.scrollBy({ left: Number(b.dataset.dir) * step(el), behavior: "smooth" })));
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  });

  // 신규 입고: 목록 줄 ↔ 사진 연결 (줄에 마우스·포커스 → 그 사진으로, 사진을 넘기면 줄 표시)
  if (rows && pics) {
    const items = [...rows.querySelectorAll("[data-slide]")], count = document.getElementById("new-count");
    const go = (i) => pics.scrollTo({ left: i * pics.clientWidth, behavior: "smooth" });
    items.forEach((li, i) => {
      li.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") go(i); });
      li.addEventListener("focusin", () => go(i));
    });
    const mark = () => {
      const i = Math.round(pics.scrollLeft / Math.max(1, pics.clientWidth));
      items.forEach((li, k) => li.classList.toggle("is-on", k === i));
      if (count) count.textContent = `${i + 1} / ${items.length}`;
    };
    pics.addEventListener("scroll", mark, { passive: true });
    mark();
  }
})();
