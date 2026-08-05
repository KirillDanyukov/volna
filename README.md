# Стирка ковров Волна — сайт-визитка

Статический одностраничный сайт: HTML5 + CSS3 + vanilla JS, без сборщика. GSAP/ScrollTrigger подключены локально из `/vendor`, внешних CDN на проде нет. Шрифт Inter самохостится из `/vendor/fonts`.

## Структура

```
index.html            — вся разметка страницы
css/styles.css         — дизайн-система и вёрстка (редактировать этот файл)
css/styles.min.css     — минифицированная версия, подключена в index.html
tools/minify-css.ps1   — пересобирает styles.min.css из styles.css
js/*.js                — исходники (редактировать эти файлы)
js/*.min.js             — минифицированные версии, подключены в index.html (см. «Производительность»)
js/main.js             — меню, плавный скролл, FAQ-аккордеон, валидация формы
js/animations.js       — GSAP ScrollTrigger (fade up), с fallback на IntersectionObserver
js/before-after.js     — слайдер «До/После» в hero
js/gallery.js          — лайтбокс галереи (открытие/закрытие, prev/next, клавиатура)
js/reviews.js          — реальный отзыв с Яндекс.Карт
vendor/gsap/           — локальные файлы GSAP + ScrollTrigger
vendor/fonts/           — локальный шрифт Inter (cyrillic + latin, woff2)
images/                 — фото (только WebP), images/gallery/ (WebP), видео процесса (MP4 + WebM + постер WebP), favicon (PNG/ICO), OG-изображение (JPG)
sitemap.xml, robots.txt, site.webmanifest
```

## Локальный запуск

Откройте `index.html` напрямую в браузере, либо поднимите простой сервер из корня проекта (например `python -m http.server 8000`) и откройте `http://localhost:8000`.

После правок в `css/styles.css` пересоберите минифицированную версию:

```
powershell -ExecutionPolicy Bypass -File tools/minify-css.ps1
```

После правок в любом из `js/*.js` пересоберите соответствующий `.min.js` через `terser` (Node/npm нужен только для этого шага, в самом проекте зависимостей нет):

```
npx terser js/main.js -o js/main.min.js -c -m --comments false
```
(аналогично для `animations.js`, `before-after.js`, `gallery.js`, `reviews.js`).

## Медиа

- **Фото** (`before-after/before`, `before-after/after`, `logo`, `logo-icon`, `about-process-poster`, `gallery/01…09`) — только WebP, без `<picture>`/JPG-fallback (актуальные браузеры поддерживают WebP повсеместно). Блок «До/После» (`#baSlider`) живёт в hero, на месте прежнего статичного фото. `images/logo.webp` — полный лого-блок (значок + текст, используется в Schema.org JSON-LD); `images/logo-icon.webp` — обрезка только значка-волны (без текста), используется в шапке и футере, где нужен компактный узнаваемый значок.
- **Видео** блока «О компании» (`images/about-process.mp4` + `.webm`) — автозапуск без плеера, зациклено, без звука (`autoplay muted loop playsinline`, атрибута `controls` нет намеренно). WebM (VP9) идёт первым `<source>` — компактный и нативно поддерживается Firefox независимо от ОС; MP4 (H.264) — запасной источник для Safari/iOS, где полноценная поддержка WebM появилась лишь в 2025 (Safari 26). Оба перекодированы из авторского исходника (720×720, HEVC) через ffmpeg; при необходимости пересобрать: `ffmpeg -i исходник.mp4 -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart about-process.mp4` и `ffmpeg -i исходник.mp4 -an -c:v libvpx-vp9 -crf 34 -b:v 0 -pix_fmt yuv420p about-process.webm`.
- Favicon/apple-touch-icon/OG-изображение намеренно оставлены в PNG/ICO/JPG (не WebP) — это функциональные форматы: favicon должен быть ICO/PNG для вкладки браузера, OG-картинку соцсети и мессенджеры надёжнее распознают в JPEG.

## Что нужно заменить перед публикацией

