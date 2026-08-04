(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  var yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header shadow on scroll ---------- */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("mobile-open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("mobile-open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- Smooth scroll with header offset ---------- */
  var headerHeight = function () { return header ? header.offsetHeight : 0; };
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight() - 12;
      window.scrollTo({ top: top, behavior: "smooth" });
      history.pushState(null, "", id);
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var question = item.querySelector(".faq-question");
    var answer = item.querySelector(".faq-answer");
    if (!question || !answer) return;
    question.addEventListener("click", function () {
      var isActive = item.classList.contains("active");
      document.querySelectorAll(".faq-item.active").forEach(function (other) {
        if (other !== item) {
          other.classList.remove("active");
          other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          other.querySelector(".faq-answer").style.maxHeight = "";
        }
      });
      item.classList.toggle("active", !isActive);
      question.setAttribute("aria-expanded", String(!isActive));
      answer.style.maxHeight = !isActive ? answer.scrollHeight + "px" : "";
    });
  });

  /* ---------- Feedback form validation ---------- */
  var form = document.getElementById("feedbackForm");
  if (form) {
    var status = document.getElementById("formStatus");
    var phoneInput = document.getElementById("fPhone");

    if (phoneInput) {
      phoneInput.addEventListener("input", function () {
        var digits = phoneInput.value.replace(/\D/g, "").slice(0, 11);
        phoneInput.value = digits ? formatPhone(digits) : "";
      });
    }

    function formatPhone(digits) {
      if (digits[0] === "8") digits = "7" + digits.slice(1);
      if (digits[0] !== "7") digits = "7" + digits;
      var d = digits.slice(1);
      var out = "+7";
      if (d.length > 0) out += " (" + d.slice(0, 3);
      if (d.length >= 3) out += ")";
      if (d.length > 3) out += " " + d.slice(3, 6);
      if (d.length > 6) out += "-" + d.slice(6, 8);
      if (d.length > 8) out += "-" + d.slice(8, 10);
      return out;
    }

    function setError(input, message) {
      var el = form.querySelector('[data-error-for="' + input.id + '"]');
      if (el) el.textContent = message || "";
      input.style.borderColor = message ? "#d84343" : "";
    }

    function validate() {
      var ok = true;
      var name = form.elements["name"];
      var phone = form.elements["phone"];

      if (!name.value.trim() || name.value.trim().length < 2) {
        setError(name, "Введите имя (минимум 2 символа)");
        ok = false;
      } else {
        setError(name, "");
      }

      var phoneDigits = phone.value.replace(/\D/g, "");
      if (phoneDigits.length < 11) {
        setError(phone, "Введите корректный номер телефона");
        ok = false;
      } else {
        setError(phone, "");
      }

      return ok;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        if (status) {
          status.textContent = "Пожалуйста, проверьте поля формы.";
          status.className = "form-status err";
        }
        return;
      }

      // TODO: подключить реальную отправку заявки (email-сервис, Telegram-бот
      // или CRM) — сейчас форма только валидирует данные на клиенте.
      if (status) {
        status.textContent = "Заявка отправлена! Мы свяжемся с вами в ближайшее время.";
        status.className = "form-status ok";
      }
      form.reset();
    });
  }
})();
