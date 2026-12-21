# Kiến trúc

Luật chơi tách hẳn khỏi hình ảnh. Bộ luật nhận hành động và phát sự kiện; mọi lớp khác đọc sự kiện để diễn lại. Nhờ vậy bốn luồng làm song song mà ít chạm nhau.

```mermaid
flowchart TB
  subgraph GP[Luồng Gameplay]
    DATA[data/cards.json<br/>data/config.json]
    RULES[src/rules<br/>bộ luật thuần logic]
    AI[src/ai<br/>máy đối thủ]
    SIM[tools/sim.ts<br/>máy tự đấu]
  end
  subgraph DH[Luồng Đồ họa]
    UI[src/ui<br/>giao diện 2D]
    STAGE[src/stage<br/>sân khấu 3D]
    ASSET[public/assets<br/>mô hình, tranh]
  end
  subgraph CT[Luồng Cốt truyện]
    CONTENT[content/<br/>lời, truyện, sổ tay]
    STORY[src/story<br/>bộ nạp truyện]
  end
  subgraph HN[Luồng Hiệu năng]
    PERF[src/perf<br/>đo và ngân sách]
    CI[.github/workflows<br/>kiểm tra và triển khai]
  end
  DATA --> RULES
  AI --> RULES
  SIM --> RULES
  UI -- hành động --> RULES
  RULES -- sự kiện --> UI
  RULES -- sự kiện --> STAGE
  RULES -- sự kiện --> STORY
  CONTENT --> UI
  CONTENT --> STORY
  ASSET --> STAGE
  PERF -.đo.-> STAGE
  CI -.kiểm tra.-> RULES
```

## Thư mục

```text
AGENTS.md              Luật chung cho mọi luồng AI (đọc đầu tiên)
data/                  Lá bài và con số cân chỉnh
content/               Lời tiếng Việt, truyện, sổ tay khủng long
public/assets/         Mô hình, tranh, âm thanh và sổ ghi nguồn gốc
src/rules/             Bộ luật: types, engine, deck, counters, rng, test
src/ai/                Máy đối thủ
src/ui/                Giao diện 2D
src/stage/             Sân khấu 3D
src/story/             Bộ nạp và phát truyện
src/perf/              Đồng hồ khung hình, ngân sách
src/main.ts            Nối các phần lại với nhau
tools/                 Mô phỏng, kiểm tra dữ liệu, kiểm tra ngân sách, tổng hợp tiến độ
docs/                  Thiết kế, hợp đồng, quy trình, tiến độ, bàn giao
```

## Một hành động đi qua hệ thống thế nào

1. Người chơi chạm một lá bài rồi chạm một ô. `src/ui/app.ts` tạo `Action` kiểu `place`.
2. `applyAction(state, action)` trong `src/rules/engine.ts` kiểm tra luật, trả trạng thái mới và danh sách `GameEvent`.
3. Giao diện vẽ lại thanh Trứng, Thức ăn, tay bài từ trạng thái mới.
4. `stage.play(events)` diễn lần lượt từng sự kiện: khủng long nảy lên trên ô.
5. Khi hoạt cảnh xong, giao diện nhận thao tác kế tiếp. Nếu tới lượt máy, `src/ai/easy.ts` chọn hành động và quay lại bước 2.

## Ba nguyên tắc giữ cho kiến trúc sạch

- **Một nguồn sự thật cho luật.** Chỉ `src/rules` thay đổi trạng thái ván.
- **Sự kiện đi một chiều.** Lớp trình diễn không gọi ngược vào bộ luật trong lúc diễn.
- **Nội dung là dữ liệu.** Lá bài, lời thoại, con số nằm trong JSON; thêm nội dung không cần sửa mã.
