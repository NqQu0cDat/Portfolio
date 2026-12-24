# Hướng dẫn đóng góp cho kho mã nguồn

## Cấu trúc dự án và tổ chức mã nguồn

- `sections/` chứa các phần của portfolio theo thứ tự hiển thị. Bản tiếng Anh nằm trong `sections/en/`, cập nhật song song với bản tiếng Việt. Giữ `07-testimonials.html` ở dạng bản nháp cho đến khi có trích dẫn được phép công khai.
- `index.template.html` và `index.template.en.html` chứa khung trang, siêu dữ liệu SEO, điều hướng và footer.
- `case-study-marketing.html` (và bản trong `en/`) được sửa trực tiếp. `projects.json` viết tay, tên và thứ tự dự án phải khớp `06-projects.html`.
- `index.html` và `en/index.html` là trang tĩnh hoàn chỉnh được sinh từ template và các phần nội dung. Chỉnh sửa tệp nguồn tương ứng rồi sinh lại trang.
- `script.js` được nạp với thuộc tính `defer` và xử lý điều hướng, lọc dự án và biểu mẫu liên hệ.
- `css/base.css` chứa các biến và định kiểu mặc định dùng chung. `css/components.css` định kiểu cho từng phần của trang. `css/responsive.css` chứa các quy tắc theo kích thước màn hình và tùy chọn giảm chuyển động. `archive/styles.legacy.css` lưu định kiểu của thiết kế trước để tham khảo.
- `assets/` chứa tài nguyên đa phương tiện của trang. Tệp CV PDF để tải xuống và bản trích xuất văn bản nằm ở thư mục gốc.

## Lệnh xây dựng, kiểm tra và phát triển

Chạy các lệnh sau từ thư mục gốc của dự án.

- `node scripts/build-index.js` cập nhật `index.html` và `en/index.html` sau khi sửa template hoặc một tệp trong `sections/`. Lưu bản ghép cùng mã nguồn để triển khai trực tiếp.
- `node scripts/build-index.js --check` kiểm tra `index.html` có đồng bộ với mã nguồn mà không ghi tệp.
- `python3 -m http.server 5501 --bind 127.0.0.1` phục vụ trang tại `http://127.0.0.1:5501/`. Tải lại trang trong trình duyệt sau khi sinh lại `index.html`.
- `node --check script.js` kiểm tra cú pháp JavaScript.

Trang đã ghép chạy trực tiếp và không cần cài gói phụ thuộc. Dự án hiện chưa cấu hình công cụ định dạng, công cụ kiểm tra quy tắc mã nguồn hoặc bộ kiểm thử tự động.

## Phong cách mã nguồn và quy ước đặt tên

Dùng hai dấu cách để thụt lề khi viết HTML, CSS và JavaScript. Theo phong cách JavaScript hiện tại của dự án với tên định danh dạng `camelCase`, dấu nháy đơn và dấu chấm phẩy. Dùng `kebab-case` cho tên lớp CSS, tên tệp tài nguyên và ID trong HTML. Tái sử dụng các biến CSS cho màu sắc dùng chung và giữ ngưỡng chuyển đổi menu 900px nhất quán giữa CSS và JavaScript. Tìm `PORTFOLIO_UPDATE` trong `sections/` hoặc `index.template.html` trước khi thay ảnh, cập nhật nội dung mẫu hoặc chỉnh sửa siêu dữ liệu.

## Hướng dẫn kiểm thử

Kiểm tra các luồng bị ảnh hưởng trên trình duyệt ở kích thước màn hình máy tính và điện thoại. Khi sửa menu, thử ở cả hai phía sát ngưỡng 900px. Khi phù hợp, kiểm tra vị trí lấy nét bằng bàn phím, phím Escape, chế độ giảm chuyển động và khả năng đọc nội dung khi tắt JavaScript. Khi sửa bộ lọc, kiểm tra kết quả hiển thị và trạng thái của nút đã chọn. Khi sửa biểu mẫu liên hệ, xác nhận dữ liệu hợp lệ sẽ mở bản nháp email có sẵn nội dung. Kiểm tra nút tải CV sau khi đổi tên tệp hoặc liên kết.

## Quy tắc commit và pull request

Bản sao hiện tại không có lịch sử Git để đối chiếu. Viết tiêu đề commit ngắn gọn, bắt đầu bằng động từ chỉ hành động. Trong pull request, mô tả thay đổi, ghi các bước kiểm tra, liên kết vấn đề liên quan nếu có và đính kèm ảnh chụp trên máy tính lẫn điện thoại khi thay đổi giao diện.
