/* 다크/일반 테마 전환 (2026-12-04). 기본은 다크, 선택은 localStorage("ta-theme")에 저장 */
(function () {
  var KEY = "ta-theme";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var root = document.documentElement;
  root.setAttribute("data-theme", get() || "dark");
  var ICON = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>' +
             '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function label(b) { var d = root.getAttribute("data-theme") === "dark"; b.setAttribute("aria-label", d ? "밝은 화면으로 보기" : "어두운 화면으로 보기"); b.title = b.getAttribute("aria-label"); }
  window.taThemeButton = function () {
    var b = document.createElement("button"); b.type = "button"; b.className = "theme-btn"; b.innerHTML = ICON; label(b);
    b.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next); set(next);
      document.querySelectorAll(".theme-btn").forEach(label);
    });
    return b;
  };
  function mount() { document.querySelectorAll("[data-theme-slot]").forEach(function (s) { if (!s.querySelector(".theme-btn")) s.appendChild(window.taThemeButton()); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  window.taThemeMount = mount;
})();
