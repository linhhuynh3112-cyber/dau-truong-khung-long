# AGENTS.md — Đấu Trường Khủng Long

Game thẻ bài khủng long tiếng Việt cho học sinh tiểu học. Chạy trên web: TypeScript, Vite, Three.js, triển khai bằng GitHub Pages.

Bốn luồng AI phát triển song song: `do-hoa`, `gameplay`, `cot-truyen`, `hieu-nang`. **Mỗi đợt làm việc thuộc đúng một luồng và làm đúng một nhiệm vụ.** Lời nhắc giao việc nói bạn thuộc luồng nào. Nếu không nói, dừng lại và hỏi.

PR của bạn được **máy tự gộp**, không có người duyệt từng PR. Vì vậy các quy tắc dưới đây được máy kiểm tra, và PR sai quy tắc sẽ bị giữ lại hoặc bị đóng.

Các luồng **tự phát triển liên tục**: tự nhận việc, tự lập việc kế tiếp, và mỗi đợt phải để lại một tiến bộ đáng kể. Bộ quy luật đầy đủ ở `docs/PHAT_TRIEN.md`; ba điều cốt lõi:

1. **Mỗi đợt một tiến bộ thật.** Người chơi thấy được điều mới, hoặc một số đo tốt lên. PR chỉ sửa giấy tờ, đổi tên, sắp xếp lại thì không đạt.
2. **Chứng minh được.** Tệp bàn giao ghi trước, sau và bằng chứng.
3. **Hàng chờ không cạn.** Sau mỗi đợt, luồng còn ít nhất 3 việc nhận được; thiếu thì lập thêm ngay trong đợt đó.

## Bắt đầu đợt

1. Chạy một lệnh duy nhất:

   ```bash
   npm run phien -- bat-dau <luồng>
   ```

   Lệnh lấy `main` mới nhất, tạo nhánh từ đó, cài đặt thư viện và in **việc của đợt này**, tình trạng hàng chờ, cùng các cảnh báo về PR đang mở hoặc từng bị từ chối. Làm đúng nhiệm vụ nó in ra. Lời nhắc chỉ định nhiệm vụ khác thì thêm mã vào cuối lệnh: `npm run phien -- bat-dau <luồng> GP-004`.
2. **Trên Codex cloud** (việc giao từ ChatGPT trên web hoặc điện thoại), thêm `--tai-cho`:

   ```bash
   npm run phien -- bat-dau <luồng> --tai-cho
   ```

   Môi trường đã lấy sẵn `main` và tự tạo PR, nên lệnh không lấy mã, không đổi nhánh, không cài lại thư viện. Đừng tự tạo nhánh.
3. Đọc, theo thứ tự: tệp nhiệm vụ `docs/tien-do/<luồng>/<MÃ>.md`, `docs/PHAT_TRIEN.md`, `docs/luong/<luồng>.md`, tệp mới nhất trong `docs/ban-giao/<luồng>/`, các tệp gửi cho luồng bạn trong `docs/yeu-cau/`.
4. Đọc `docs/HOP_DONG.md` khi việc chạm vào sự kiện, dữ liệu lá bài hoặc chỗ nối giữa các luồng.

## Lệnh

```bash
npm run phien -- bat-dau <luồng>    # mở đầu đợt: main mới, nhánh, cài đặt, in nhiệm vụ (Codex cloud: thêm --tai-cho)
npm run phien -- ket-thuc <luồng>   # kết thúc đợt: soát quy luật, kiểm tra, commit, đẩy nhánh, mở PR
npm run dev                   # chạy thử tại máy
npm run check                 # kiểm tra kiểu + dữ liệu + test + build + ngân sách
npm run tiendo -- <luồng>     # hàng chờ và việc kế tiếp của một luồng
npm run tiendo                # tổng hợp bốn luồng
npm run sim -- 2000           # máy tự đấu 2.000 ván, in tỷ lệ thắng
```