1. **Домен.** Во всех местах используется placeholder `https://volna-kovry.ru/` — замените на реальный домен в `index.html` (canonical, Open Graph, Schema.org JSON-LD) и в `sitemap.xml`, `robots.txt`.
2. **Отзывы.** `js/reviews.js` сейчас показывает единственный реальный отзыв, найденный на Яндекс.Картах организации «Волна» (г. Мичуринск) на момент разработки. Когда появятся новые отзывы — добавьте их в массив `reviews` по тому же образцу (имя, дата, текст, ссылка на страницу отзывов). Числовая оценка (звёзды) не выводится, так как Яндекс.Карты не отдают её в разметке страницы — не подставляйте её произвольно.
3. **Форма обратной связи.** `js/main.js` (обработчик `feedbackForm`) сейчас только валидирует поля на клиенте и показывает сообщение об успехе — реальная отправка не подключена. Нужно добавить обработчик (email-сервис, Telegram-бот или CRM) в месте с комментарием `TODO`.
4. **Кнопка «Написать».** Ведёт на `https://vk.ru/volna68`. Если нужен WhatsApp/Telegram — замените ссылку в кнопках hero и CTA.
5. **Карта.** Встроена как Яндекс.Карты iframe с меткой по координатам `52.912562, 40.441821` (организация «Волна», г. Мичуринск, мкр. Индустриальный Парк, 2). Если компания переедет — обновите координаты в `src` iframe и во всех ссылках на `yandex.ru/maps/org/volna/97300377742/...`, а также `geo` в Schema.org JSON-LD.
6. **Логотип.** `images/logo.webp` — полноразмерный оригинал (lossless WebP, 1254×1254, исходник для пересборки), `images/logo-icon.webp` — обрезка значка-волны без текста (для шапки/футера, где важна компактность и читаемость на маленьком размере). Favicon (`favicon.ico`, `favicon-16/32/192/512.png`, `apple-touch-icon.png`) и OG-изображение (`og-image.jpg`) сгенерированы из полного логотипа отдельно (композит на белом/голубом фоне) — при повторной смене логотипа пересобрать их заново (например через `sharp`), исходный `.png`-макет логотипа в репозитории не хранится.
7. **Галерея.** `images/gallery/01.webp … 09.webp` — рабочие фото, вставленные в раздел «Галерея» (`#gallery`) в `index.html` в этом порядке. Чтобы заменить/добавить фото — положите новый WebP в `images/gallery/`, добавьте `<button class="gallery-item reveal">` с `<img>` внутри по образцу соседних, лайтбокс (`js/gallery.js`) подхватит его автоматически (работает по списку `.gallery-item` на странице, отдельного конфига нет).

## SEO

- `<title>`, `<meta description>`, Open Graph, Twitter Card — в `<head>` `index.html`.
- `Schema.org LocalBusiness` — JSON-LD в `<head>` (телефон, адрес, geo-координаты, часы работы, соцсети, ссылка на Яндекс.Карты).
- `sitemap.xml`, `robots.txt`, favicon-набор и `site.webmanifest` — в корне/`images/`.

## Производительность

- Фото — только WebP (без fallback); видео — WebM (VP9) + MP4 (H.264) fallback. Изображения ниже первого экрана (включая всю галерею) — `loading="lazy"`, изображения первого экрана (слайдер «До/После» в hero) — `fetchpriority="high"`.
- `css/styles.min.css` — минифицированная версия вёрстки (см. `tools/minify-css.ps1`).
- `js/*.min.js` — минифицированные версии всех скриптов (через `terser`, см. «Локальный запуск»), подключены в `index.html`; исходники в `js/*.js` остаются читаемыми для редактирования.
- JS подключён через `defer`, без блокировки рендера; неиспользуемые библиотеки и разделы (Swiper, переключатель тёмной темы) удалены вместе с их кодом.
- Галерея (`#gallery`) собрана на нативном CSS `columns` (masonry-раскладка) — без сторонних JS-библиотек; лайтбокс (`js/gallery.js`) — самописный vanilla JS.
- Нет внешних CDN-запросов — шрифт и все библиотеки локальные.
