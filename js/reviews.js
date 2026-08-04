(function () {
  "use strict";

  // Реальный отзыв с Яндекс Карт (организация «Волна», г. Мичуринск).
  // Источник: https://yandex.ru/maps/org/volna/97300377742/reviews/
  // Числовая оценка (звёзды) на странице Яндекс Карт не указана в разметке,
  // поэтому она не отображается, чтобы не показывать недостоверные данные.
  var reviews = [
    {
      name: "Марина Сергеевна Х.",
      badge: "Знаток города 7 уровня",
      date: "2 октября 2025",
      text: "Забрали, привезли быстро и как новый наш ковер. Важно, что устранили пятно от детской шалости. Ребята, спасибо огромное! Рекомендую!",
      url: "https://yandex.ru/maps/org/volna/97300377742/reviews/",
      rating: null
    }
  ];

  var wrapper = document.getElementById("reviewsWrapper");
  if (!wrapper) return;

  wrapper.innerHTML = reviews.map(function (r) {
    var initial = r.name.trim().charAt(0).toUpperCase();
    var ratingMarkup = r.rating ? '<span class="review-rating" aria-label="' + r.rating + ' из 5">' + "★".repeat(r.rating) + "</span>" : "";
    return (
      '<a class="review-card-link" href="' + r.url + '" target="_blank" rel="noopener" aria-label="Читать отзыв ' + r.name + ' на Яндекс Картах">' +
        '<div class="card review-card">' +
          '<p class="review-text">«' + r.text + '»</p>' +
          '<div class="review-footer">' +
            '<span class="review-avatar" aria-hidden="true">' + initial + "</span>" +
            "<span>" +
              '<span class="review-name">' + r.name + "</span><br>" +
              '<span class="review-date">' + r.badge + " · " + r.date + "</span>" +
            "</span>" +
          "</div>" +
          (ratingMarkup ? '<div class="review-rating-row">' + ratingMarkup + "</div>" : "") +
          '<span class="review-source-badge">Читать на Яндекс Картах →</span>' +
        "</div>" +
      "</a>"
    );
  }).join("");
})();
