# Стирка ковров Волна — сайт-визитка

Статический одностраничный сайт: HTML5 + CSS3 + vanilla JS, без сборщика. GSAP/ScrollTrigger подключены локально из `/vendor`, внешних CDN на проде нет. Шрифт Inter самохостится из `/vendor/fonts`.

## Структура

```
index.html            — вся разметка страницы
css/styles.css         — дизайн-система и вёрстка (редактировать этот файл)
css/styles.min.css     — минифицированная версия, подключена в index.html
tools/minify-css.ps1   — пересобирает styles.min.css из styles.css
js/main.js             — меню, плавный скролл, FAQ-аккордеон, валидация формы
js/animations.js       — GSAP ScrollTrigger (fade up), с fallback на IntersectionObserver
js/before-after.js     — слайдер «До/После»
js/reviews.js          — реальный отзыв с Яндекс.Карт
vendor/gsap/           — локальные файлы GSAP + ScrollTrigger
vendor/fonts/           — локальный шрифт Inter (cyrillic + latin, woff2)
images/                 — фото (JPG/PNG + WebP), видео процесса (MP4 + WebM + постер), favicon, OG-изображение
sitemap.xml, robots.txt, site.webmanifest
```

## Локальный запуск

Откройте `index.html` напрямую в браузере, либо поднимите простой сервер из корня проекта (например `python -m http.server 8000`) и откройте `http://localhost:8000`.

После правок в `css/styles.css` пересоберите минифицированную версию:

```
powershell -ExecutionPolicy Bypass -File tools/minify-css.ps1
```

## Медиа

- **Фото** (`hero-carpet`, `before-after/before`, `before-after/after`, `logo-320`) — каждое в паре JPG/PNG + WebP, подключены через `<picture>` (WebP первым источником, JPG/PNG — fallback для старых браузеров).
- **Видео** блока «О компании» (`images/about-process.mp4` + `.webm` + постер `about-process-poster.jpg`) — автозапуск без плеера, зациклено, без звука (`autoplay muted loop playsinline`, атрибута `controls` нет намеренно). WebM (VP9) идёт первым `<source>` — компактный и нативно поддерживается Firefox независимо от ОС; MP4 (H.264) — запасной источник для Safari и браузеров без поддержки WebM. Оба перекодированы из авторского исходника (720×720, HEVC) через ffmpeg; при необходимости пересобрать: `ffmpeg -i исходник.mp4 -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart about-process.mp4` и `ffmpeg -i исходник.mp4 -an -c:v libvpx-vp9 -crf 34 -b:v 0 -pix_fmt yuv420p about-process.webm`.
- Favicon/apple-touch-icon/OG-изображение намеренно оставлены в PNG/JPG (не WebP) — это функциональные форматы: favicon должен быть ICO/PNG для вкладки браузера, OG-картинку соцсети и мессенджеры надёжнее распознают в JPEG.

## Что нужно заменить перед публикацией

1. **Домен.** Во всех местах используется placeholder `https://volna-kovry.ru/` — замените на реальный домен в `index.html` (canonical, Open Graph, Schema.org JSON-LD) и в `sitemap.xml`, `robots.txt`.
2. **Отзывы.** `js/reviews.js` сейчас показывает единственный реальный отзыв, найденный на Яндекс.Картах организации «Волна» (г. Мичуринск) на момент разработки. Когда появятся новые отзывы — добавьте их в массив `reviews` по тому же образцу (имя, дата, текст, ссылка на страницу отзывов). Числовая оценка (звёзды) не выводится, так как Яндекс.Карты не отдают её в разметке страницы — не подставляйте её произвольно.
3. **Форма обратной связи.** `js/main.js` (обработчик `feedbackForm`) сейчас только валидирует поля на клиенте и показывает сообщение об успехе — реальная отправка не подключена. Нужно добавить обработчик (email-сервис, Telegram-бот или CRM) в месте с комментарием `TODO`.
4. **Кнопка «Написать».** Ведёт на `https://vk.ru/volna68`. Если нужен WhatsApp/Telegram — замените ссылку в кнопках hero и CTA.
5. **Карта.** Встроена как Яндекс.Карты iframe с меткой по координатам `52.912562, 40.441821` (организация «Волна», г. Мичуринск, мкр. Индустриальный Парк, 2). Рядом — кнопка «Построить маршрут», ведущая на страницу организации на Яндекс.Картах. Если компания переедет — обновите координаты в `src` iframe и во всех ссылках на `yandex.ru/maps/org/volna/97300377742/...`, а также `geo` в Schema.org JSON-LD.
6. **Логотип.** `images/logo.png` — оригинал 1254×1254 (исходник для пересборки), `logo-320.png`/`.webp` — рабочая копия для шапки/футера. Favicon и OG-изображение сгенерированы автоматически из логотипа.

## SEO

- `<title>`, `<meta description>`, Open Graph, Twitter Card — в `<head>` `index.html`.
- `Schema.org LocalBusiness` — JSON-LD в `<head>` (телефон, адрес, geo-координаты, часы работы, соцсети, ссылка на Яндекс.Карты).
- `sitemap.xml`, `robots.txt`, favicon-набор и `site.webmanifest` — в корне/`images/`.

## Производительность

- Фото — WebP через `<picture>` с JPEG/PNG fallback; видео — WebM (VP9) + MP4 (H.264) fallback. Изображения ниже первого экрана — `loading="lazy"`, hero — `fetchpriority="high"`.
- `css/styles.min.css` — минифицированная версия вёрстки (см. `tools/minify-css.ps1`).
- JS подключён через `defer`, без блокировки рендера; неиспользуемые библиотеки и разделы (Swiper, галерея, переключатель тёмной темы) удалены вместе с их кодом.
- Нет внешних CDN-запросов — шрифт и все библиотеки локальные.
- Полноценная сборка/минификация JS требует Node-тулчейна (terser), недоступного в этом окружении — при наличии Node рекомендуется добавить этот шаг перед продакшеном и проверить результат в Google PageSpeed Insights.
