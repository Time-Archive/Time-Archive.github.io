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
          <a class="rows__name" href="plant/${encodeURIComponent(p.id)}.html"><span class="sci">${sci(p.scientificName)}</span><small>${esc(p.koreanName || "")}</small></a>
          <span class="rows__value">${esc(value(p))}</span>
        </li>`).join("");
      pics.innerHTML = list.map((p, i) =>
        `<li class="gal__slide"><a href="plant/${encodeURIComponent(p.id)}.html" tabindex="-1"><img src="${esc(cover(p).src)}" width="1400" height="1400" alt="${esc((p.koreanName || p.scientificName) + " 입고 사진")}" decoding="async"></a></li>`).join("");
      list.forEach((p) => used.add(cover(p).src));
    }
  }

  // 식물 기록: 사진 날짜가 2개 이상인 식물 중 최근에 사진을 더한 순서로 4종 (KAI 12/4: 1종 → 4종)
  //  - 식물마다 날짜별 한 장(그날 첫 사진), 오래된 날짜부터. 6개 날짜가 넘으면 첫 날짜 + 최근 5개
  //  - 1번 식물의 기록을 다 보여 준 뒤 2번 … 4번, 끝나면 다시 1번. 제목(학명·국명)도 함께 바뀜
  //  - 3.5초마다 다음 사진으로 (마우스를 올리거나 멈춤 버튼을 누르면 멈춤, '동작 줄이기' 설정이면 멈춘 채 시작)
  const stage = document.getElementById("rec-stage"), recName = document.getElementById("record-h");
  if (stage && recName) {
    const plants = P.filter((p) => dates(p).length >= 2 && !usedBy(p))
      .sort((a, b) => String(dates(b).at(-1)).localeCompare(String(dates(a).at(-1))))
      .slice(0, 4);
    if (plants.length) {
      const pad = (v) => String(v).padStart(2, "0");
      const heads = [], html = [];
      let n = 0;
      plants.forEach((plant, pi) => {
        let ds = dates(plant);
        if (ds.length > 6) ds = [ds[0], ...ds.slice(-5)];
        const shots = ds.map((d) => (plant.photos || []).find((x) => x.date === d && !x.noCover) || plant.photos.find((x) => x.date === d));
        const href = `plant/${encodeURIComponent(plant.id)}.html`;
        heads.push(`<a href="${href}"><span class="sci">${sci(plant.scientificName)}</span><small>${esc(plant.koreanName || "")}${plants.length > 1 ? ` <span class="rec__no">${pi + 1} / ${plants.length}</span>` : ""}</small></a>`);
        shots.forEach((ph, i) => {
          html.push(`
        <a class="rec__slide${n ? "" : " is-on"}" data-p="${pi}" href="${href}" tabindex="${n ? -1 : 0}" aria-hidden="${n ? "true" : "false"}">
          <img class="rec__bg" src="${esc(ph.src)}" alt="" aria-hidden="true" decoding="async"${n ? ' loading="lazy"' : ""}>
          <img class="rec__ph" src="${esc(ph.src)}" width="1400" height="1400" alt="${esc((plant.koreanName || plant.scientificName) + " " + fmt(ph.date) + " 사진")}" decoding="async"${n ? ' loading="lazy"' : ""}>
          <span class="rec__meta"><span class="rec__count">${pad(i + 1)} / ${pad(shots.length)}</span><span class="rec__date">${esc(fmt(ph.date))}</span></span>
        </a>`);
          used.add(ph.src); n++;
        });
      });
      recName.innerHTML = heads[0];
      stage.insertAdjacentHTML("afterbegin", html.join(""));
      const slides = [...stage.querySelectorAll(".rec__slide")], btn = stage.querySelector(".rec__pause");
      let i = 0, curP = 0, timer = null, paused = matchMedia("(prefers-reduced-motion: reduce)").matches, hover = false;
      const show = (k) => {
        slides[i].classList.remove("is-on"); slides[i].setAttribute("aria-hidden", "true"); slides[i].tabIndex = -1;
        i = (k + slides.length) % slides.length;
        slides[i].classList.add("is-on"); slides[i].setAttribute("aria-hidden", "false"); slides[i].tabIndex = 0;
        const p = Number(slides[i].dataset.p);
        if (p !== curP) { curP = p; recName.innerHTML = heads[p]; }
      };
      const run = () => { clearInterval(timer); timer = null; if (!paused && !hover && slides.length > 1 && !document.hidden) timer = setInterval(() => show(i + 1), 3500); };
      const setBtn = () => { btn.setAttribute("aria-pressed", String(paused)); btn.setAttribute("aria-label", paused ? "자동 넘김 다시 시작" : "자동 넘김 멈추기"); btn.classList.toggle("is-paused", paused); };
      btn.addEventListener("click", () => { paused = !paused; setBtn(); run(); });
      stage.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hover = true; run(); } });
      stage.addEventListener("pointerleave", () => { hover = false; run(); });
      stage.addEventListener("focusin", () => { hover = true; run(); });
      stage.addEventListener("focusout", () => { hover = false; run(); });
      document.addEventListener("visibilitychange", run);
      if (slides.length < 2) btn.hidden = true;
      setBtn(); run();
    }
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
    const narrow = matchMedia("(max-width: 639px)");
    const mark = () => {
      const i = Math.round(pics.scrollLeft / Math.max(1, pics.clientWidth));
      const pg = narrow.matches ? 3 : items.length; // 모바일: 목록은 3줄씩, 지금 사진이 든 3줄을 보여 줌
      items.forEach((li, k) => { li.classList.toggle("is-on", k === i); li.hidden = Math.floor(k / pg) !== Math.floor(i / pg); });
      if (count) count.textContent = `${i + 1} / ${items.length}`;
    };
    pics.addEventListener("scroll", mark, { passive: true });
    narrow.addEventListener("change", mark);
    mark();

    // 자동 넘김: 3.5초마다 다음 사진 (마지막 다음은 처음). 마우스·손가락·포커스가 닿으면 멈추고, 멈춤 버튼으로 끄고 켬
    const pbtn = document.getElementById("new-pause");
    let auto = !matchMedia("(prefers-reduced-motion: reduce)").matches, hold = false, seen = false, t = null;
    const cur = () => Math.round(pics.scrollLeft / Math.max(1, pics.clientWidth));
    const tick = () => { if (items.length > 1) go((cur() + 1) % items.length); };
    const loop = () => { clearInterval(t); t = null; if (auto && !hold && seen && !document.hidden) t = setInterval(tick, 3500); };
    const setP = () => { if (!pbtn) return; pbtn.setAttribute("aria-pressed", String(!auto)); pbtn.setAttribute("aria-label", auto ? "자동 넘김 멈추기" : "자동 넘김 다시 시작"); pbtn.classList.toggle("is-paused", !auto); };
    if (pbtn) pbtn.addEventListener("click", () => { auto = !auto; setP(); loop(); });
    const gal = pics.closest(".new__wrap") || pics.parentElement;
    gal.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hold = true; loop(); } });
    gal.addEventListener("pointerleave", () => { hold = false; loop(); });
    pics.addEventListener("touchstart", () => { hold = true; loop(); clearTimeout(pics._r); }, { passive: true });
    pics.addEventListener("touchend", () => { clearTimeout(pics._r); pics._r = setTimeout(() => { hold = false; loop(); }, 4000); }, { passive: true });
    gal.addEventListener("focusin", () => { hold = true; loop(); });
    gal.addEventListener("focusout", () => { hold = false; loop(); });
    document.addEventListener("visibilitychange", loop);
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => { seen = es[0].isIntersecting; loop(); }, { threshold: 0.4 }).observe(pics);
    else { seen = true; }
    setP(); loop();
  }

  // 스크롤 등장: 섹션의 제목·내용이 화면에 들어올 때 한 번, 살짝 떠오르며 나타남 (첫 화면은 kit의 등장 효과)
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const els = [...document.querySelectorAll("main > section:not(.hero) > .wrap > *, main > section:not(.hero) > .wrap.grid > * , footer.closing > .wrap > *")]
      .filter((el, k, a) => a.indexOf(el) === k);
    document.documentElement.classList.add("rv");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("rv-in"); io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el, k) => {
      const sib = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--rv-d", `${Math.min(sib, 3) * 90}ms`);
      io.observe(el);
    });
    setTimeout(() => els.forEach((el) => el.classList.add("rv-in")), 6000); // 안전장치: 혹시 관찰이 멈춰도 6초 뒤엔 모두 보임
  }
})();

// 푸터: 바로가기 아이콘 + 사업자 정보 (assets/js/biz.js)
(() => {
  const s = document.getElementById("biz-slot"), f = document.getElementById("foot-links");
  if (s && window.taBizInfo) s.outerHTML = window.taBizInfo();
  if (f && window.taSocialLinks) f.innerHTML = window.taSocialLinks();
})();
