# Thư mời đi chơi · Thứ Bảy 19/12

Trang web tĩnh (HTML/CSS/JS thuần, không cần build), chạy tốt trên điện thoại.

## Cách hoạt động
1. Thiệp mời gửi tới tên trong link (mặc định Thùy Trang). Bấm "Từ chối" thì nút chạy mất, chữ trên nút đổi dần, nút "Đồng ý" to dần, bạn nhỏ màu vàng đổi biểu cảm.
2. Sau 3 lần từ chối, hiện thêm "Hẹn hôm khác" (chọn ngày trên lịch, ngày quá xa sẽ bị nhắc) và "Không đi đâu, thật đấy" (vé còn hiệu lực, có nút "Thôi, đổi ý rồi").
3. Đồng ý: pháo giấy, rồi trắc nghiệm 6 câu: gần hay xa, món ăn, kiểu quán, ăn xong làm gì, khung giờ, điều kiện. "Ăn gì cũng được" sẽ được thiệp bốc thăm.
4. Cuối cùng là tấm vé hẹn hò tóm tắt câu trả lời.

## Gửi thiệp
Link mặc định gọi "Thùy Trang". Muốn đổi tên: thêm `?to=Tên`, ví dụ `https://<user>.github.io/<repo>/?to=Trang`.

## Sửa nội dung
Mọi chữ, câu hỏi, lựa chọn, ngày hẹn nằm trong `config.js`.

## Xem bạn ấy đã làm gì (Google Sheets)
1. Mở https://sheets.new để tạo một Google Sheet mới, đặt tên tùy ý.
2. Vào **Extensions > Apps Script** (Tiện ích mở rộng > Apps Script). Xóa code có sẵn, dán toàn bộ nội dung `apps-script.gs`, bấm lưu.
3. Bấm **Deploy > New deployment**, chọn loại **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   Bấm Deploy, cấp quyền cho tài khoản của bạn (Google sẽ cảnh báo "app chưa xác minh", bấm Advanced > Go to ... vì đây là script của chính bạn).
4. Chép **Web app URL** (dạng `https://script.google.com/macros/s/.../exec`) và dán vào `sheetUrl` trong `config.js`.
5. Mở link đó trên trình duyệt: thấy "Thiệp đang nghe" là được. Mở thiệp, bấm thử vài nút, rồi xem tab **Nhật ký thiệp** trong Sheet. Xóa các dòng thử trước khi gửi.

Mỗi dòng gồm: thời gian, tên trong link, mã lượt mở (mỗi lần mở thiệp một mã), hành động, chi tiết. Thiệp chỉ ghi những gì bạn ấy làm trong thiệp, không lấy vị trí hay thông tin thiết bị. Nếu sửa `apps-script.gs`, phải Deploy lại (Manage deployments > Edit > New version) thì URL cũ mới chạy code mới.

## Deploy lên GitHub Pages
1. Tạo repository mới trên GitHub và đẩy thư mục này lên nhánh `main`.
2. Settings > Pages > Source: "Deploy from a branch", chọn `main` và `/ (root)`.
3. Sau ít phút, trang chạy tại `https://<user>.github.io/<repo>/`.

## Kiểm tra
`node --test tests/logic.test.js` chạy test phần logic (tên trong link, vị trí nút chạy, bốc thăm, tóm tắt vé).

Phông EB Garamond tải từ Google Fonts (có phông dự phòng). Bạn nhỏ màu vàng là hình SVG tự vẽ.
