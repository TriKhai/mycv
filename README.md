# MyCV

[Xem CV công khai](https://trikhai.github.io/mycv/)

## Chỉnh sửa nội dung

Chạy các lệnh trong thư mục repo `mycv` với Node.js 22 trở lên.

```powershell
npm ci
npm run cv:admin
```

Mở [trang quản trị trên máy](http://127.0.0.1:8787/admin). Tài khoản `admin` và mã đăng nhập được in trong terminal. Mỗi lần mở lại backend sẽ có mã mới.

Để mở từ một thiết bị khác cùng mạng nội bộ, thay `192.168.1.18` bằng IPv4 của máy chạy backend, rồi chạy lệnh dưới đây. Cổng mặc định là `8787` và có thể đổi bằng `--port`.

```powershell
npm run cv:admin -- --host 192.168.1.18
```

Mở `http://192.168.1.18:8787/admin` từ thiết bị kia. Dùng chế độ LAN trong mạng tin cậy vì kết nối nội bộ dùng HTTP. Có thể đặt DHCP reservation trên router nếu muốn giữ nguyên IP.

1. Sửa thông tin hoặc thêm mục vào CV. Chọn **Lưu bản nháp** để giữ bản chỉnh sửa trên máy qua các lần tắt backend.
2. Chọn **Tạo bản xem trước**, rồi mở liên kết hiện ra. Bản xem trước dùng nội dung nháp và có thể in thành PDF trực tiếp.
3. Khi sẵn sàng, chọn **Chuẩn bị bản phát hành** để ghi bản nháp vào `src/data/cv-content.json`.

## Phát hành lên GitHub

Lần đầu cần đưa thay đổi triển khai trang quản trị lên `main` để GitHub Pages có đường dẫn `/mycv/admin/`. Các lần cập nhật nội dung sau đó chỉ cần dữ liệu CV và hai file PDF.

Tạo lại hai bản CV PDF bằng Chrome hoặc Chromium, rồi push lên `main`. Nếu trình duyệt nằm ở vị trí riêng, đặt `CHROME_PATH` đến file thực thi trước khi chạy lệnh đầu tiên.

```powershell
npm run pdf -- cv
git add src/data/cv-content.json public/Ly-Tri-Khai-CV.pdf public/Ly-Tri-Khai-CV-VI.pdf
git commit -m "Update CV"
git push origin main
```

Workflow `Deploy React CV` sẽ build và đăng bản mới. Nếu tắt backend trước khi phát hành, hồ sơ công khai vẫn hiển thị bản deploy trước đó. Sau khi phát hành thành công, hồ sơ hiển thị bản mới dù backend đã tắt.

## Mở `/admin` từ GitHub Pages

Sau khi tính năng này được deploy, dùng liên kết **Kết nối đường dẫn GitHub /admin** trong trang quản trị để thiết lập lần đầu trên từng trình duyệt. Bấm **Mở quản trị** và cho phép truy cập mạng nội bộ nếu trình duyệt hỏi.

[Đường dẫn `/mycv/admin/` trên GitHub Pages](https://trikhai.github.io/mycv/admin/) sẽ mở trang quản trị khi trình duyệt đã kết nối và tìm thấy backend. Trình duyệt chưa thiết lập, hoặc trình duyệt kiểm tra mà không kết nối được, sẽ trở về hồ sơ công khai. Có thể mở đường dẫn LAN trực tiếp trên trình duyệt không hỗ trợ kết nối từ GitHub Pages.
