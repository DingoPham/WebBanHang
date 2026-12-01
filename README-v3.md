# Dingo Pham — V2
Static HTML/CSS/JS, no build. Copy all files into repository root; Render publish directory ./ .
Pages: index.html, works.html, about.html, contact.html, cart.html. Shared CSS/JS. Cart uses existing gnv-cart LocalStorage key. Demo products and artwork; contact/order forms generate copyable text locally only. No backend, payment, delivery or email integration.

## V3 — Studio Manager
Mở admin.html qua localhost (python3 -m http.server 8000) để quản lý bản nháp. Không có xác thực hay backend; không nhập dữ liệu bí mật. Có thể không đưa admin.html, admin.js, admin.css lên hosting nếu chỉ muốn dùng cục bộ. Thêm/sửa/xóa, tìm kiếm, ảnh URL/đường dẫn hoặc ảnh nhúng tối đa 1 MB. LocalStorage có giới hạn dung lượng. Bấm Xuất catalog.js, thay file catalog.js trong repo, commit và push main để cập nhật mọi khách hàng. Bản nháp không tự cập nhật storefront. Sau khi deploy, nếu muốn bỏ bản nháp cũ, dùng nút Khôi phục dữ liệu đã public. Các tác phẩm mẫu vẫn giữ ID cũ để tương thích giỏ hàng. Không có quản lý đơn hàng thực tế, đăng nhập hay thanh toán. Không lưu thông tin cá nhân trong catalog.js.
