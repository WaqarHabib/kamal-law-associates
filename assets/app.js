// Kamal Law Associates
(function () {
  var header = document.querySelector("header");
  var floaters = document.querySelector(".floaters");
  var hero = document.querySelector(".hero");

  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("solid", y > 40);
    if (floaters) {
      var threshold = hero ? Math.min(hero.offsetHeight * 0.55, 520) : 320;
      floaters.classList.toggle("show", y > threshold);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Contact form opens WhatsApp with the message prefilled. Nothing is stored.
  window.sendWhatsApp = function (event) {
    event.preventDefault();
    var name = (document.getElementById("wa-name") || {}).value || "";
    var matter = (document.getElementById("wa-matter") || {}).value || "";
    var lines = ["Assalamualaikum, I would like to speak with Kamal Law Associates."];
    if (name.trim()) lines.push("Name: " + name.trim());
    if (matter.trim()) lines.push("Matter: " + matter.trim());
    var url = "https://wa.me/923368022220?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
    return false;
  };
})();
