/* 사업자 정보 · 연락처 · 바로가기 아이콘 (data/notices.js 의 TA_BIZ). app.js·home.js 공통 */
(() => {
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const BIZ = window.TA_BIZ || {};
  const ICON = {
    tel: '<path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
    blog: '<path d="M4 4h16v12H9l-5 4z"/><path d="M9 8v4M9 8h2.5a1.5 1.5 0 0 1 0 3H9M15 8v4"/>',
    place: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    talk: '<path d="M4 5h16v11H10l-4 3v-3H4z"/><path d="M8 10h.01M12 10h.01M16 10h.01" stroke-width="2.4"/>',
    kakao: '<path d="M12 4c-4.9 0-8.5 3-8.5 6.6 0 2.3 1.5 4.3 3.8 5.5L6.5 20l4.1-2.7c.5.1.9.1 1.4.1 4.9 0 8.5-3 8.5-6.8S16.9 4 12 4z"/>',
    store: '<path d="M4 7h16l-1 13H5z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
  };
  const icon = (k) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
  const L = BIZ.links || {};
  const ext = 'target="_blank" rel="noopener"';
  function socialLinks() {
    return [
      L.instagram && `<a href="${L.instagram}" ${ext} aria-label="인스타그램">${icon("insta")}</a>`,
      L.blog && `<a href="${L.blog}" ${ext} aria-label="네이버 블로그">${icon("blog")}</a>`,
      L.talk && `<a href="${L.talk}" ${ext} aria-label="네이버 톡톡 상담">${icon("talk")}</a>`,
      L.kakao && `<a href="${L.kakao}" ${ext} aria-label="카카오톡 오픈채팅">${icon("kakao")}</a>`,
      L.place && `<a href="${L.place}" ${ext} aria-label="네이버 플레이스(지도)">${icon("place")}</a>`,
      L.smartstore && `<a href="${L.smartstore}" ${ext} aria-label="스마트스토어">${icon("store")}</a>`,
    ].filter(Boolean).join("");
  }
  function bizInfo() {
    if (!BIZ.name) return "";
    const tel = BIZ.tel ? `<a href="tel:${BIZ.tel.replace(/[^0-9]/g, "")}">${esc(BIZ.tel)}</a>` : "";
    const mail = BIZ.email ? `<a href="mailto:${esc(BIZ.email)}">${esc(BIZ.email)}</a>` : "";
    const addr = BIZ.address ? (L.place ? `<a href="${L.place}" ${ext}>${esc(BIZ.address)}</a>` : esc(BIZ.address)) : "";
    const no = (BIZ.bizNo || "").replace(/[^0-9]/g, "");
    return `<div class="biz">
        <p><span>상호 ${esc(BIZ.name)}</span><span>대표 ${esc(BIZ.ceo)}</span><span>사업자등록번호 ${esc(BIZ.bizNo)}${no ? ` <a class="biz-check" href="https://www.ftc.go.kr/bizCommPop.do?wrkr_no=${no}" ${ext}>사업자정보 확인</a>` : ""}</span><span>통신판매업신고 ${esc(BIZ.mailOrderNo)}</span></p>
        <p><span>주소 ${addr}</span><span>전화 ${tel}</span><span>이메일 ${mail}</span><span>호스팅 GitHub Pages</span></p>
        <p class="biz-copy">© ${new Date().getFullYear()} ${esc(BIZ.name)}. 모든 사진은 KAI가 직접 찍었습니다. <a class="biz-privacy" href="privacy.html">개인정보처리방침</a></p>
      </div>`;
  }
  window.taBizInfo = bizInfo; window.taSocialLinks = socialLinks; window.taIcon = icon;
})();
