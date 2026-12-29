# Portfolio Nguyễn Tuấn Kiệt

Trang giới thiệu cá nhân, HTML/CSS/JS thuần, không cần cài đặt hay build.

| Muốn sửa | Mở file |
|---|---|
| Chữ tiếng Việt, đường dẫn, sản phẩm, dự án | `index.html` |
| Chữ tiếng Anh | `assets/js/en.js` (tên bên trái khớp với `data-i` trong `index.html`) |
| Câu hỏi và câu trả lời của phần Hỏi nhanh | `assets/js/hoi-dap.js` |
| Hình hiện ra khi dán link trang (1200x630) | `assets/img/chia-se.jpg` |
| Màu sắc | các biến ở đầu `assets/css/style.css` |
| Số Zalo, email nhận góp ý | `index.html`, `assets/js/main.js`, `assets/js/hoi-dap.js` |
| Ảnh | `assets/img/` |
| CV để tải | `assets/CV-Nguyen-Tuan-Kiet.pdf` |

**Mỗi lần cập nhật:** sửa số phiên bản và ngày giờ ở cuối `index.html` (dòng có chữ `Phiên bản`, đổi cả `datetime`).

**Thêm sản phẩm:** chép một dòng `<li>` trong `<ul class="sp">`, đổi đường dẫn, ảnh vuông 600x600, tên và tháng ra mắt (`<time>`). Thêm `class="vid"` nếu là video.

**Thêm logo đối tác:** đặt ảnh 288x200 vào `assets/img/doi-tac/`, rồi thêm một dòng `<li>` trong `<ul class="dt-dai">`. Logo nào đứng trước thì hiện trước. Dải logo tự lướt sang nhóm kế tiếp sau mỗi 5 giây.

**Thêm sự kiện mới vào phần Dự án:** chép một khối `<article class="da">` trong `index.html`, dán ngay trước khối `<article class="da-toi">` (ô "Sự kiện sắp tới"), đổi các tên `data-i` và thêm đúng các tên đó vào `assets/js/en.js`. Hình tự đổi bên trái, phải.

**Hộp chi tiết của sáu việc:** mỗi việc là một khối `<dialog class="hv" id="viec-1">` ở gần cuối `index.html`. Thêm một việc đã làm bằng cách chép một dòng `<li>` trong `<ul class="hv-ds">`.

**Mỗi lần sửa CSS hoặc JS:** đổi số `?v=2.10` ở bốn dòng nạp file trong `index.html` cho khớp phiên bản mới, để điện thoại không giữ bản cũ.

**Phần Hỏi nhanh:** chỉ tra trong dữ liệu có sẵn ở `assets/js/hoi-dap.js`, không gọi dịch vụ nào bên ngoài. Thêm câu mới bằng cách chép một mục trong `muc`, sửa `id`, `q` (câu hỏi), `k` (từ khoá viết thường, không dấu) và `a` (câu trả lời). Có thể thêm `y` (cụm quá chung như "làm gì", chỉ dùng khi câu không có từ khoá nào rõ hơn), `x` (cụm trùng chữ nhưng khác nghĩa, bỏ qua) và `w` (mức ưu tiên). Chữ đệm, viết tắt, gõ sai và câu hai ý được xử lý tự động ở cuối file. Việc trang chưa có thông tin thì ghi vào `ngoai` để trợ lý mời hỏi thẳng Kiệt thay vì đoán. Các chủ đề riêng tư nằm trong `rieng`, câu hỏi chứa những từ đó sẽ bị từ chối. Câu không khớp mục nào thì trang mời người xem nhắn Zalo.

**Xem thử trên máy:** `python -m http.server 8123` rồi mở http://localhost:8123

## Nguồn hình

- Các hình 3D ở phần "Bạn đang cần gì?" và ảnh màn hình công cụ: tự dựng cho trang này.
- Năm ảnh ở phần sở thích lấy từ Unsplash (giấy phép Unsplash, dùng miễn phí): bóng đá `dHZAiGK0KYg`, chạy bộ `XiZ7pRvCzro`, cầu lông `UR_mNYmpwco`, câu cá `PPfMBZX_PaA`, leo núi `mMvUuslwDf0` (mã ảnh trên unsplash.com/photos/).
- Logo đối tác thuộc về từng đơn vị, chỉ dùng để giới thiệu nơi đã làm việc cùng.

© Nguyễn Tuấn Kiệt. Hình ảnh và nội dung thuộc về tác giả, vui lòng không sử dụng lại khi chưa hỏi.
