# Portfolio Nguyễn Quốc Đạt

Portfolio cá nhân của Nguyễn Quốc Đạt về phân tích dữ liệu, phân tích nghiệp vụ và vận hành dữ liệu. Mình dùng SQL và Python để phân tích dữ liệu vận hành, xây dựng dashboard và chuyển nhu cầu nghiệp vụ thành yêu cầu cho đội phát triển.

[Xem portfolio trên Vercel](https://portfolio-nq-qu0c-dat.vercel.app/) · [Xem CV (PDF)](%5BCV_NguyenQuocDat%5D-DataAnalyst.pdf) · [LinkedIn](https://www.linkedin.com/in/nqdat-da/)

Hiện Vercel yêu cầu đăng nhập để mở bản triển khai.

## Dự án

| Dự án | Nội dung |
| --- | --- |
| Marketing Campaign Analysis & Revenue Prediction | Phân tích chiến dịch marketing và dự báo doanh thu bằng Random Forest. |
| Retention & Revenue Analysis | Phân tích giữ chân khách hàng, phân khúc RFM và tác động của giao hàng trên dữ liệu Olist, kèm đề xuất tăng doanh thu. |
| Personal Analytics Portfolio | Website tĩnh có giao diện thích ứng, bộ lọc dự án và bản song ngữ. |
| Auto Data Pipeline | Kiểm tra chất lượng và làm sạch dữ liệu từ CSV, Excel hoặc JSON, so sánh dữ liệu trước và sau, rồi xuất dữ liệu sạch hoặc báo cáo HTML. |
| AI Agent Aura | Trợ lý cá nhân chạy nền trên máy Mac, chạy tác vụ theo lịch và trò chuyện qua bot Telegram hoặc app web. |
| Hóa đơn xăng | Nhập hóa đơn Petrolimex từ XML hoặc nhập thủ công, quản lý phương tiện và tổng hợp chi phí nhiên liệu theo tháng. |

Trên portfolio, người xem có thể lọc dự án theo nhóm, xem kinh nghiệm và kỹ năng, tải CV, mở bản nháp email từ biểu mẫu liên hệ, đổi sang tiếng Anh và đọc case study. `projects.json` công khai danh sách dự án để công cụ khác đọc.

## Chạy trên máy cá nhân

Website dùng HTML, CSS và JavaScript thuần. Kho mã nguồn có sẵn bản dựng `index.html`, nên chỉ cần Python 3 để phục vụ trang trên máy cá nhân.

```sh
git clone https://github.com/NqQu0cDat/Portfolio.git
cd Portfolio
python3 -m http.server 5501 --bind 127.0.0.1
```

Mở [portfolio trên máy cá nhân](http://127.0.0.1:5501/). Nếu đã tải kho mã nguồn, chạy lệnh Python từ thư mục gốc của dự án.

## Triển khai trên Vercel

Cấu hình trong [`vercel.json`](vercel.json) chạy `node scripts/build-vercel.js`. Script kiểm tra `index.html` đã đồng bộ với mã nguồn, rồi đóng gói HTML, CSS, JavaScript, hình ảnh và CV vào `dist/`. Có thể chạy cùng lệnh từ thư mục gốc để kiểm tra bản đóng gói trước khi triển khai.

## Cập nhật nội dung

- `index.template.html` và `index.template.en.html` chứa khung trang, điều hướng và siêu dữ liệu SEO của bản tiếng Việt và tiếng Anh.
- `sections/` chứa nội dung từng phần của trang. Bản tiếng Anh nằm trong `sections/en/`. Khi sửa dự án, cập nhật cả `06-projects.html` ở hai bản và `projects.json`.
- `css/` chứa định kiểu và bố cục. `script.js` xử lý điều hướng, lọc dự án và biểu mẫu liên hệ.
- `images/` chứa ảnh đại diện, logo và ảnh dự án. Tệp PDF của CV nằm ở thư mục gốc để nút tải CV hoạt động.

Sau khi sửa template hoặc một phần nội dung, dùng Node.js để dựng lại trang, kiểm tra bản dựng và kiểm tra cú pháp JavaScript.

```sh
node scripts/build-index.js
node scripts/build-index.js --check
node --check script.js
```

Hai tệp `case-study-marketing.html` (gốc và `en/`) được sửa trực tiếp. Commit `index.html`, `en/index.html` cùng các tệp nguồn đã sửa. Giữ `sections/07-testimonials.html` ở dạng bản nháp cho đến khi có trích dẫn được phép công khai. Xem thêm [hướng dẫn đóng góp](AGENTS.md).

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
