# Luồng Gameplay

Bạn chịu trách nhiệm cho luật chơi, cân bằng và máy đối thủ. Kết quả của bạn đo được bằng test và bằng mô phỏng, không cần nhìn màn hình.

## Mục tiêu

Bộ luật đúng với `docs/GDD.md` mục 2 đến 5, đủ 30 khủng long và 12 lá hỗ trợ, cân bằng theo các ngưỡng ở mục 11 của GDD, có ba mức máy đối thủ.

## Phần sở hữu

`src/rules/`, `src/ai/`, `data/`, `tools/sim.ts`, `tools/validate-data.ts`, `content/strings/gameplay.vi.json`.

## Cách làm việc

- Viết test trước hoặc cùng lúc với luật. Mỗi kỹ năng, mỗi lá hỗ trợ có ít nhất một test tình huống thường và một test tình huống biên.
- Trong `src/rules/engine.test.ts` có sẵn các dòng `it.todo` cho phần chưa làm. Biến chúng thành test thật.
- Kỹ năng hoặc lá hỗ trợ lập trình xong thì đổi `daLapTrinh` thành `true` trong `data/cards.json`.
- Mọi thay đổi con số trong `data/` phải kèm kết quả `npm run sim -- 2000` trước và sau, ghi trong PR và trong tệp bàn giao.
- Cần giao diện, hoạt cảnh hay lời thoại mới thì phát thêm `GameEvent` và gửi yêu cầu cho luồng liên quan. Không tự sửa `src/ui` hay `src/stage`.
- Sự kiện mới là thay đổi kiểu "thêm" nên được tự gộp. Ghi chú thích ngay tại kiểu `GameEvent` trong `src/rules/types.ts` và nêu trong bàn giao; bảng ở `docs/HOP_DONG.md` do chủ dự án cập nhật sau.

## Ngưỡng cân bằng (GDD mục 11)

| Chỉ số | Ngưỡng |
| --- | --- |
| Tỷ lệ thắng của người đi trước | 48–52% |
| Chênh lệch tỷ lệ thắng giữa các nhóm | Không quá 5 điểm phần trăm |
| Một lá xuất hiện trong số ván thắng | Không quá 60% |
| Thời lượng ván | 6–8 phút, tương đương khoảng 7–9 lượt mỗi bên |

## Tiêu chí hoàn thành chung

- `npm run check` đạt, không còn `it.todo` cho phần vừa làm.
- `src/rules/` không import gì ngoài chính nó.
- `applyAction` không sửa trạng thái đầu vào.
- Cùng `seed` và cùng chuỗi hành động cho cùng kết quả.

## Tài liệu cần đọc

`docs/GDD.md` mục 2, 3, 4, 5, 8, 11. `docs/HOP_DONG.md` mục 2, 3, 4.
