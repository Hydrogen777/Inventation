# Thiệp mời hẹn hò (tông vàng, kiểu nhây) — Thiết kế

## Ý định
Một trang web tĩnh để Hoài Minh mời Thùy Trang đi hẹn hò Thứ Bảy 19/12/2026. Giọng điệu nhây, dễ thương, không gượng ép. Hoài Minh cần biết bạn ấy đã thao tác gì và chọn gì, để tự chọn quán/hoạt động phù hợp.

## Mục tiêu
- Bảng thông báo mời, nút "Từ chối" chạy mất khi bấm/chạm.
- Sau 3 lần từ chối: hiện "Hẹn hôm khác" (chọn ngày) và "Từ chối thật" (kết thúc nhẹ nhàng, "vé còn hiệu lực").
- Đồng ý: pháo giấy, rồi trắc nghiệm sở thích từng thẻ, cuối cùng là tấm vé hẹn hò tóm tắt.
- Mọi thao tác ghi về Google Sheets qua Apps Script.

## Không làm
- Không nêu tên quán cụ thể trong thiệp.
- Không lấy vị trí, thông tin thiết bị.
- Không có backend riêng ngoài Apps Script.

## Phản mục tiêu
- Từ chối thật mà bị ép, hoặc kết thúc gượng.
- Trên điện thoại nút không bấm được / không chạy được.
- Lộ mã bí mật trong code công khai.

## Ràng buộc
- HTML/CSS/JS thuần, deploy GitHub Pages, chạy tốt trên điện thoại.
- Tên người nhận: `?to=Tên`, mặc định "Thùy Trang".
- Nội dung (câu hỏi, lựa chọn, lời thoại, ngày) nằm trong `config.js`.

## Câu hỏi trắc nghiệm
1. Gần hay xa: gần (quanh ngã tư Thủ Đức) / vào trung tâm / sao cũng được.
2. Món ăn (nhiều lựa chọn): Lẩu, Nướng, Hàn/Nhật, Âu, Ăn vặt, Món Việt, "Ăn gì cũng được" (bốc thăm).
3. Kiểu quán: yên tĩnh / đông vui / view đẹp.
4. Sau khi ăn (nhiều lựa chọn): xem phim, cà phê, dạo phố ngắm đèn Giáng sinh, karaoke, khu vui chơi, về sớm.
5. Khung giờ: trưa / chiều / tối.
6. Điều kiện (ô tự ghi).

## Cách tiếp cận
- Đã chọn: Google Sheets + Apps Script (miễn phí, không lộ mã).
- Đã loại: Discord/Telegram gọi thẳng từ client (lộ mã); gắn vào repo thiệp tốt nghiệp (lẫn link).

## Ghi log
`fetch(SHEET_URL, {method:'POST', mode:'no-cors', body: JSON})` với `{time, to, session, action, detail}`. `SHEET_URL` để trống thì chỉ log ra console. Kèm `apps-script.gs` và hướng dẫn trong README.

## Để người làm tự quyết
Hướng mỹ thuật cụ thể (phông, nhân vật, bố cục) theo skill design-taste-frontend, trong khung tông vàng.
