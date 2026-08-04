(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function revealAllInstant() {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("in");
    });
  }

  if (reduceMotion) {
    revealAllInstant();
    return;
  }

  var hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger);

    var groups = {};
    document.querySelectorAll(".reveal").forEach(function (el) {
      var section = el.closest("section") || document.body;
      var key = section.id || "section-" + Math.random();
      if (!groups[key]) groups[key] = { section: section, items: [] };
      groups[key].items.push(el);
    });

    Object.keys(groups).forEach(function (key) {
      var group = groups[key];
      gsap.timeline({
        scrollTrigger: {
          trigger: group.section,
          start: "top 82%",
          once: true
        }
      }).to(group.items, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.12,
        onStart: function () {
          group.items.forEach(function (el) { el.classList.add("in-gsap"); });
        }
      });
    });

    // Mark reveal elements so plain CSS keyframe doesn't double-fire.
    var style = document.createElement("style");
    style.textContent = ".reveal.in-gsap { animation: none; }";
    document.head.appendChild(style);
  } else {
    // Fallback: IntersectionObserver toggles the CSS keyframe reveal.
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
      );
      document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      revealAllInstant();
    }
  }
})();
