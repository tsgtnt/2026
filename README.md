# Tasago TNT – Web tra cứu tài xế (đồng bộ Google Sheet)

Không cần Google Cloud. Web đọc trực tiếp file Google Sheet đang để "Bất kỳ ai có đường liên kết – Người xem".

## Phân quyền
- Tài xế: chỉ xem tab `2TRẠM, KLTN1, KLTN2, BT DƯ, CÔNG`, và chỉ các dòng có tên mình (khớp theo tên, không phân biệt hoa/thường/dấu).
- Admin: xem đủ 12 tab, toàn bộ dòng.
- Tài khoản nằm trong `accounts.json`: admin (Tsg@2026) và taixe (tnt2026, tự nhập tên để tra cứu).

## Deploy
1. GitHub: tạo repo **Private**, upload toàn bộ thư mục này (kể cả `accounts.json`).
2. Vercel: Add New Project → chọn repo → Deploy (không cần cấu hình gì thêm).
3. Gửi link cho tài xế, kèm tên đăng nhập + mật khẩu.

## Đổi PIN / thêm tài xế
Sửa `accounts.json` ngay trên GitHub (nút bút chì) → Commit → Vercel tự deploy lại sau ~30 giây.
Tên trong trường `name` phải trùng tên ở cột TÊN TÀI XẾ trong sheet.

## Thêm / bớt tab
Sửa `config.js` (DRIVER_TABS, ALL_TABS).
