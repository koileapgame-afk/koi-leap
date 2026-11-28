# Cá Chép · Koi Leap — hướng dẫn launch

Thư mục này đã có đủ bản web và app iPhone/iPad. Bạn không cần sửa code. Việc của bạn là tạo tài khoản, bấm theo các bước dưới đây và điền 3 chỗ.

**Mô hình bán: premium.** Chơi thử miễn phí chương 1–3. Tới 100 điểm (lúc cá sắp hóa rồng) game mời mua **Trọn hành trình** 3,99 USD, trả 1 lần. Không quảng cáo, không gói tháng. Bản web là bản chơi thử, dẫn người chơi qua App Store.

Nếu kẹt ở bước nào: chụp màn hình gửi cho AI, hoặc thêm thư mục này vào app Claude trên máy tính (dấu **+** → **Add folder**) để AI sửa trực tiếp.

## Bản này có gì

- 8 chương truyện, mỗi chương một thử thách riêng; rồng mới; hình mịn hơn.
- Ngọc và Tủ cá 9 màu; bơi tiếp từ chương đã tới.
- Suýt chết thì chậm lại, mạng cuối căng thẳng, vạch kỷ lục có đếm ngược.
- Đề hôm nay (cả nước chung một đường đá, có nút khoe kết quả), nghĩa địa cá, đặt tên cục đá, thử thách nhân đôi ngọc, chương bí mật Nồi Lẩu, Ông Táo dịp 23 tháng Chạp.
- Bản premium: màn mời mua ở 100 điểm, 4 cá hiếm và lượt chơi tiếp miễn phí nằm trong gói, không còn quảng cáo.
- 11 ngôn ngữ, tự chọn theo ngôn ngữ máy và múi giờ: Việt, Anh, Thái, Trung, Nhật, Hàn, Indo, Malay, Tây Ban Nha, Pháp, Bồ Đào Nha.

## Trong thư mục có gì

| Thư mục / file | Là gì |
| --- | --- |
| `www/` | Bản web, cũng là ruột của app. File chính: `www/index.html` |
| `www/privacy.html` | Trang chính sách quyền riêng tư (Apple bắt buộc) |
| `ios/` | Dự án app iPhone/iPad |
| `store/` | Ảnh chụp màn hình, icon, chữ để dán vào App Store (`store/STORE.md`) |
| `codemagic.yaml` | Đóng gói app trên Mac của Codemagic, khi bạn không có Mac |
| `.github/workflows/pages.yml` | Tự đăng bản web lên GitHub Pages |

## 3 chỗ phải điền (tìm chữ in hoa hoặc dòng có ghi chú)

| # | File | Điền gì | Khi nào |
| --- | --- | --- | --- |
| 1 | `www/privacy.html` | Thay `[EMAIL LIÊN HỆ CỦA BẠN]` (2 chỗ) bằng email nhận góp ý | Trước khi đăng web |
| 2 | `www/index.html`, khối `KOI_CONFIG` (tìm chữ KOI_CONFIG) | `siteUrl`: link web của bạn | Sau Phần 1 |
| 3 | `www/index.html`, khối `KOI_CONFIG` | `appStoreUrl`: link app trên App Store | Sau khi Apple duyệt |

## Phần 1 · Đưa web lên (khoảng 20 phút)

