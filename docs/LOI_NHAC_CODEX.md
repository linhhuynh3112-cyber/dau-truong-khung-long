# Lời nhắc giao việc cho bốn luồng Codex

Tài liệu này dành cho chủ dự án. Sao chép các lời nhắc dưới đây vào Codex.

## Chuẩn bị một lần

1. Kết nối tài khoản GitHub với Codex và cho phép truy cập kho này.
2. Tạo một môi trường đám mây cho kho, lệnh cài đặt (setup script):

   ```bash
   npm ci
   ```

3. Để chế độ truy cập mạng của tác tử ở mức tắt. Kho này không cần mạng trong lúc làm việc; bước cài đặt đã tải đủ thư viện.
4. Trong cài đặt kho trên GitHub: mục Pages, chọn nguồn là GitHub Actions. Nên bật bảo vệ nhánh `main`: bắt buộc qua PR và bắt buộc kiểm tra CI đạt.

Codex tự đọc `AGENTS.md` ở gốc kho trước mỗi nhiệm vụ, nên lời nhắc chỉ cần nói luồng nào và làm gì.

## Lời nhắc khởi động

Mở bốn nhiệm vụ song song, mỗi nhiệm vụ dán một lời nhắc.

### Đồ họa

```text
Bạn thuộc luồng do-hoa của dự án này. Làm đúng trình tự trong AGENTS.md:
đọc docs/luong/do-hoa.md, docs/tien-do/do-hoa.md, tệp bàn giao mới nhất trong
docs/ban-giao/do-hoa/ và các yêu cầu gửi cho do-hoa trong docs/yeu-cau/.
Nhận nhiệm vụ Sẵn sàng có mã nhỏ nhất và làm trọn một nhiệm vụ đó.
Kết thúc bằng: npm run check đạt, cập nhật tiến độ, viết tệp bàn giao, mở PR.
```

### Gameplay

```text
Bạn thuộc luồng gameplay của dự án này. Làm đúng trình tự trong AGENTS.md:
đọc docs/luong/gameplay.md, docs/tien-do/gameplay.md, tệp bàn giao mới nhất trong
docs/ban-giao/gameplay/ và các yêu cầu gửi cho gameplay trong docs/yeu-cau/.
Nhận nhiệm vụ Sẵn sàng có mã nhỏ nhất và làm trọn một nhiệm vụ đó.
Kết thúc bằng: npm run check đạt, cập nhật tiến độ, viết tệp bàn giao, mở PR.
```

### Cốt truyện

```text
Bạn thuộc luồng cot-truyen của dự án này. Làm đúng trình tự trong AGENTS.md:
đọc docs/luong/cot-truyen.md, docs/tien-do/cot-truyen.md, tệp bàn giao mới nhất trong
docs/ban-giao/cot-truyen/ và các yêu cầu gửi cho cot-truyen trong docs/yeu-cau/.
Nhận nhiệm vụ Sẵn sàng có mã nhỏ nhất và làm trọn một nhiệm vụ đó.
Kết thúc bằng: npm run check đạt, cập nhật tiến độ, viết tệp bàn giao, mở PR.
```

### Hiệu năng

```text
Bạn thuộc luồng hieu-nang của dự án này. Làm đúng trình tự trong AGENTS.md:
đọc docs/luong/hieu-nang.md, docs/tien-do/hieu-nang.md, tệp bàn giao mới nhất trong
docs/ban-giao/hieu-nang/ và các yêu cầu gửi cho hieu-nang trong docs/yeu-cau/.
Nhận nhiệm vụ Sẵn sàng có mã nhỏ nhất và làm trọn một nhiệm vụ đó.
Kết thúc bằng: npm run check đạt, cập nhật tiến độ, viết tệp bàn giao, mở PR.
```

## Lời nhắc cho các phiên sau

Dùng lại đúng lời nhắc khởi động: mỗi phiên tự đọc bàn giao và tự nhận nhiệm vụ kế tiếp. Muốn chỉ định nhiệm vụ thì thêm một dòng:

```text
Lần này làm nhiệm vụ GP-004 thay vì nhiệm vụ có mã nhỏ nhất.
```

## Lời nhắc sửa theo nhận xét

```text
Bạn thuộc luồng <tên luồng>. PR số <số> của nhiệm vụ <MÃ> cần sửa: <nhận xét>.
Sửa trên đúng nhánh của PR đó, chạy npm run check, cập nhật tệp bàn giao của nhiệm vụ.
```

## Nhịp làm việc gợi ý cho chủ dự án

1. Mở bốn nhiệm vụ song song bằng bốn lời nhắc.
2. Khi có PR: xem CI, đọc tệp bàn giao trong PR, mở bản xem thử nếu là thay đổi nhìn thấy được.
3. Gộp theo thứ tự ở `docs/QUY_TRINH.md`. PR nào xung đột sau khi gộp PR khác thì yêu cầu luồng đó cập nhật nhánh.
4. Trả lời các câu hỏi trong mục "Cần chủ dự án quyết định" vào `docs/QUYET_DINH.md`.
5. Chơi thử bản trên GitHub Pages, rồi mở đợt kế tiếp.

Nên gộp xong một đợt rồi mới mở đợt mới cho cùng một luồng, để phiên sau đọc được bàn giao của phiên trước.

## Khi một luồng cần mạng

Hai trường hợp có thể cần bật mạng có giới hạn cho riêng một nhiệm vụ:

- Cốt truyện tra cứu dữ kiện khoa học cho thẻ kiến thức (CT-004). Nếu không bật mạng, dữ kiện được đánh dấu cần kiểm chứng và chủ dự án đối chiếu sau.
- Hiệu năng cài trình duyệt cho kiểm thử tự động (HN-001, HN-003), nếu bước cài đặt chưa tải sẵn.
