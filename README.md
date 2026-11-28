# Portfolio Nguyễn Quốc Đạt

Portfolio cá nhân giới thiệu kinh nghiệm và dự án của Nguyễn Quốc Đạt trong phân tích dữ liệu, phân tích nghiệp vụ và vận hành dữ liệu. Trang minh họa cách mình dùng SQL và Python để phân tích dữ liệu vận hành, xây dựng dashboard và chuyển nhu cầu nghiệp vụ thành yêu cầu cho đội phát triển.

## Nội dung

- Hồ sơ, kỹ năng, kinh nghiệm làm việc và CV tải xuống.
- Các dự án về phân tích chiến dịch marketing, dự báo doanh thu, thanh toán điện tử, chất lượng dữ liệu và báo cáo nghiệp vụ. Có thể lọc dự án theo nhóm.
- Dashboard tổng quan với biểu đồ mốc thời gian theo năm. Các KPI mẫu được ghi nhãn “Số liệu minh họa”.
- Biểu mẫu liên hệ mở bản nháp trong ứng dụng email của người xem.

Website sử dụng HTML, CSS và JavaScript thuần. Bản dựng đã có sẵn trong repo và chạy trên máy chủ tĩnh mà không cần cài gói phụ thuộc.

## Chạy trên máy local

Với Python 3, chạy lệnh sau từ thư mục gốc và mở [trang portfolio local](http://127.0.0.1:5501/).

```sh
python3 -m http.server 5501 --bind 127.0.0.1
```

## Cấu trúc và cập nhật nội dung

- `index.template.html` chứa khung trang và siêu dữ liệu SEO. `sections/` chứa nội dung từng phần, gồm dự án và các mốc trong dashboard.
- `css/` chứa giao diện và bố cục responsive. `script.js` xử lý điều hướng, lọc dự án và biểu mẫu liên hệ.
- `assets/` chứa tài nguyên của trang. `index.html` là bản dựng từ template và các phần nội dung.

Sửa nội dung ở template hoặc `sections/`, rồi dùng Node.js để dựng lại trang. Commit `index.html` cùng thay đổi nguồn. Giữ phần đánh giá ở dạng nháp cho đến khi có trích dẫn được phép công khai.

```sh
node scripts/build-index.js
node scripts/build-index.js --check
node --check script.js
```

PDF CV được đưa vào repo để nút tải hoạt động. Bản trích xuất CV, môi trường ảo, cấu hình editor cá nhân và tệp `.env*` được giữ trên máy local.

## Quy trình chia nhánh

Giữ `main` là nhánh ổn định có thể triển khai. Với mỗi thay đổi, tạo một nhánh ngắn hạn từ `main` đã đồng bộ.

| Nhánh ví dụ | Mục đích |
| --- | --- |
| `content/update-projects` | Cập nhật dự án, CV hoặc kinh nghiệm |
| `feat/add-case-study` | Thêm phần nội dung hoặc tính năng mới |
| `fix/mobile-navigation` | Sửa lỗi giao diện hoặc hành vi |
| `docs/update-readme` | Cập nhật tài liệu |

1. Chạy `git switch main` và `git pull --ff-only`, rồi tạo nhánh bằng `git switch -c content/update-projects`.
2. Dựng lại trang nếu thay đổi template hoặc nội dung. Kiểm tra phần bị ảnh hưởng ở kích thước desktop và mobile.
3. Viết commit ngắn, bắt đầu bằng động từ, ví dụ `Update the marketing campaign case study`. Push nhánh bằng `git push -u origin content/update-projects`.
4. Mở pull request vào `main`, mô tả thay đổi và cách đã kiểm tra. Đính kèm ảnh desktop và mobile nếu đổi giao diện. Squash merge khi kiểm tra xong, rồi xóa nhánh đã merge.
