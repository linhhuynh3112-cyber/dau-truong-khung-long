# Chạy bốn luồng Codex theo lịch mỗi giờ

Tài liệu này dành cho chủ dự án. Cách chạy đã chốt (QĐ-008): tác vụ theo lịch của ứng dụng Codex trên máy tính; điện thoại dùng để theo dõi.

## Ai làm gì

| Phần | Ở đâu | Việc |
| --- | --- | --- |
| Bốn phiên AI mỗi giờ | Ứng dụng Codex trên máy tính | Mỗi phiên làm một nhiệm vụ của một luồng rồi mở PR |
| Gộp PR | GitHub Actions của kho | Tự gộp thử, kiểm tra, gộp hoặc từ chối, 15 phút một lần |
| Theo dõi | Điện thoại hoặc máy tính | Đọc `docs/BANG_TIN.md`, xử lý PR chờ, chơi thử |

Lịch chạy trên máy tính, nên **máy tính phải bật và ứng dụng Codex phải mở** thì các phiên mới chạy. Tắt máy thì lịch dừng; kho không hỏng gì, bật lại là chạy tiếp.

## Cài đặt một lần trên GitHub

1. Settings → Pages → Source: **GitHub Actions**.
2. Không bật quy tắc bắt buộc người duyệt trên nhánh `main`: máy tự gộp cần gộp được mà không có người duyệt.

## Cài đặt một lần trên máy tính

1. Cài Node.js 22 trở lên, Git và GitHub CLI. Đăng nhập GitHub CLI:

   ```bash
   gh auth login
   ```

2. Tải kho về:

   ```bash
   git clone https://github.com/linhhuynh3112-cyber/dau-truong-khung-long
   ```

3. Cho phép đúng một lệnh của kho được dùng mạng. Tạo tệp `~/.codex/rules/default.rules` (thêm vào cuối nếu tệp đã có) với nội dung:

   ```python
   prefix_rule(
       pattern = ["npm", "run", "phien"],
       decision = "allow",
       justification = "Lệnh mở đầu và kết thúc phiên của kho dau-truong-khung-long",
   )
   ```

   Rồi khởi động lại Codex. Lệnh `npm run phien` gom mọi bước cần mạng: lấy `main` mới, cài thư viện, đẩy nhánh, mở PR. Nhờ vậy không phải bật chế độ toàn quyền cho các phiên chạy không người theo dõi. Tính năng quy tắc của Codex còn ở giai đoạn thử nghiệm; nếu cú pháp đổi, xem trang Rules trong tài liệu Codex.

4. Thử bằng tay một lần trước khi đặt lịch: mở kho trong Codex, dán lời nhắc ở mục dưới cho luồng `gameplay`, và xem phiên có chạy được `npm run phien -- bat-dau gameplay` mà không hỏi quyền hay không.

## Tạo bốn tác vụ theo lịch

Trong ứng dụng trên máy tính, mở mục **Scheduled** và tạo bốn tác vụ. Cũng có thể dán yêu cầu sau vào một cuộc trò chuyện với Codex để nó tạo giúp:

```text
Tạo bốn tác vụ theo lịch độc lập cho dự án dau-truong-khung-long, mỗi tác vụ bắt đầu một phiên mới
mỗi lần chạy và chạy trong một worktree nền mới. Lịch: mỗi giờ một lần, lệch nhau 3 phút theo thứ tự
gameplay (phút 00), hieu-nang (phút 03), cot-truyen (phút 06), do-hoa (phút 09).
Lời nhắc của mỗi tác vụ là lời nhắc trong docs/LOI_NHAC_CODEX.md, thay <LUỒNG> bằng tên luồng.
```

Thiết lập của mỗi tác vụ:

| Mục | Giá trị |
| --- | --- |
| Dự án | Thư mục kho vừa tải về |
| Nơi chạy | Worktree nền mới, để bốn phiên không dùng chung thư mục |
| Kiểu | Tác vụ độc lập, mỗi lần chạy là một phiên mới |
| Lịch | Mỗi giờ. Đặt lệch nhau vài phút |
| Lời nhắc | Bên dưới, thay `<LUỒNG>` |

