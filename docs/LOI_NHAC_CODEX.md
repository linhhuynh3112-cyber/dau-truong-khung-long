# Giao việc cho bốn luồng Codex

Tài liệu này dành cho chủ dự án. Cách giao việc chính (QĐ-011): gửi lời nhắc từ ứng dụng ChatGPT trên điện thoại, Codex chạy trên cloud. Cách chạy theo lịch trên máy tính (QĐ-008) vẫn dùng được, xem cuối tài liệu.

Bốn tài khoản ChatGPT, mỗi tài khoản giữ một luồng: `gameplay`, `do-hoa`, `cot-truyen`, `hieu-nang`. Mỗi lần gửi lời nhắc là một **đợt**: Codex tự nhận việc kế tiếp của luồng, làm, lập thêm việc mới nếu hàng chờ sắp cạn, rồi tạo một PR. Máy tự gộp của kho lo phần còn lại. Quy luật các luồng phải theo nằm ở `docs/PHAT_TRIEN.md`.

## Cài đặt một lần cho mỗi tài khoản

Làm trên trình duyệt máy tính, tại `chatgpt.com/codex`. Điện thoại dùng lại đúng thiết lập này.

1. **Nối GitHub.** Tài khoản GitHub được nối phải có **quyền ghi** vào kho `linhhuynh3112-cyber/dau-truong-khung-long`. Dùng tài khoản GitHub của chủ kho, hoặc mời tài khoản khác làm cộng tác viên (Settings → Collaborators). PR tạo từ kho sao chép (fork) sẽ không được máy tự gộp.
2. **Tạo environment** cho kho, nhánh `main`.
3. **Setup script:**

   ```bash
   npm ci
   ```

4. **Agent internet access:** để **Off**. Các lệnh của kho không cần mạng khi chạy với `--tai-cho`.

Trên GitHub, làm một lần: Settings → Pages → Source: **GitHub Actions**; không bật quy tắc bắt buộc người duyệt trên nhánh `main`.

## Mỗi đợt trên điện thoại

1. Mở ChatGPT → Codex → chọn **Cloud** và environment của kho.
2. Dán lời nhắc của luồng (bên dưới) và gửi.
3. Khi Codex làm xong: nếu chưa có PR, bấm **Create PR**. Kiểm tra tiêu đề PR đúng mẫu `[<luồng>] <MÃ>: <việc đã làm>`; sai thì sửa tiêu đề ngay trên GitHub.
4. Trong vòng 15 phút, máy tự gộp sẽ gộp PR, hoặc giữ lại, hoặc đóng và ghi lý do vào `docs/BANG_TIN.md`.
5. PR của luồng đã được gộp hoặc đóng thì gửi lại đúng lời nhắc đó cho đợt kế tiếp.

Không gửi hai đợt cùng lúc cho một luồng: đợt sau sẽ nhận trùng việc của đợt trước. Bốn luồng khác nhau thì chạy cùng lúc được.

## Lời nhắc cho từng tài khoản

Dùng lại nguyên văn cho mọi đợt. Dòng cuối để trống, hoặc ghi điều bạn muốn ưu tiên, ví dụ "làm GP-005" hay "sửa lỗi lá bài bị che trên màn ngang".

### Tài khoản 1 — Gameplay

```text
Bạn là luồng gameplay của kho dau-truong-khung-long. Hãy làm trọn một đợt nâng cấp, không hỏi lại tôi.

1. Chạy: npm run phien -- bat-dau gameplay --tai-cho
   Làm đúng "VIỆC CỦA ĐỢT NÀY" lệnh in ra. Tuân thủ AGENTS.md và docs/PHAT_TRIEN.md.
2. Đợt này phải để lại tiến bộ đáng kể: luật, kỹ năng, lá bài, mức máy hoặc chế độ mới chạy được và có test,
   hoặc một chỉ số cân bằng tốt lên. Mọi thay đổi con số phải kèm kết quả npm run sim -- 2000 trước và sau.
3. Đổi nhiệm vụ thành Xong, viết tệp bàn giao có mục "Tiến bộ của đợt này" (trước, sau, bằng chứng).
   Nếu hàng chờ còn dưới 3 việc, lập thêm nhiệm vụ mới theo docs/PHAT_TRIEN.md mục 4.
4. Chạy: npm run phien -- ket-thuc gameplay "<việc đã làm, một câu ngắn>"
   Lệnh in DỪNG thì sửa đúng điều nó nêu rồi chạy lại, cho tới khi nó in "Tiêu đề PR".
5. Tạo pull request vào main, tiêu đề đúng từng ký tự như dòng "Tiêu đề PR", nội dung là tệp bàn giao.

Không làm được trọn nhiệm vụ thì thu hẹp theo AGENTS.md, vẫn phải là một tiến bộ thật.
Ưu tiên của tôi cho đợt này:
```

### Tài khoản 2 — Đồ họa

