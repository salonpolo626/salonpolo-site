/* Salon Polo: count taps on Book, Call and Directions so Google Ads can see them. */
(function () {
  var staff = {
    "8HZcPC7pnCw_wKK3vLH13w": "Alexis",
    "X1TsNiO8WNYVHWTYorO8gQ": "Amber",
    "4P5LVSoCJaKDknl80Vjzyg": "Colette",
    "kJTIY_2ESmKxqZ6ShLrVsw": "Henry"
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || typeof window.gtag !== "function") return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("phorest.com") !== -1) {
      var m = href.match(/staffId=([^&]+)/);
      window.gtag("event", "book_click", {
        stylist: m ? (staff[m[1]] || "other") : "any",
        page_location: location.href
      });
    } else if (href.indexOf("tel:") === 0) {
      window.gtag("event", "call_click", { page_location: location.href });
    } else if (href.indexOf("google.com/maps") !== -1 || href.indexOf("maps.app.goo.gl") !== -1) {
      window.gtag("event", "directions_click", { page_location: location.href });
    }
  });
})();

/* One-day notices: the pop-up shows only on the dates listed below (Annapolis time), then switches itself off. */
(function () {
  var DATES = {
    "2026-12-21": ["Monday, December 21", "10 AM \u2013 7 PM"],
    "2026-12-28": ["Monday, December 28", "10 AM \u2013 7 PM"]
  };
  var today;
  try {
    today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  } catch (e) { return; }
  if (!DATES[today]) return;
  var SHOW_ON = today;
  try { if (sessionStorage.getItem("sp-notice-" + SHOW_ON)) return; } catch (e) {}

  function show() {
    var css = document.createElement("style");
    css.textContent =
      ".sp-notice{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(17,17,17,.62);backdrop-filter:blur(4px);animation:spfade .25s ease}" +
      ".sp-notice__card{position:relative;width:100%;max-width:520px;background:var(--wall,#FBFAF8);color:var(--ink,#111);text-align:center;padding:56px 32px 40px;border:1px solid var(--ink,#111)}" +
      ".sp-notice__eyebrow{font-family:var(--body,sans-serif);font-size:.72rem;letter-spacing:.26em;text-transform:uppercase;color:var(--oak,#8C6A4B);margin:0 0 18px}" +
      ".sp-notice__title{font-family:var(--display,serif);font-weight:400;font-size:clamp(2.6rem,9vw,3.6rem);line-height:1.02;margin:0}" +
      ".sp-notice__date{font-family:var(--display,serif);font-style:italic;font-size:clamp(1.3rem,4.5vw,1.7rem);margin:14px 0 8px;color:var(--ink,#111)}" +
      ".sp-notice__hours{font-family:var(--body,sans-serif);font-size:.85rem;letter-spacing:.2em;text-transform:uppercase;font-weight:500;margin:0 0 30px}" +
      ".sp-notice__rule{width:48px;height:1px;background:var(--ink,#111);margin:0 auto 30px;border:0}" +
      ".sp-notice__actions{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}" +
      ".sp-notice__close{position:absolute;top:10px;right:12px;width:44px;height:44px;border:0;background:none;font-size:30px;line-height:1;cursor:pointer;color:var(--ink,#111)}" +
      ".sp-notice__card:focus{outline:none}" +
      "@keyframes spfade{from{opacity:0}to{opacity:1}}";
    document.head.appendChild(css);

    var wrap = document.createElement("div");
    wrap.className = "sp-notice";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "sp-notice-title");
    wrap.innerHTML =
      '<div class="sp-notice__card" tabindex="-1">' +
        '<button class="sp-notice__close" type="button" aria-label="Close">&times;</button>' +
        '<p class="sp-notice__eyebrow">Special holiday hours</p>' +
        '<h2 class="sp-notice__title" id="sp-notice-title">We\u2019re open today</h2>' +
        '<p class="sp-notice__date">' + DATES[today][0] + '</p>' +
        '<p class="sp-notice__hours">' + DATES[today][1] + '</p>' +
        '<hr class="sp-notice__rule">' +
        '<div class="sp-notice__actions">' +
          '<a class="btn" href="https://phorest.com/book/salons/salonpolobarbershop" target="_blank" rel="noopener">Book now</a>' +
          '<a class="btn ghost" href="tel:+14439499786">Call (443) 949-9786</a>' +
        '</div>' +
      '</div>';

    function close() {
      try { sessionStorage.setItem("sp-notice-" + SHOW_ON, "1"); } catch (e) {}
      wrap.remove();
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
    wrap.querySelector(".sp-notice__close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(wrap);
    wrap.querySelector(".sp-notice__card").focus();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show);
  else show();
})();