Tham số địa chỉ khi chạy thử: `?seed=123`, `?fps=1`, `?nhanh=1` (bỏ hoạt cảnh), `?tudong=12` (máy chơi thay người 12 hành động).

## Bản đồ sở hữu

Bạn chỉ được tạo, sửa, xóa tệp trong phần của luồng mình. Bản máy đọc: `.github/so-huu.json`.

| Luồng | Thư mục và tệp sở hữu |
| --- | --- |
| `do-hoa` | `src/stage/`, `src/ui/`, `public/assets/models/`, `public/assets/art/`, `docs/my-thuat/`, `index.html`, `content/strings/do-hoa.vi.json` |
| `gameplay` | `src/rules/`, `src/ai/`, `data/`, `tools/sim.ts`, `tools/validate-data.ts`, `content/strings/gameplay.vi.json` |
| `cot-truyen` | `content/story/`, `content/handbook/`, `content/*.md`, `content/strings/vi.json`, `src/story/`, `public/assets/audio/` |
| `hieu-nang` | `src/perf/` (trừ `budget.json`), `tools/perf/`, `tools/check-budget.mjs`, `vite.config.ts`, `tsconfig.json`, `content/strings/hieu-nang.vi.json` |
| Mọi luồng, chỉ phần của mình | `docs/tien-do/<luồng>/`, `docs/ban-giao/<luồng>/`, tệp trong `docs/yeu-cau/` |

**Tệp được bảo vệ** — PR nào chạm vào sẽ không được tự gộp mà chờ chủ dự án: `.github/`, `AGENTS.md`, `README.md`, `package.json`, `package-lock.json`, `tools/tu-gop/`, `src/main.ts`, `src/data.ts`, `src/i18n.ts`, `src/perf/budget.json`, `docs/luong/`, `docs/tien-do/MAU.md`, `docs/ban-giao/MAU.md`, và các tệp `GDD`, `HOP_DONG`, `PHAT_TRIEN`, `QUY_TRINH`, `QUYET_DINH`, `LOI_NHAC_CODEX`, `KIEN_TRUC`, `TIEN_DO`, `BANG_TIN` trong `docs/`.

Cần thay đổi ở phần của luồng khác thì **không tự sửa**. Viết tệp yêu cầu vào `docs/yeu-cau/` theo `docs/yeu-cau/README.md`, rồi làm tiếp phần không bị chặn.

## Vì sao các luồng không xung đột

Mỗi tệp chỉ có một luồng ghi. Những chỗ từng dùng chung đã được tách:

- **Tiến độ:** mỗi nhiệm vụ một tệp. Không có bảng chung để hai đợt cùng sửa.
- **Lời tiếng Việt:** mỗi luồng thêm khóa vào tệp `content/strings/<luồng>.vi.json` của mình. Chỉ `cot-truyen` sửa `vi.json`; muốn chỉnh câu chữ của luồng khác, `cot-truyen` đặt lại đúng khóa đó trong `vi.json` (tệp này nạp sau cùng nên thắng).
- **Sổ tài nguyên:** mỗi thư mục tài nguyên có `NGUON.md` riêng.
- **Bàn giao và yêu cầu:** luôn là tệp mới, tên có ngày và mã.

Giữ đúng các điều này. Đừng tạo tệp dùng chung mới.

## Luật cứng