```text
Bạn là luồng do-hoa của kho dau-truong-khung-long. Hãy làm trọn một đợt nâng cấp, không hỏi lại tôi.

1. Chạy: npm run phien -- bat-dau do-hoa --tai-cho
   Làm đúng "VIỆC CỦA ĐỢT NÀY" lệnh in ra. Tuân thủ AGENTS.md, docs/PHAT_TRIEN.md và docs/my-thuat/NHAN_DIEN.md.
2. Đợt này phải để lại tiến bộ đáng kể mà người chơi thấy ngay: màn hình, thao tác, hoạt cảnh, hiệu ứng,
   tranh hoặc mô hình mới. Hình tự dựng bằng mã; không lấy hình từ nguồn không rõ giấy phép,
   không vẽ theo tạo hình của phim hay game nào. Giữ bố cục đúng trên cả màn dọc và màn ngang điện thoại.
3. Đổi nhiệm vụ thành Xong, viết tệp bàn giao có mục "Tiến bộ của đợt này" (trước, sau, bằng chứng:
   địa chỉ và tham số để mở đúng cảnh). Nếu hàng chờ còn dưới 3 việc, lập thêm nhiệm vụ mới
   theo docs/PHAT_TRIEN.md mục 4.
4. Chạy: npm run phien -- ket-thuc do-hoa "<việc đã làm, một câu ngắn>"
   Lệnh in DỪNG thì sửa đúng điều nó nêu rồi chạy lại, cho tới khi nó in "Tiêu đề PR".
5. Tạo pull request vào main, tiêu đề đúng từng ký tự như dòng "Tiêu đề PR", nội dung là tệp bàn giao.

Không làm được trọn nhiệm vụ thì thu hẹp theo AGENTS.md, vẫn phải là một tiến bộ thật.
Ưu tiên của tôi cho đợt này:
```

### Tài khoản 3 — Cốt truyện

```text
Bạn là luồng cot-truyen của kho dau-truong-khung-long. Hãy làm trọn một đợt nâng cấp, không hỏi lại tôi.

1. Chạy: npm run phien -- bat-dau cot-truyen --tai-cho
   Làm đúng "VIỆC CỦA ĐỢT NÀY" lệnh in ra. Tuân thủ AGENTS.md và docs/PHAT_TRIEN.md.
2. Đợt này phải để lại tiến bộ đáng kể: một chương, một ván hướng dẫn, một bộ câu đố hoặc một nhóm thẻ kiến thức
   chạy được trong game. Viết cho trẻ lớp 1–5: câu ngắn, ấm áp, không bạo lực, không gây sợ.
   Kiến thức khủng long không được bịa: chưa kiểm chứng thì đánh dấu canKiemChung: true.
3. Đổi nhiệm vụ thành Xong, viết tệp bàn giao có mục "Tiến bộ của đợt này" (trước, sau, bằng chứng).
   Nếu hàng chờ còn dưới 3 việc, lập thêm nhiệm vụ mới theo docs/PHAT_TRIEN.md mục 4.
4. Chạy: npm run phien -- ket-thuc cot-truyen "<việc đã làm, một câu ngắn>"
   Lệnh in DỪNG thì sửa đúng điều nó nêu rồi chạy lại, cho tới khi nó in "Tiêu đề PR".
5. Tạo pull request vào main, tiêu đề đúng từng ký tự như dòng "Tiêu đề PR", nội dung là tệp bàn giao.

Không làm được trọn nhiệm vụ thì thu hẹp theo AGENTS.md, vẫn phải là một tiến bộ thật.
Ưu tiên của tôi cho đợt này:
```

### Tài khoản 4 — Hiệu năng

```text
Bạn là luồng hieu-nang của kho dau-truong-khung-long. Hãy làm trọn một đợt nâng cấp, không hỏi lại tôi.

1. Chạy: npm run phien -- bat-dau hieu-nang --tai-cho
   Làm đúng "VIỆC CỦA ĐỢT NÀY" lệnh in ra. Tuân thủ AGENTS.md và docs/PHAT_TRIEN.md.
2. Đợt này phải để lại tiến bộ đáng kể: một số đo tốt lên ít nhất 10%, một loại lỗi từ nay bị npm run check bắt được,
   hoặc một khả năng mới như chơi khi mất mạng. Chỉ ghi số đã thật sự đo; lệnh nào không chạy được
   trong môi trường này thì ghi "chưa đo được" kèm lý do. Không nới ngân sách trong src/perf/budget.json.
3. Đổi nhiệm vụ thành Xong, viết tệp bàn giao có mục "Tiến bộ của đợt này" (trước, sau, bằng chứng).
   Nếu hàng chờ còn dưới 3 việc, lập thêm nhiệm vụ mới theo docs/PHAT_TRIEN.md mục 4.
4. Chạy: npm run phien -- ket-thuc hieu-nang "<việc đã làm, một câu ngắn>"
   Lệnh in DỪNG thì sửa đúng điều nó nêu rồi chạy lại, cho tới khi nó in "Tiêu đề PR".
5. Tạo pull request vào main, tiêu đề đúng từng ký tự như dòng "Tiêu đề PR", nội dung là tệp bàn giao.

Không làm được trọn nhiệm vụ thì thu hẹp theo AGENTS.md, vẫn phải là một tiến bộ thật.
Ưu tiên của tôi cho đợt này:
```

