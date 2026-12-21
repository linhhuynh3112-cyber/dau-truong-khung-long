# Sổ quyết định

Mỗi quyết định ảnh hưởng tới nhiều luồng được ghi một mục ở đây. Mục mới thêm ở cuối. Không sửa mục cũ; muốn đổi thì viết mục mới ghi rõ thay cho mục nào.

Chỉ chủ dự án ghi trạng thái "Đã chốt". Luồng AI được thêm mục ở trạng thái "Đề xuất". Các mục "Đang áp dụng" là lựa chọn của bản khung, có hiệu lực cho đến khi chủ dự án chốt hoặc đổi.

---

## QĐ-001 — Nền tảng công nghệ

- **Ngày:** 21/12/2026 · **Trạng thái:** Đang áp dụng, chờ chủ dự án xác nhận
- **Quyết định:** Game chạy trên web bằng TypeScript, Vite, Three.js; triển khai bằng GitHub Pages.
- **Lý do:** Toàn bộ dự án là mã văn bản nên AI viết và sửa được; trẻ chơi thử chỉ cần một đường liên kết. Xem GDD mục 10.

## QĐ-002 — Ngôn ngữ trong kho mã

- **Ngày:** 21/12/2026 · **Trạng thái:** Đang áp dụng, chờ chủ dự án xác nhận
- **Quyết định:** Tài liệu, commit, PR, lời trong game viết tiếng Việt. Tên hàm, biến, thư mục mã viết tiếng Anh. Tên trường và giá trị trong dữ liệu lá bài dùng từ của GDD, viết không dấu (`sucManh`, `san_moi`).
- **Lý do:** Chủ dự án đọc được mọi tài liệu và dữ liệu; mã theo thông lệ chung.

## QĐ-003 — Thư viện chạy trong trình duyệt

- **Ngày:** 21/12/2026 · **Trạng thái:** Đang áp dụng, chờ chủ dự án xác nhận
- **Quyết định:** Chỉ dùng `three`. Thêm thư viện khác cần một mục quyết định mới.
- **Lý do:** Giữ dung lượng tải nhỏ và giảm rủi ro giấy phép.

## QĐ-004 — Con số luật chơi khởi điểm

- **Ngày:** 21/12/2026 · **Trạng thái:** Đề xuất
- **Quyết định:** Bộ bài 20 lá, 6 Trứng, thưởng khắc chế +2, Thức ăn tối đa 5, năm nhóm tương khắc. Giá trị nằm ở `data/config.json`.
- **Lý do:** Theo GDD mục 2 và 12. Đây là giá trị đề xuất, chờ chơi thử với trẻ và kết quả GP-001.

## QĐ-005 — Giấy phép của kho mã

- **Ngày:** 21/12/2026 · **Trạng thái:** Chờ chủ dự án
- **Hiện trạng:** Kho công khai nhưng chưa có tệp `LICENSE`. Khi chưa có giấy phép, người khác xem được mã nhưng không được cấp quyền sử dụng lại.
- **Cần chốt:** Giữ nguyên như vậy, hay chọn một giấy phép cho mã và một giấy phép riêng cho nội dung.

## QĐ-006 — Phạm vi bản đầu tiên

- **Ngày:** 21/12/2026 · **Trạng thái:** Đang áp dụng, chờ chủ dự án xác nhận
- **Quyết định:** Không máy chủ, không tài khoản, không đấu trực tuyến, không thu thập dữ liệu, không quảng cáo, không mua bán trong game.
- **Lý do:** GDD mục 9: giảm rủi ro pháp lý và phù hợp trẻ em.

## QĐ-007 — Tự gộp PR không có người duyệt

- **Ngày:** 21/12/2026 · **Trạng thái:** Đã chốt (theo yêu cầu của chủ dự án)
- **Quyết định:** Bốn luồng chạy theo lịch mỗi giờ. PR nằm trọn trong phần sở hữu của một luồng, không chạm tệp được bảo vệ, và đạt `npm run check` sau khi gộp thử với `main` thì được máy gộp. PR khác chờ chủ dự án. PR xung đột hoặc trượt kiểm tra bị đóng và nhiệm vụ được làm lại từ `main` mới.
- **Tệp được bảo vệ:** danh sách `baoVe` trong `.github/so-huu.json`. Gồm cấu hình CI, `package.json`, máy tự gộp, `AGENTS.md`, tài liệu thiết kế và hợp đồng, tệp nối dây `src/main.ts`, ngân sách hiệu năng.
- **Lý do giữ các tệp này cho người:** chúng quyết định cái gì được chạy, cái gì được kiểm tra và cái gì được gộp. Nếu máy tự gộp thay đổi ở đó, một PR có thể tự nới luật cho chính nó.
- **Rủi ro chấp nhận:** không ai xem tranh, lời thoại, kiến thức trước khi chúng lên bản công khai. Bù lại bằng chơi thử định kỳ và nút hoàn lại.
- **Cách dừng:** `tuGop.bat = false` trong `.github/so-huu.json`.