1. **Luật chơi chỉ nằm trong `src/rules/`.** Giao diện, sân khấu 3D và cốt truyện gọi `applyAction` rồi đọc `GameEvent`; không tự tính Sức mạnh, không tự quyết thắng thua.
2. **`src/rules/` thuần logic.** Không `import` DOM hay Three.js, không `Math.random`, không `Date.now`. Ngẫu nhiên đi qua `Rng`.
3. **Mọi luật mới có test.** Không xóa, không làm yếu test có sẵn để PR được qua.
4. **Chữ người chơi nhìn thấy là tiếng Việt và nằm trong `content/`.** Lấy qua `t('khóa')`.
5. **Thêm thì được, đổi tên và xóa thì không.** Trường dữ liệu, sự kiện, khóa lời mà luồng khác đang dùng chỉ được thêm mới. Đổi tên, đổi nghĩa, xóa là đổi hợp đồng: xem `docs/HOP_DONG.md` mục 8.
6. **Không thêm thư viện.** `package.json` là tệp được bảo vệ.
7. **Không vượt ngân sách** trong `src/perf/budget.json`.
8. **Không đẩy thẳng vào `main`.** Một đợt, một nhiệm vụ, một nhánh, một PR.
9. **Không hạ chuẩn để qua.** Không sửa tiêu chí xong cho dễ hơn, không ghi số đo chưa thật sự đo, không nới phép kiểm.

## An toàn cho trẻ em và pháp lý

Game nhắm nhãn 00+. Không có người duyệt từng PR, nên bạn là lớp kiểm tra cuối cùng về nội dung:

- Không máu, vết thương, vũ khí, hình ảnh hay âm thanh kinh dị. Khủng long thua thì hóa đá.
- Không dùng tên, logo, nhân vật, tạo hình, nhạc của bất kỳ phim, game, thương hiệu nào. Chỉ dùng loài có thật và sáng tạo riêng của dự án. `npm run validate` quét một số tên bị cấm trong `content/` và `data/`.
- Không thu thập dữ liệu người chơi. Không tài khoản, không quảng cáo, không công cụ theo dõi, không gọi tới máy chủ ngoài.
- Không trò chuyện tự do giữa người chơi. Không mua bán trong game.
- Tài nguyên không do bạn tự tạo trong phiên phải có giấy phép cho phép dùng thương mại, ghi vào `NGUON.md` của thư mục. Không rõ nguồn thì không thêm.
- Kiến thức khoa học về khủng long không được bịa. Dữ kiện chưa kiểm chứng phải đánh dấu `canKiemChung: true`.

## Kết thúc đợt

1. Trong tệp nhiệm vụ, đổi `Trạng thái` thành `Xong`. Thay đổi này nằm trong PR: nhiệm vụ chỉ thành Xong trên `main` khi PR được gộp.
2. Viết tệp bàn giao `docs/ban-giao/<luồng>/<NĂM-THÁNG-NGÀY>-<MÃ>.md` theo `docs/ban-giao/MAU.md`. Mục "Tiến bộ của đợt này" phải đủ bốn dòng: người chơi được gì, trước, sau, bằng chứng.
3. Nếu hàng chờ còn dưới 3 việc nhận được, lập thêm nhiệm vụ theo mục "Giữ hàng chờ" bên dưới.
4. Chạy một lệnh duy nhất:

   ```bash
   npm run phien -- ket-thuc <luồng> "<việc đã làm, một câu ngắn>"
   ```

   Lệnh soát các quy luật ở `docs/PHAT_TRIEN.md`, chạy `npm run check`, commit, đẩy nhánh, mở PR với tiêu đề đúng mẫu và gọi máy tự gộp. Nếu lệnh in `DỪNG`, sửa đúng điều nó nêu rồi chạy lại. Nó cũng báo trước nếu PR sẽ bị giữ vì chạm tệp ngoài phần của luồng.
5. **Trên Codex cloud**, lệnh dừng sau khi commit và in dòng `Tiêu đề PR`. Tạo pull request vào `main` bằng công cụ của môi trường, tiêu đề **đúng từng ký tự** như dòng đó, nội dung là tệp bàn giao. Máy đọc tiêu đề để biết luồng:

   ```text
   [<luồng>] <MÃ>: <việc đã làm>
   ```

   Ví dụ: `[gameplay] GP-002: thêm ba kỹ năng khi xuất hiện`.

Làm chưa xong thì không mở PR dở. Thu hẹp nhiệm vụ: làm trọn một phần chạy được và vẫn là một tiến bộ thật, mô tả phần còn lại thành một tệp nhiệm vụ mới có mã kế tiếp, rồi mở PR cho phần đã xong.

