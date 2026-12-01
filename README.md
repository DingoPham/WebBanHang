# Dingo Pham V4.1 — Advanced Product Management
Cập nhật từ ZIP V4 gốc. Giữ Node 22+, Express, PostgreSQL, session cookie, Origin validation và toàn bộ trang cũ. Không cần tạo Web Service hoặc database mới.

## Triển khai an toàn
1. Sao lưu database PostgreSQL (pg_dump hoặc backup Render phù hợp gói). Kiểm tra khả năng restore. Dùng database thử nghiệm riêng nếu chạy staging, không kết nối staging với production.
2. Tại repo hiện có, git status (working tree sạch), git switch main, git pull --ff-only origin main, git branch backup-v4, git push origin backup-v4. Tạo feature/v4.1 nếu muốn review trước.
3. Copy nội dung thư mục dingopham của ZIP vào root repo, giữ .git, .env và cấu hình Render. Kiểm tra git diff, npm install (cập nhật lockfile nếu có), npm run check, npm test. Commit và push nhánh triển khai.
4. Web Service hiện có: branch main, npm install, npm start, /health. Giữ nguyên DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD, NODE_ENV, PUBLIC_ORIGIN=https://dingopham.io.vn. Không đổi DNS. Không commit secrets.
5. Migration tự chạy trong transaction có advisory lock: thêm updated_at, backfill timestamp thiếu, tạo unique index cho SKU (không phân biệt hoa thường) và slug đã lưu. Không drop bảng, không đổi ID, không ghi đè JSON sản phẩm cũ; mặc định legacy là published, stock null (không theo dõi), gallery rỗng. Seed marker cũ giữ nguyên. Nếu migration lỗi, startup dừng; đọc log, không xóa DB.

## Quản trị
/admin.html: đăng nhập, + Thêm tác phẩm (mặc định nháp), điền thông tin, chọn ảnh, Lưu. Chuyển Công khai để hiển thị tại works.html. Sửa/xóa như V4. SKU tùy chọn, slug tự tạo nếu bỏ trống; nếu trùng, chọn slug khác. Giá gốc phải lớn hơn giá bán; tồn kho trống = không theo dõi, 0 = hết hàng. Tối đa 1 ảnh chính + 4 ảnh phụ, 1 MB mỗi file, PNG/JPEG/WebP hoặc URL HTTPS. Ảnh inline lưu PostgreSQL; nên chuyển object storage về sau. SEO và slug chỉ lưu metadata cho V4.3, chưa có URL chi tiết/SEO riêng. Danh mục vẫn cố định 3 loại; V4.2 sẽ mở rộng. Tồn kho chỉ giới hạn giỏ hàng phía trình duyệt, chưa trừ kho hoặc đặt hàng server-side. Liên hệ/checkout vẫn tạo nội dung cục bộ.

## QA bắt buộc
- Trước/sau deploy so sánh số lượng và ID sản phẩm cũ (backup trước).
- /health, /api/products; /api/admin/products khi chưa đăng nhập phải 401.
- Đăng nhập, tạo nháp (không xuất hiện API công khai), sửa ảnh/giá/SKU, công khai, kiểm tra ảnh phụ và giá gốc trên storefront, tải lại admin, restart service, kiểm tra persistence, thử slug/SKU trùng, stock 0, xóa sản phẩm thử nghiệm, logout và kiểm tra API từ chối ghi.
- Kiểm tra mobile và giỏ cũ. Rollback code về commit V4 nếu cần; schema bổ sung tương thích V4 nhưng V4 không hiểu nháp/tồn kho, nên không rollback công khai nếu có bản nháp nhạy cảm; dùng bản backup DB phù hợp hoặc tạm ngừng phục vụ khi cần phục hồi.
- npm run check và npm test đã chạy PASS trong môi trường tạo ZIP. Chưa chạy PostgreSQL live, API integration, browser QA hoặc deploy. PostgreSQL free có thời hạn; không sử dụng làm nơi lưu dữ liệu quan trọng duy nhất.
