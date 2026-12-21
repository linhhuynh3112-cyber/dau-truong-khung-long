# Quy trình làm việc song song và tự gộp

Bốn luồng AI làm việc theo từng đợt, mỗi đợt mở một PR, và một máy trong GitHub Actions tự gộp PR. Chủ dự án chỉ xử lý các PR bị giữ lại và các quyết định.

Tài liệu này nói về việc gộp và chống xung đột. Việc các luồng tự chọn việc, tự lập việc và bảo đảm mỗi đợt có tiến bộ nằm ở `docs/PHAT_TRIEN.md`. Cách giao việc từ điện thoại nằm ở `docs/LOI_NHAC_CODEX.md`; bảng giờ dưới đây mô tả cách chạy theo lịch trên máy tính.

## Một giờ diễn ra thế nào

| Phút | Việc |
| --- | --- |
| :00 | Bốn phiên Codex bắt đầu từ `main` mới nhất, mỗi phiên nhận một nhiệm vụ của luồng mình |
| khi xong | Mỗi phiên mở một PR vào `main` |
| các phút :07, :22, :37, :52, hoặc ngay khi một phiên gọi | Máy tự gộp chạy: xét, gộp thử, kiểm tra, gộp hoặc từ chối, lần lượt từng PR |
| sau mỗi lần gộp | Bản mới được triển khai lên GitHub Pages; `docs/BANG_TIN.md` được cập nhật |
| :00 giờ sau | Bốn phiên mới bắt đầu từ `main` đã có kết quả giờ trước |

Một phiên chưa xong khi giờ sau bắt đầu thì không sao: phiên mới của cùng luồng sẽ nhận nhiệm vụ khác hoặc trùng nhiệm vụ. Nếu trùng, PR đến sau sẽ xung đột ở tệp nhiệm vụ và bị máy đóng. Để tránh lãng phí, đặt lịch thưa hơn cho luồng nào thường chạy lâu hơn một giờ.

## Năm lớp chống xung đột

1. **Mỗi tệp một chủ.** Bản đồ sở hữu ở `.github/so-huu.json`. Hai luồng không bao giờ được sửa cùng một tệp, nên không thể xung đột khi gộp.
2. **Không còn tệp dùng chung.** Tiến độ tách thành mỗi nhiệm vụ một tệp; lời tiếng Việt tách theo luồng; sổ tài nguyên tách theo thư mục; bàn giao và yêu cầu luôn là tệp mới.
3. **Máy kiểm tra phạm vi.** PR chạm tệp ngoài phần của luồng hoặc tệp được bảo vệ không được tự gộp.
4. **Gộp lần lượt, thử trước khi gộp.** Máy gộp từng PR một. Trước khi gộp, nó ghép PR với `main` hiện tại và chạy `npm run check` trên bản đã ghép. Hai PR riêng thì đạt nhưng ghép lại thì hỏng sẽ bị bắt ở đây.
5. **Bắt đầu từ `main` mới.** Mỗi phiên tạo nhánh từ `origin/main` mới nhất. PR bị xung đột không được sửa tại chỗ mà bị đóng; phiên sau làm lại trên nền mới.

Lớp 1 đến 3 ngăn xung đột về tệp. Lớp 4 ngăn xung đột về nghĩa. Lớp 5 dọn những gì còn sót.

## Máy tự gộp quyết định thế nào

```mermaid
flowchart TD
  A[PR đang mở vào main] --> B{Nháp, từ kho khác,<br/>hoặc có nhãn giu-lai?}
  B -- có --> Z[Bỏ qua]
  B -- không --> C{Tiêu đề đúng mẫu,<br/>không phải hop-dong?}
  C -- không --> H[Nhãn cho-chu-du-an<br/>chờ người]
  C -- có --> D{Chỉ sửa tệp của luồng,<br/>không chạm tệp bảo vệ?}
  D -- không --> H
  D -- có --> E{PR cũ nhất của luồng?}
  E -- không --> W[Chờ lượt sau]
  E -- có --> F[Ghép với main hiện tại]
  F -- xung đột --> X[Đóng PR, ghi lý do<br/>vào BANG_TIN]
  F -- sạch --> G[npm ci và npm run check]
  G -- trượt --> X
  G -- đạt --> M[Gộp kiểu squash,<br/>triển khai Pages]
```