## Máy tự gộp làm gì với PR của bạn

| Tình huống | Kết quả |
| --- | --- |
| Tiêu đề đúng mẫu, chỉ sửa tệp của luồng mình, gộp thử với `main` rồi `npm run check` đạt | Gộp vào `main`, triển khai bản mới |
| Chạm tệp được bảo vệ, tệp của luồng khác, tiêu đề sai mẫu, hoặc có `[hop-dong]` | Gắn nhãn `cho-chu-du-an`, để mở chờ người |
| Xung đột với `main`, hoặc `npm run check` trượt sau khi gộp thử | Đóng PR, ghi lý do vào `docs/BANG_TIN.md`; đợt sau làm lại từ `main` mới |

Máy gộp lần lượt từng PR, mỗi luồng một PR mỗi lượt. `docs/BANG_TIN.md` trên `main` cho biết PR nào đang mở và PR nào bị từ chối; `npm run tiendo -- <luồng>` đã đọc tệp đó giúp bạn.

Nhiệm vụ buộc phải sửa tệp được bảo vệ thì cứ làm, và ghi rõ trong bàn giao rằng PR sẽ chờ chủ dự án.

## Giữ hàng chờ

Không có đợt nào chỉ để lập kế hoạch. Việc mới được lập ngay trong PR của đợt đang làm.

- Khi nào lập: sau đợt này luồng còn dưới 3 việc nhận được. `bat-dau` báo trước điều này; `ket-thuc` in `DỪNG` nếu thiếu.
- Lấy việc từ đâu, theo thứ tự: yêu cầu trong `docs/yeu-cau/`, lỗi ghi trong các bàn giao, tiêu chí chưa đạt của mốc hiện tại, rồi trục phát triển đang bị bỏ quên. Chi tiết ở `docs/PHAT_TRIEN.md` mục 4.
- Viết thế nào: mỗi việc một tệp theo `docs/tien-do/MAU.md`, mã kế tiếp của luồng, vừa một đợt, có tiêu chí xong kiểm được.
- Được mở rộng tới đâu: xem `docs/PHAT_TRIEN.md` mục 5. Ý tưởng vượt khung thì gửi yêu cầu cho chủ dự án và làm việc khác trong lúc chờ.
- Hàng chờ trống khi bắt đầu: lập ít nhất 4 việc, làm trọn việc đầu tiên ngay trong đợt.

Không làm việc ngoài bảng nhiệm vụ: muốn làm điều gì, lập nhiệm vụ cho nó trước.

## Code Review Rules

- Báo lỗi khi PR sửa tệp ngoài phần sở hữu của luồng ghi trong tiêu đề.
- Báo lỗi khi luật chơi xuất hiện ngoài `src/rules/`, hoặc `src/rules/` dùng `Math.random`, `Date.now`, DOM, Three.js.
- Báo lỗi khi PR xóa hoặc làm yếu test, hoặc sửa `src/rules/` mà không có test tương ứng.
- Báo lỗi khi có chuỗi tiếng Việt hiển thị cho người chơi viết cứng trong tệp `.ts`. Ngoại lệ tạm thời: thông báo `RuleError` trong `src/rules/engine.ts` cho đến khi xong GP-007.
- Báo lỗi khi PR đổi tên hoặc xóa trường dữ liệu, sự kiện, khóa lời đang được luồng khác dùng.
- Báo lỗi khi PR thêm tài nguyên mà `NGUON.md` của thư mục không có dòng tương ứng.
- Báo lỗi khi nội dung vi phạm mục "An toàn cho trẻ em và pháp lý".
- Báo lỗi khi PR đánh dấu nhiệm vụ Xong mà thay đổi không đạt tiêu chí xong ghi trong tệp nhiệm vụ, hoặc khi số đo trong bàn giao không khớp với mã.