## Lời nhắc

Bốn lời nhắc giống nhau, chỉ khác tên luồng: `gameplay`, `hieu-nang`, `cot-truyen`, `do-hoa`.

```text
Bạn thuộc luồng <LUỒNG> của kho này. Đây là phiên chạy theo lịch, không có người theo dõi.

1. Chạy: npm run phien -- bat-dau <LUỒNG>
   Lệnh lấy main mới, tạo nhánh, cài đặt và in "VIỆC CỦA PHIÊN NÀY". Chỉ làm đúng việc đó.
2. Làm theo AGENTS.md. Chỉ sửa tệp thuộc phần sở hữu của <LUỒNG>.
3. Khi xong: đổi Trạng thái trong tệp nhiệm vụ thành Xong và viết tệp bàn giao theo docs/ban-giao/MAU.md.
4. Chạy: npm run phien -- ket-thuc <LUỒNG> "<việc đã làm, một câu ngắn>"
   Lệnh chạy kiểm tra, commit, đẩy nhánh và mở PR. Nếu lệnh in DỪNG, sửa đúng điều nó nêu rồi chạy lại.
5. Không tự gộp PR. Không sửa nhánh main.

Nếu không hoàn thành được nhiệm vụ: thu hẹp nhiệm vụ theo mục "Kết thúc phiên" trong AGENTS.md.
Nếu vẫn không được: dừng, không mở PR, và nêu lý do trong câu trả lời cuối.
```

Muốn chỉ định nhiệm vụ, chạy một phiên thường với cùng lời nhắc và đổi bước 1 thành `npm run phien -- bat-dau <LUỒNG> GP-004`.

## Theo dõi trên điện thoại

Mở kho trên GitHub (trình duyệt hoặc ứng dụng GitHub):

- **`docs/BANG_TIN.md`**: PR đang mở, PR bị từ chối, số nhiệm vụ đã xong và việc kế tiếp của từng luồng.
- **Pull requests, nhãn `cho-chu-du-an`**: các PR máy không tự gộp. Gộp tay ngay trên điện thoại được.
- **Trang chơi thử**: `https://linhhuynh3112-cyber.github.io/dau-truong-khung-long/`.

Mỗi ngày xem một hai lần là đủ:

- Một nhiệm vụ bị từ chối nhiều lần nghĩa là nó quá lớn hoặc mô tả chưa rõ: sửa tệp nhiệm vụ.
- Luồng nào hết việc sẽ tự lập nhiệm vụ mới; nếu hướng đi không đúng ý, sửa hoặc xóa các tệp nhiệm vụ đó.
- Thấy bản chơi thử lỗi: vào PR gây lỗi, bấm Revert.

## Dọn dẹp và dừng

- Lịch dày với worktree nền sẽ sinh nhiều worktree. Lưu trữ các lần chạy cũ trong mục Scheduled theo định kỳ.
- Dừng các phiên: tạm dừng bốn tác vụ trong mục Scheduled.
- Dừng tự gộp: đặt `tuGop.bat` thành `false` trong `.github/so-huu.json`.
- Dừng một PR: gắn nhãn `giu-lai`.

## Điều cần cân nhắc khi để máy tự gộp

- Máy chỉ bắt được lỗi máy đo được: kiểu dữ liệu, test, build, dung lượng, phạm vi tệp, một danh sách tên thương hiệu bị cấm. Nó không đánh giá được tranh có đẹp không, lời có hợp với trẻ không, kiến thức khủng long có đúng không.
- Mỗi lần gộp là một lần bản công khai trên GitHub Pages thay đổi.
- Bốn phiên mỗi giờ tiêu hạn mức sử dụng Codex liên tục, kể cả khi không ai theo dõi.
- Quy tắc ở bước 3 cho phép mọi lệnh bắt đầu bằng `npm run phien` chạy ngoài hộp cát, ở bất kỳ dự án nào trên máy. Chỉ nên dùng khi các dự án khác trên máy không có lệnh trùng tên.

Nên chạy thử vài giờ có theo dõi trước khi để chạy qua đêm.