1. Tạo tài khoản ở github.com. Tên tài khoản sẽ nằm trong link web, ví dụ `ten-ban`.
2. Bấm **New repository**, đặt tên `koi-leap`, chọn **Public**, bấm **Create repository**.
3. Bấm **uploading an existing file**, kéo **toàn bộ nội dung** thư mục này vào (đừng kéo thư mục `node_modules` nếu có). Bấm **Commit changes**.
4. Vào **Settings → Pages**, ở **Source** chọn **GitHub Actions**.
5. Chờ 1–2 phút, mở tab **Actions** thấy dấu tick xanh là xong. Link web: `https://ten-ban.github.io/koi-leap/`
6. Mở `www/index.html` ngay trên GitHub (bấm biểu tượng cây bút), điền `siteUrl` (chỗ #2), bấm **Commit**. Web tự cập nhật sau 1–2 phút.

Nếu tab Actions trống: GitHub chưa nhận thư mục ẩn `.github`. Bấm **Add file → Create new file**, đặt tên `.github/workflows/pages.yml`, dán nội dung file đó vào, bấm **Commit**.

## Phần 2 · Tài khoản Apple (khoảng 1 giờ, cộng vài ngày chờ duyệt)

1. Đăng ký **Apple Developer Program** dạng cá nhân (99 USD/năm), bằng tên thật.
2. Trong **App Store Connect → Business**: ký **Paid Apps Agreement**, điền thông tin thuế (mẫu W-8BEN, cá nhân Việt Nam) và tài khoản ngân hàng nhận USD. Chưa xong bước này thì gói mua trong app không chạy.
3. Đăng ký **App Store Small Business Program** để Apple chỉ lấy 15%.
4. Vào **Certificates, Identifiers & Profiles → Identifiers → +**, chọn **App IDs**, điền Bundle ID `com.koileap.game`. Nếu báo đã có người dùng, chọn mã khác (ví dụ `com.tenban.koileap`) rồi nhờ AI đổi trong dự án.
5. **App Store Connect → Apps → + New App**: iOS, tên và các ô lấy từ `store/STORE.md`.
6. Trong app vừa tạo: **Monetization → In-App Purchases → +**, tạo gói theo bảng "Mua trong app" trong `store/STORE.md`. Product ID phải đúng `koileap.full`, loại **Non-Consumable**, bật **Family Sharing**.

## Phần 3 · Đóng gói app

**Không có Mac: dùng Codemagic (khoảng 45 phút lần đầu)**

1. Vào codemagic.io, đăng nhập bằng GitHub, chọn repo `koi-leap`.
2. Trong App Store Connect: **Users and Access → Integrations → App Store Connect API → +**, quyền **App Manager**, tải file `.p8` về, ghi lại **Issuer ID** và **Key ID**.
3. Trong Codemagic: **Team settings → Team integrations → Developer Portal → Connect**, đặt tên đúng `KoiLeap ASC key`, dán Issuer ID, Key ID, tải file `.p8` lên.
4. Bấm **Start new build**, chọn workflow **Koi Leap · iOS → TestFlight**. Khoảng 20–30 phút sau, bản app hiện trong TestFlight.

Codemagic có số phút build miễn phí mỗi tháng, xem trên trang của họ.

**Có Mac**

1. Cài Xcode từ App Store và Node.js (bản LTS) từ nodejs.org.
2. Mở Terminal trong thư mục này, chạy: `npm install` rồi `npx cap sync ios` rồi `npx cap open ios`.
3. Trong Xcode: bấm vào **App** ở cột trái → **Signing & Capabilities** → chọn Team là tài khoản của bạn.
4. Cắm iPhone để chạy thử. Muốn gửi lên Apple: **Product → Archive → Distribute App → App Store Connect**.

## Phần 4 · Thử nghiệm (2–4 ngày)

1. Trong **TestFlight**, thêm 10 người có iPhone/iPad. Người ngoài cần Apple duyệt nhanh bản thử, thường trong 1 ngày.
2. Nhờ họ thử: chơi cả 3 chế độ, tạm dừng rồi chơi tiếp, chơi tới 100 điểm để thấy màn mời mua, mua Trọn hành trình (TestFlight không trừ tiền thật), xóa app cài lại rồi bấm **Khôi phục mua hàng**.

## Phần 5 · Nộp duyệt

1. Tải ảnh từ `store/screenshots/iphone-6.9-en` và `store/screenshots/ipad-13-en` lên.
2. Dán chữ, điền **App Privacy** và **App Review Notes** theo `store/STORE.md`.
3. **Pricing and Availability**: Free, bỏ Vietnam, China mainland và 27 nước EU khỏi danh sách quốc gia.
4. Chọn bản build, gắn gói mua trong app vào phiên bản này, bấm **Submit for Review**.

Bị từ chối là chuyện bình thường. Dán nguyên văn lý do cho AI để sửa rồi nộp lại.

## Phần 6 · Sau khi lên store

1. Điền `appStoreUrl` (chỗ #3) trên GitHub. Người mở bản web bằng iPhone/iPad sẽ thấy nút tải app.
2. Mỗi tuần xem 3 số: người quay lại hôm sau, bao nhiêu % người chơi tới 100 điểm, bao nhiêu % trong số đó mua (App Store Connect → Analytics).
3. Muốn ra bản mới: sửa `www/index.html`, đóng gói lại, nộp phiên bản mới.
4. Trước khi khoe rộng ở nước nào, nhờ một người nước đó đọc lại chữ trong game khoảng 15 phút.
