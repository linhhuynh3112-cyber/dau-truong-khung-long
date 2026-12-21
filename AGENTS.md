# AGENTS.md — Đấu Trường Khủng Long

Game thẻ bài khủng long tiếng Việt cho học sinh tiểu học. Chạy trên web: TypeScript, Vite, Three.js, triển khai bằng GitHub Pages.

Bốn luồng AI phát triển song song: `do-hoa`, `gameplay`, `cot-truyen`, `hieu-nang`. **Mỗi phiên làm việc thuộc đúng một luồng.** Lời nhắc giao việc sẽ nói bạn thuộc luồng nào. Nếu không nói, dừng lại và hỏi.

## Trước khi viết dòng mã đầu tiên

Đọc theo đúng thứ tự này:

1. `docs/luong/<luồng>.md` — phạm vi, thư mục được sửa, tiêu chí hoàn thành.
2. `docs/tien-do/<luồng>.md` — bảng nhiệm vụ và trạng thái.
3. Tệp mới nhất trong `docs/ban-giao/<luồng>/` — phiên trước để lại gì.
4. `docs/yeu-cau/` — yêu cầu các luồng khác gửi cho luồng bạn.
5. `docs/HOP_DONG.md` khi việc của bạn chạm vào sự kiện, dữ liệu lá bài hoặc giao diện giữa các luồng.

Sau đó nhận nhiệm vụ có trạng thái **Sẵn sàng** và mã số nhỏ nhất, trừ khi lời nhắc chỉ định nhiệm vụ khác. Mỗi phiên làm một nhiệm vụ.

## Lệnh

```bash
npm ci               # cài đặt
npm run dev          # chạy thử tại máy
npm run check        # kiểm tra kiểu + dữ liệu + test + build + ngân sách. PHẢI ĐẠT trước khi mở PR
npm run test         # chỉ chạy test
npm run validate     # chỉ kiểm tra data/ và content/
npm run sim -- 2000  # máy tự đấu 2.000 ván, in tỷ lệ thắng
npm run tiendo       # in tổng hợp tiến độ bốn luồng
```

Tham số địa chỉ khi chạy thử: `?seed=123` (chơi lại đúng một ván), `?fps=1` (đồng hồ khung hình), `?nhanh=1` (bỏ hoạt cảnh), `?tudong=12` (máy chơi thay người 12 hành động).

## Bản đồ sở hữu

Bạn chỉ được tạo, sửa, xóa tệp trong phần của luồng mình.

| Luồng | Thư mục và tệp sở hữu |
| --- | --- |
| `do-hoa` | `src/stage/`, `src/ui/`, `public/assets/models/`, `public/assets/art/`, `docs/my-thuat/`, `index.html` |
| `gameplay` | `src/rules/`, `src/ai/`, `data/`, `tools/sim.ts`, `tools/validate-data.ts` |
| `cot-truyen` | `content/`, `src/story/`, `public/assets/audio/` |
| `hieu-nang` | `src/perf/`, `tools/check-budget.mjs`, `tools/tien-do.mjs`, `vite.config.ts`, `tsconfig.json`, `package.json`, `.github/workflows/` |
| Mọi luồng, chỉ phần của mình | `docs/tien-do/<luồng>.md`, `docs/ban-giao/<luồng>/`, tệp mới trong `docs/yeu-cau/` |
| Chủ dự án | `AGENTS.md`, `README.md`, `docs/GDD.md`, `docs/HOP_DONG.md`, `docs/QUY_TRINH.md`, `docs/QUYET_DINH.md`, `docs/TIEN_DO.md`, `docs/luong/`, `src/main.ts`, `src/data.ts`, `src/i18n.ts` |

Hai ngoại lệ:

- `content/strings/vi.json`: luồng nào cũng được **thêm khóa mới**. Chỉ `cot-truyen` được sửa lời của khóa đã có.
- `public/assets/NGUON_TAI_NGUYEN.md`: luồng nào thêm tài nguyên thì thêm một dòng cho tài nguyên đó.

Cần thay đổi ở phần của luồng khác thì **không tự sửa**. Viết một tệp yêu cầu vào `docs/yeu-cau/` theo `docs/yeu-cau/README.md`, rồi làm tiếp phần không bị chặn.

## Luật cứng

