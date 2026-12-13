(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Gentle falling snow dots ---- */
  var snow = document.getElementById("snow");
  if (snow && !reduce) {
    var count = window.innerWidth < 600 ? 26 : 46;
    for (var i = 0; i < count; i++) {
      var f = document.createElement("span"), size = 2 + Math.random() * 5;
      f.className = "flake";
      f.style.width = f.style.height = size + "px";
      f.style.left = Math.random() * 100 + "%";
      f.style.opacity = 0.25 + Math.random() * 0.5;
      f.style.animationDuration = 10 + Math.random() * 14 + "s";
      f.style.animationDelay = -Math.random() * 24 + "s";
      f.style.setProperty("--dx", Math.random() * 60 - 30 + "px");
      snow.appendChild(f);
    }
  }

  /* ---- Tiny sparkles above the snowbank ---- */
  document.querySelectorAll(".scene").forEach(function (scene) {
    for (var i = 0; i < 16; i++) {
      var s = document.createElement("span");
      s.className = "spark";
      s.textContent = Math.random() > 0.5 ? "\u2726" : "\u2022";
      s.style.left = Math.random() * 96 + 2 + "%";
      s.style.bottom = 30 + Math.random() * 45 + "px";
      s.style.fontSize = 6 + Math.random() * 9 + "px";
      s.style.animationDelay = -Math.random() * 4 + "s";
      scene.appendChild(s);
    }
  });

  /* ---- Fade-in on scroll ---- */
  var targets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -4% 0px" });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add("in"); });
  }

  /* ---- Photo frames: placeholder if an image file is missing ---- */
  document.querySelectorAll(".mat img").forEach(function (img) {
    function missing() { img.parentElement.classList.add("missing"); }
    if (img.complete && img.naturalWidth === 0) missing();
    img.addEventListener("error", missing);
  });

  /* ---- Copy GCash number ---- */
  var btn = document.getElementById("copyBtn"), num = document.getElementById("gnum");
  if (btn && num) {
    btn.addEventListener("click", function () {
      var text = num.textContent.trim();
      function done() { btn.textContent = "Copied \u2713"; setTimeout(function () { btn.textContent = "Copy Number"; }, 2000); }
      function fallback() {
        var r = document.createRange(); r.selectNodeContents(num);
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
        try { document.execCommand("copy"); done(); } catch (e) {}
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
  }
})();
