# Giao việc cho bốn luồng Codex theo lịch mỗi giờ

Tài liệu này dành cho chủ dự án.

## Phần kho mã đã lo

- Máy tự gộp (`.github/workflows/tu-gop.yml`) xét và gộp PR, không cần ai bấm.
- `npm run tiendo -- <luồng>` cho mỗi phiên biết phải làm nhiệm vụ nào.
- `docs/BANG_TIN.md` cho biết PR nào đang mở, PR nào bị từ chối, mỗi luồng tới đâu.

Phần còn lại là đặt lịch ở phía Codex để mỗi giờ có bốn phiên chạy và mỗi phiên tự mở PR.

## Cài đặt kho một lần

1. Settings → Pages → Source: **GitHub Actions**.
2. Không bật quy tắc bắt buộc người duyệt trên nhánh `main`: máy tự gộp cần gộp được mà không có người duyệt.

## Hai cách chạy Codex theo lịch

### Cách A — Tác vụ theo lịch trong ứng dụng Codex trên máy tính

Dùng gói ChatGPT sẵn có. Tác vụ chạy trên máy tính của anh/chị, nên máy phải bật và ứng dụng phải mở.

1. Tải kho về máy một lần: `git clone https://github.com/linhhuynh3112-cyber/dau-truong-khung-long`.
2. Cài GitHub CLI và đăng nhập (`gh auth login`) để phiên làm việc đẩy nhánh và mở PR được.
3. Trong ứng dụng, tạo bốn tác vụ theo lịch, mỗi tác vụ:
   - dự án: thư mục kho vừa tải;
   - nơi chạy: **worktree nền mới**, để bốn phiên không dùng chung thư mục;
   - lịch: mỗi giờ. Nên đặt lệch nhau vài phút: gameplay :00, hiệu năng :03, cốt truyện :06, đồ họa :09;
   - quyền: cho phép dùng mạng với `git` và `gh`, vì phiên phải đẩy nhánh và mở PR;
   - lời nhắc: lấy ở mục dưới.

### Cách B — Chạy Codex ngay trong GitHub Actions

Không cần máy tính bật. Cần một khóa API của OpenAI lưu trong mục Secrets của kho, và trả tiền theo lượng dùng. Kho chưa có quy trình này; nếu chọn cách B thì cần thêm một tệp quy trình chạy `openai/codex-action` theo lịch cho bốn luồng.

## Lời nhắc cho tác vụ theo lịch

Bốn lời nhắc giống nhau, chỉ khác tên luồng. Thay `<LUỒNG>` bằng `gameplay`, `hieu-nang`, `cot-truyen` hoặc `do-hoa`.

```text
Bạn thuộc luồng <LUỒNG> của kho này. Đây là phiên chạy theo lịch, không có người theo dõi.

1. Chạy: git fetch origin
2. Chạy: npm ci && npm run tiendo -- <LUỒNG>
   Lệnh in ra "VIỆC KẾ TIẾP: <MÃ> — <tên>". Đó là nhiệm vụ duy nhất của phiên này.
   Nếu lệnh báo không có nhiệm vụ nào nhận được, làm theo mục "Khi hết việc" trong AGENTS.md.
3. Tạo nhánh từ main mới nhất: git switch -c <LUỒNG>/<MÃ>-<mô-tả-ngắn> origin/main
4. Làm theo AGENTS.md: đọc tệp nhiệm vụ, docs/luong/<LUỒNG>.md, tệp bàn giao mới nhất
   trong docs/ban-giao/<LUỒNG>/, và các yêu cầu gửi cho <LUỒNG> trong docs/yeu-cau/.
5. Chỉ sửa tệp thuộc phần sở hữu của <LUỒNG>. Không sửa tệp được bảo vệ trừ khi nhiệm vụ buộc phải sửa.
6. Khi xong: npm run check phải đạt; đổi Trạng thái trong tệp nhiệm vụ thành Xong;
   viết tệp bàn giao theo docs/ban-giao/MAU.md.
7. Commit, đẩy nhánh, và mở PR vào main với tiêu đề đúng mẫu:
   [<LUỒNG>] <MÃ>: <việc đã làm>
   Dùng: gh pr create --base main --title "..." --body-file <tệp bàn giao>
8. Không tự gộp PR. Gọi máy tự gộp của kho: gh workflow run tu-gop.yml --ref main
   Nếu lệnh này không chạy được thì bỏ qua: máy tự chạy 15 phút một lần.

Nếu không hoàn thành được nhiệm vụ trong phiên này: không mở PR dở. Thu hẹp nhiệm vụ theo mục
"Kết thúc phiên" trong AGENTS.md, hoặc dừng mà không mở PR.
```

## Chỉ định nhiệm vụ bằng tay

Chạy một phiên thường với cùng lời nhắc và thêm một dòng:

```text
Lần này làm nhiệm vụ GP-004 thay vì nhiệm vụ mà npm run tiendo in ra.
```

## Việc còn lại của chủ dự án

Mở `docs/BANG_TIN.md` trên GitHub, mỗi ngày một hai lần là đủ:

- Mục **PR đang mở**, dòng "Chờ chủ dự án": xem và gộp tay, hoặc đóng.
- Mục **Bị từ chối gần đây**: nếu một nhiệm vụ bị từ chối nhiều lần, nhiệm vụ đó quá lớn hoặc mô tả chưa rõ; sửa tệp nhiệm vụ.
- Mục **Tiến độ**: luồng nào hết việc thì thêm nhiệm vụ hoặc tắt lịch của luồng đó.

Chơi thử bản trên GitHub Pages sau mỗi đợt. Cách dừng khẩn cấp nằm ở cuối `docs/QUY_TRINH.md`.

## Điều cần cân nhắc khi để máy tự gộp

- Máy chỉ bắt được lỗi máy đo được: kiểu dữ liệu, test, build, dung lượng, phạm vi tệp, một danh sách tên thương hiệu bị cấm. Nó không đánh giá được tranh có đẹp không, lời có hợp với trẻ không, kiến thức khủng long có đúng không.
- Mỗi lần gộp là một lần bản công khai trên GitHub Pages thay đổi.
- Bốn phiên mỗi giờ tiêu hạn mức sử dụng Codex liên tục, kể cả khi anh/chị không theo dõi.

Vì vậy nên chạy thử vài giờ có theo dõi trước khi để chạy qua đêm.