Thứ tự giữa các luồng trong một lượt: gameplay, hieu-nang, cot-truyen, do-hoa. Luồng đứng trước được gộp trước, luồng đứng sau được thử trên nền đã có thay đổi của luồng trước.

## Nhãn trên PR

| Nhãn | Ai gắn | Ý nghĩa |
| --- | --- | --- |
| `cho-chu-du-an` | Máy | PR cần người xem. Gộp tay, hoặc gỡ nhãn để máy xét lại |
| `tu-gop-tu-choi` | Máy | PR đã bị đóng vì xung đột hoặc trượt kiểm tra |
| `giu-lai` | Chủ dự án | Yêu cầu máy không đụng tới PR này |

## Trạng thái nhiệm vụ

Mỗi nhiệm vụ là một tệp `docs/tien-do/<luồng>/<MÃ>.md`.

| Trạng thái | Ý nghĩa |
| --- | --- |
| Sẵn sàng | Chưa làm. Nhận được khi mọi nhiệm vụ ở dòng Phụ thuộc đã Xong và chưa có PR đang mở |
| Xong | PR của nhiệm vụ đã được gộp vào `main` |
| Bị chặn | Chờ chủ dự án quyết định; ghi rõ chờ gì |
| Hoãn | Chủ dự án quyết định chưa làm |

"Đang làm" và "chờ gộp" không ghi trong tệp: chúng được suy ra từ các PR đang mở và hiện trong `docs/BANG_TIN.md`.

## Quy ước

- Nhánh: `<luồng>/<MÃ>-<mô-tả-ngắn>`.
- Tiêu đề PR: `[<luồng>] <MÃ>: <việc đã làm>`. Máy đọc tiêu đề để biết luồng; sai mẫu thì PR bị giữ.
- Commit viết tiếng Việt, mở đầu bằng mã nhiệm vụ.
- Một PR một nhiệm vụ, mục tiêu dưới 400 dòng thay đổi không tính dữ liệu và tài nguyên. PR nhỏ ít khi trượt ở bước gộp thử.

## Yêu cầu liên luồng

Khi cần luồng khác làm gì đó, tạo tệp trong `docs/yeu-cau/` theo mẫu ở `docs/yeu-cau/README.md`. Luồng nhận đọc thư mục này đầu mỗi phiên, tạo tệp nhiệm vụ mới trong phần của mình và ghi mã vào tệp yêu cầu.

## Việc của chủ dự án

- Xem `docs/BANG_TIN.md`: PR nào đang chờ mình, PR nào bị từ chối, mỗi luồng tới đâu.
- Xử lý PR có nhãn `cho-chu-du-an`: gộp tay, yêu cầu sửa, hoặc đóng.
- Trả lời mục "Cần chủ dự án quyết định" trong các tệp bàn giao, ghi vào `docs/QUYET_DINH.md`.
- Chơi thử bản trên GitHub Pages. Thấy bản lỗi thì hoàn lại commit gây lỗi trên GitHub (nút Revert của PR đó).

## Dừng khẩn cấp

- **Dừng tự gộp:** sửa `.github/so-huu.json`, đặt `tuGop.bat` thành `false`. PR vẫn mở, không PR nào được gộp.
- **Dừng một PR:** gắn nhãn `giu-lai`.
- **Dừng các phiên AI:** tắt lịch chạy ở phía Codex.

## Định nghĩa "xong"

1. Đạt tiêu chí ghi trong tệp nhiệm vụ.
2. `npm run check` đạt trên bản đã ghép với `main`.
3. Không sửa tệp ngoài phần sở hữu.
4. Không vi phạm mục an toàn và pháp lý của `AGENTS.md`.
5. Tệp nhiệm vụ ghi Xong và có tệp bàn giao.
6. PR đã được gộp.
