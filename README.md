# НЕРВ — Landing Page

Современный одностраничный сайт бренда **НЕРВ** («Новые и злые»).

## Запуск локально

Просто откройте `index.html` в браузере или поднимите любой static server:

```bash
npx serve .
# или
python -m http.server 3000
```

## Деплой на Cloudflare Pages

1. Загрузите папку `nerv-site` в GitHub/GitLab.
2. В Cloudflare Pages → Create project → подключите репозиторий.
3. Build command: оставьте пустым (или `echo "static"`).
4. Output directory: `/` (корень).
5. Deploy.

Либо перетащите папку в Cloudflare Pages (Direct Upload).

## Настройка формы

По умолчанию форма работает в **demo-режиме** (показывает успех, данные уходят в console).

Для реальной отправки:

1. Зарегистрируйтесь на [Formspree](https://formspree.io) (бесплатно).
2. Создайте форму, скопируйте endpoint (`https://formspree.io/f/xxxx`).
3. В `script.js` замените:

```js
const FORM_ENDPOINT = "https://formspree.io/f/xxxx";
```

Альтернативы: EmailJS, Telegram Bot + webhook, свой backend.

## Смена названия бренда

- В HTML: поиск/замена `НЕРВ` и `Новые и злые`.
- В `script.js`: объект `BRAND`.
- Логотип: блок `.logo` в header и footer.

## Контакты-заглушки

Замените:

- `https://t.me/nerv_help` → ваш Telegram
- `hello@nerv.help` → вашу почту
- Цены и тексты услуг в секции «ЧТО МОЖЕМ?»

## Стек

- HTML5 + CSS3 (без фреймворков)
- Vanilla JS
- Google Fonts: Archivo Black + Space Grotesk
- Адаптив, SEO, Open Graph, prefers-reduced-motion
- Готово к Cloudflare Pages / Netlify / Vercel