## QĐ-008 — Cách chạy Codex theo lịch

- **Ngày:** 21/12/2026 · **Trạng thái:** Đã chốt
- **Quyết định:** Dùng tác vụ theo lịch của ứng dụng Codex trên máy tính của chủ dự án, bốn tác vụ cho bốn luồng, mỗi giờ một lần, mỗi tác vụ chạy trong worktree nền riêng. Điện thoại dùng để theo dõi `docs/BANG_TIN.md` và xử lý PR chờ.
- **Hệ quả:** Máy tính phải bật và ứng dụng phải mở thì lịch mới chạy. Phiên làm việc cần mạng cho `git` và `gh`, nên kho gom các bước đó vào lệnh `npm run phien` để chỉ phải cho phép một lệnh chạy ngoài hộp cát.
- **Phương án chưa dùng:** chạy Codex trong GitHub Actions bằng khóa API, không cần máy tính bật nhưng trả tiền theo lượng dùng.

## QĐ-009 — Tranh nền tảng và bộ nhận diện

- **Ngày:** 21/12/2026 · **Trạng thái:** Đã chốt
- **Quyết định:** Bộ tranh lá bài do chủ dự án cung cấp là nền tảng đồ họa của game. Nhận diện: phong cách "hồ sơ loài", tông cam–đen. Chi tiết ở `docs/my-thuat/NHAN_DIEN.md`.
- **Đã dùng:** tranh của 7 loài trong bộ bài và mặt sau lá bài. Tranh của 5 loài chưa có lá được giữ ở `docs/my-thuat/tranh-cho-gan/`.
- **Không dùng:** 5 lá vẽ Indominus Rex, Indoraptor, Blue Raptor, D-Rex, vì đó là sinh vật và cá thể riêng của một loạt phim.
- **Còn thiếu:** tên công cụ tạo tranh và xác nhận điều khoản dùng thương mại, để hoàn tất sổ `public/assets/art/NGUON.md`.

## QĐ-010 — Quy luật phát triển liên tục

- **Ngày:** 21/12/2026 · **Trạng thái:** Đang áp dụng, chờ chủ dự án xác nhận các ngưỡng
- **Quyết định:** Bốn luồng tự nhận việc, tự lập việc kế tiếp theo `docs/PHAT_TRIEN.md`. Mỗi đợt phải có tiến bộ đáng kể và chứng minh được; sau mỗi đợt mỗi luồng còn ít nhất 3 việc nhận được; không có đợt chỉ để lập kế hoạch. Lệnh `npm run phien -- ket-thuc` soát các điều này trước khi có PR.
- **Ngưỡng do người viết quy luật đề xuất, chủ dự án có thể đổi:** hàng chờ tối thiểu 3 việc; cân bằng tiến ít nhất 2 điểm phần trăm; số đo hiệu năng tốt lên ít nhất 10%; năm trục cho mỗi luồng; bảng tiêu chí từng mốc cho từng luồng; mốc M5 Mở rộng.
- **Lệch so với GDD mục 11:** GDD đặt cổng "trẻ chơi thử" giữa các giai đoạn. Theo quy luật này các luồng AI không dừng chờ cổng đó: luồng nào xong phần của mốc hiện tại thì làm tiếp mốc sau. Kết quả chơi thử với trẻ đi vào dự án qua tệp yêu cầu của chủ dự án, với ưu tiên Cao.
- **Giới hạn:** máy tự gộp không soát lại các quy luật này; lệnh chỉ soát được hình thức của tiến bộ.

## QĐ-011 — Giao việc từ điện thoại, Codex chạy trên cloud

- **Ngày:** 21/12/2026 · **Trạng thái:** Đã chốt
- **Quyết định:** Chủ dự án gửi lời nhắc cho bốn tài khoản ChatGPT từ ứng dụng điện thoại; mỗi tài khoản giữ một luồng. Lời nhắc và cách cài đặt ở `docs/LOI_NHAC_CODEX.md`. Cách chạy theo lịch trên máy tính (QĐ-008) còn dùng được.
- **Hệ quả:** lệnh `phien` có chế độ `--tai-cho` cho môi trường cloud: không lấy mã, không đổi nhánh, không đẩy nhánh; Codex cloud tự tạo PR với tiêu đề do lệnh in ra. Mỗi đợt cần chủ dự án gửi lời nhắc, và bấm tạo PR nếu Codex chưa tạo.