1. **Luật chơi chỉ nằm trong `src/rules/`.** Giao diện, sân khấu 3D và cốt truyện gọi `applyAction` rồi đọc `GameEvent`; không tự tính Sức mạnh, không tự quyết thắng thua.
2. **`src/rules/` thuần logic.** Không `import` DOM hay Three.js, không `Math.random`, không `Date.now`. Ngẫu nhiên đi qua `Rng`.
3. **Mọi luật mới có test.** Sửa `src/rules/` mà không thêm hoặc sửa test trong `src/rules/*.test.ts` thì chưa xong.
4. **Chữ người chơi nhìn thấy là tiếng Việt và nằm trong `content/`.** Không viết cứng trong tệp `.ts`. Lấy qua `t('khóa')`.
5. **Không đổi hợp đồng một mình.** `src/rules/types.ts`, khuôn `data/cards.json`, giao diện `Stage`, khuôn chương truyện chỉ đổi theo mục "Đổi hợp đồng" của `docs/HOP_DONG.md`.
6. **Không thêm thư viện chạy trong trình duyệt** khi chưa có quyết định trong `docs/QUYET_DINH.md`. Hiện chỉ có `three`.
7. **Không vượt ngân sách** trong `src/perf/budget.json`. Chỉ `hieu-nang` được nới, kèm lý do.
8. **Không đẩy thẳng vào `main`.** Một nhiệm vụ, một nhánh, một PR nhỏ. Quy ước ở `docs/QUY_TRINH.md`.

## An toàn cho trẻ em và pháp lý

Game nhắm nhãn 00+. Các điều sau áp dụng cho mã, tranh, mô hình, lời thoại:

- Không máu, vết thương, vũ khí, hình ảnh hay âm thanh kinh dị. Khủng long thua thì hóa đá.
- Không dùng tên, logo, nhân vật, tạo hình, nhạc của Jurassic World, Jurassic Park, Yu-Gi-Oh!, Pokémon hay bất kỳ thương hiệu nào. Chỉ dùng loài có thật và sáng tạo riêng của dự án.
- Không thu thập dữ liệu người chơi. Không tài khoản, không quảng cáo, không công cụ theo dõi, không gọi tới máy chủ ngoài.
- Không trò chuyện tự do giữa người chơi. Không mua bán trong game.
- Mọi tài nguyên không do bạn tự tạo trong phiên phải có giấy phép cho phép dùng thương mại, ghi vào `public/assets/NGUON_TAI_NGUYEN.md`. Không rõ nguồn thì không thêm.
- Kiến thức khoa học về khủng long không được bịa. Dữ kiện chưa kiểm chứng phải đánh dấu `canKiemChung: true`.

## Khi kết thúc phiên

1. `npm run check` đạt.
2. Cập nhật dòng nhiệm vụ trong `docs/tien-do/<luồng>.md`.
3. Viết tệp bàn giao `docs/ban-giao/<luồng>/<NĂM-THÁNG-NGÀY>-<MÃ>.md` theo `docs/ban-giao/MAU.md`.
4. Mở PR theo mẫu, tiêu đề `[<luồng>] <MÃ>: <việc đã làm>`.

Làm chưa xong vẫn phải làm bước 2 và 3: ghi rõ đã tới đâu, còn gì, vướng gì.

## Code Review Rules

- Báo lỗi khi PR sửa tệp ngoài phần sở hữu của luồng ghi trong tiêu đề PR.
- Báo lỗi khi luật chơi xuất hiện ngoài `src/rules/`, hoặc `src/rules/` dùng `Math.random`, `Date.now`, DOM, Three.js.
- Báo lỗi khi PR sửa `src/rules/` mà không có thay đổi test tương ứng.
- Báo lỗi khi có chuỗi tiếng Việt hiển thị cho người chơi viết cứng trong tệp `.ts`. Ngoại lệ tạm thời: thông báo `RuleError` trong `src/rules/engine.ts` cho đến khi xong nhiệm vụ GP-007.
- Báo lỗi khi PR thêm tài nguyên vào `public/assets/` mà `NGUON_TAI_NGUYEN.md` không có dòng tương ứng.
- Báo lỗi khi PR thiếu cập nhật `docs/tien-do/` hoặc thiếu tệp bàn giao.
- Báo lỗi khi nội dung vi phạm mục "An toàn cho trẻ em và pháp lý".