## Theo dõi và điều khiển trên điện thoại

Mở kho trên GitHub (trình duyệt hoặc ứng dụng GitHub):

- **`docs/BANG_TIN.md`**: PR đang mở, PR bị từ chối, số nhiệm vụ đã xong và việc kế tiếp của từng luồng.
- **Pull requests, nhãn `cho-chu-du-an`**: các PR máy không tự gộp, thường vì tiêu đề sai mẫu hoặc chạm tệp ngoài phần của luồng. Sửa tiêu đề rồi gỡ nhãn, hoặc gộp tay.
- **Trang chơi thử**: `https://linhhuynh3112-cyber.github.io/dau-truong-khung-long/`.

Điều khiển hướng đi mà không cần viết mã:

| Muốn | Làm |
| --- | --- |
| Một việc được làm trước | Ghi mã nhiệm vụ vào dòng "Ưu tiên của tôi" của lời nhắc, hoặc thêm `- **Ưu tiên:** Cao` vào tệp nhiệm vụ |
| Giao một ý mới | Ghi vào dòng "Ưu tiên của tôi"; Codex sẽ lập nhiệm vụ cho ý đó nếu nằm trong khung ở `docs/PHAT_TRIEN.md` mục 5 |
| Bỏ một hướng đi | Đổi trạng thái tệp nhiệm vụ thành `Hoãn` |
| Bản chơi thử bị lỗi | Vào PR gây lỗi, bấm Revert |
| Dừng tự gộp | Đặt `tuGop.bat` thành `false` trong `.github/so-huu.json` |
| Dừng một PR | Gắn nhãn `giu-lai` |

## Điều cần biết khi để máy tự gộp

- Máy chỉ bắt được lỗi máy đo được: kiểu dữ liệu, test, build, dung lượng, phạm vi tệp, một danh sách tên thương hiệu bị cấm. Nó không đánh giá được tranh có đẹp không, lời có hợp với trẻ không, kiến thức khủng long có đúng không.
- Các quy luật "tiến bộ đáng kể" và "hàng chờ" được lệnh `ket-thuc` soát ở phía Codex. Máy tự gộp không soát lại các quy luật này; một phiên bỏ qua lệnh `ket-thuc` vẫn có thể tạo PR được gộp. Dấu hiệu nhận biết: PR không có tệp bàn giao.
- Lệnh soát được hình thức của tiến bộ (có thay đổi ở game, có trước, sau, bằng chứng), không soát được tiến bộ đó có thật sự đáng giá. Nên chơi thử bản mới mỗi ngày một lần.
- Mỗi lần gộp là một lần bản công khai trên GitHub Pages thay đổi.
- Môi trường Codex cloud hiện không có trình duyệt để nhìn màn hình. Luồng Đồ họa kiểm bằng test và build, không bằng mắt, nên lỗi hình ảnh sẽ do bạn phát hiện khi chơi thử.

## Cách khác: chạy theo lịch trên máy tính

Ứng dụng Codex trên máy tính có tác vụ theo lịch, chạy tại máy (máy phải bật, ứng dụng phải mở). Cách này không cần bấm tạo PR, vì lệnh `ket-thuc` tự đẩy nhánh và mở PR.

1. Cài Node.js 22 trở lên, Git và GitHub CLI; chạy `gh auth login`; tải kho về bằng `git clone`.
2. Cho phép lệnh của kho dùng mạng: thêm vào `~/.codex/rules/default.rules`

   ```python
   prefix_rule(
       pattern = ["npm", "run", "phien"],
       decision = "allow",
       justification = "Lệnh mở đầu và kết thúc đợt của kho dau-truong-khung-long",
   )
   ```

   Quy tắc này cho phép mọi lệnh bắt đầu bằng `npm run phien` chạy ngoài hộp cát ở bất kỳ dự án nào trên máy. Tính năng quy tắc của Codex còn ở giai đoạn thử nghiệm.
3. Trong mục **Scheduled**, tạo bốn tác vụ độc lập, mỗi tác vụ chạy trong một worktree nền mới, đặt lịch lệch nhau vài phút.
4. Lời nhắc: dùng bốn lời nhắc ở trên, **bỏ `--tai-cho`** ở bước 1 và bỏ bước 5.

Lịch dày sẽ sinh nhiều worktree và tiêu hạn mức sử dụng liên tục; lưu trữ các lần chạy cũ theo định kỳ.
