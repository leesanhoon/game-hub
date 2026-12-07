# Game Hub — game.tanninh.id.vn

Trang tổng hợp các game web Hoon đã làm. Web tĩnh, không cần build.

- Live: https://game.tanninh.id.vn
- Danh sách game: `site/games.js` (thêm game mới = thêm 1 mục + ảnh `site/img/<id>.webp` 800×450).
- Khi phát hành lại: đổi số `?v=` trong `site/index.html` và `site/app.js` để trình duyệt không giữ bản cũ.
- Deploy: GitHub Pages (workflow `.github/workflows/pages.yml`), DNS qua Cloudflare (proxied).
- Font: Be Vietnam Pro (OFL-1.1), tự host trong `site/fonts/`.
