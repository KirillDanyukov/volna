(function () {
  "use strict";

  var slider = document.getElementById("baSlider");
  if (!slider) return;

  var beforeWrap = slider.querySelector(".ba-before-wrap");
  var beforeImg = beforeWrap ? beforeWrap.querySelector("img") : null;
  var handle = slider.querySelector(".ba-handle");
  var dragging = false;

  function setPosition(percent) {
    percent = Math.max(0, Math.min(100, percent));
    beforeWrap.style.width = percent + "%";
    handle.style.left = percent + "%";
    slider.setAttribute("aria-valuenow", String(Math.round(percent)));
    if (beforeImg) {
      beforeImg.style.width = slider.clientWidth + "px";
    }
  }

  function percentFromClientX(clientX) {
    var rect = slider.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  function onMove(clientX) {
    setPosition(percentFromClientX(clientX));
  }

  slider.addEventListener("mousedown", function (e) {
    dragging = true;
    onMove(e.clientX);
    e.preventDefault();
  });
  window.addEventListener("mousemove", function (e) {
    if (dragging) onMove(e.clientX);
  });
  window.addEventListener("mouseup", function () { dragging = false; });

  slider.addEventListener("touchstart", function (e) {
    dragging = true;
    onMove(e.touches[0].clientX);
  }, { passive: true });
  slider.addEventListener("touchmove", function (e) {
    if (dragging) onMove(e.touches[0].clientX);
  }, { passive: true });
  slider.addEventListener("touchend", function () { dragging = false; });

  slider.addEventListener("click", function (e) {
    onMove(e.clientX);
  });

  slider.addEventListener("keydown", function (e) {
    var current = parseFloat(slider.getAttribute("aria-valuenow")) || 50;
    if (e.key === "ArrowLeft") { setPosition(current - 5); e.preventDefault(); }
    if (e.key === "ArrowRight") { setPosition(current + 5); e.preventDefault(); }
  });

  window.addEventListener("resize", function () {
    var current = parseFloat(slider.getAttribute("aria-valuenow")) || 50;
    setPosition(current);
  });

  setPosition(50);
})();
