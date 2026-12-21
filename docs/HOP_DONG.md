# Hợp đồng giữa các luồng

Đây là những điểm tiếp giáp mà nhiều luồng cùng dựa vào. Giữ đúng hợp đồng thì bốn luồng làm độc lập được. Mã nguồn là bản chính; tài liệu này giải thích và nêu ai được đổi gì.

## 1. Luồng dữ liệu

```mermaid
flowchart LR
  P[Người chơi, máy đối thủ] -- hành động --> R[Bộ luật src/rules]
  D[data/cards.json + config.json] --> R
  R -- sự kiện --> UI[Giao diện 2D src/ui]
  R -- sự kiện --> ST[Sân khấu 3D src/stage]
  R -- sự kiện --> CT[Cốt truyện src/story]
  C[content/] --> UI
  C --> CT
```

Bộ luật là nơi duy nhất thay đổi trạng thái ván đấu. Mọi lớp khác chỉ gửi `Action` và nhận `GameEvent`.

## 2. Bộ luật (`src/rules/`, chủ: gameplay)

| Hàm | Dùng để |
| --- | --- |
| `createGame(cardFile, config, seed)` | Tạo ván mới. Cùng `seed` cho cùng một ván |
| `applyAction(state, action)` | Thực hiện một hành động, trả `{ state, events }`. Ném `RuleError` nếu sai luật. Không sửa `state` cũ |
| `legalActions(state)` | Liệt kê mọi hành động hợp lệ |
| `previewAttack(state, lane)` | Kết quả nếu tấn công ngay, để giao diện báo trước Thắng, Thua, Hòa, Vỡ Trứng |
| `basePower(unit)` | Sức mạnh đang hiển thị trên bàn |

`Action`: `place` (đặt khủng long), `support` (dùng lá hỗ trợ), `attack` (tấn công theo đường), `endTurn`.

Người chơi 0 là người chơi ở nửa dưới màn hình; người chơi 1 là đối thủ.

## 3. Sự kiện (`GameEvent` trong `src/rules/types.ts`)

| Sự kiện | Khi nào | Trường chính |
| --- | --- | --- |
| `gameStarted` | Bắt đầu ván | `first` |
| `turnStarted` | Đầu mỗi lượt | `player`, `turnNumber`, `food` |
| `cardDrawn` | Rút một lá | `player`, `cardMa` |
| `dinoPlaced` | Khủng long vào ô | `player`, `lane`, `uid`, `cardMa` |
| `supportPlayed` | Dùng lá hỗ trợ | `player`, `cardMa`, `lane`, `targetUid`, `groupMatch` |
| `powerChanged` | Sức mạnh đổi | `uid`, `delta`, `temporary` |
| `foodChanged` | Thức ăn đổi giữa lượt | `player`, `food` |
| `attackStarted` | Bắt đầu đòn tấn công | `player`, `lane`, `attackerUid`, `defenderUid` (null nếu ô trống) |
| `counterTriggered` | Có thưởng khắc chế | `uid`, `bonus` |
| `skillTriggered` | Kỹ năng kích hoạt | `uid`, `skillMa` |
| `combatResolved` | Có kết quả so Sức mạnh | `lane`, `attackerPower`, `defenderPower`, `result` |
| `dinoDefeated` | Khủng long rời bàn | `player`, `lane`, `uid`, `cardMa`, `reason` (`combat` hoặc `replaced`) |
| `eggBroken` | Vỡ Trứng | `player` (bên mất Trứng), `eggsLeft` |
| `eggRestored` | Hồi Trứng | `player`, `eggsLeft` |
| `turnEnded` | Hết lượt | `player` |
| `gameEnded` | Hết ván | `winner` (0, 1 hoặc `draw`) |

Quy tắc cho bên nhận sự kiện:

- Sự kiện đến theo đúng thứ tự xảy ra. Diễn theo thứ tự đó.
- Gặp sự kiện chưa biết thì bỏ qua, không báo lỗi. Nhờ vậy gameplay thêm sự kiện mới mà không làm hỏng luồng khác.
- `uid` là định danh một khủng long trên bàn, duy nhất trong ván. Dùng `uid` để gắn mô hình 3D với khủng long.
- `cardDrawn` của đối thủ có `cardMa`: giao diện không được hiện lá đó cho người chơi.

## 4. Dữ liệu lá bài (`data/cards.json`, chủ: gameplay)

Khuôn nằm ở `DinoCard` và `SupportCard` trong `src/rules/types.ts`.

| Trường | Ai quyết định nội dung | Ghi chú |
| --- | --- | --- |
| `ma` | gameplay | Không bao giờ đổi sau khi đã dùng: mô hình, tranh, truyện đều tham chiếu mã này |
| `gia`, `sucManh`, `nhom`, `kyNang.ma`, `tacDung` | gameplay | Đổi con số phải kèm kết quả `npm run sim` |
| `kyNang.daLapTrinh`, `daLapTrinh` | gameplay | `false` nghĩa là bộ luật chưa xử lý |
| `bietDanh`, `ten`, `kyNang.ten`, `moTa` | cot-truyen đề xuất, gameplay ghi vào | Lời kỹ năng tối đa 20 chữ |
| `boXuong` | do-hoa đề xuất, gameplay ghi vào | Một trong năm bộ xương của GDD mục 6 |
| `moHinh`, `tranh` | do-hoa đề xuất, gameplay ghi vào | Đường dẫn tương đối trong `public/assets/models` và `public/assets/art`; `null` khi chưa có |

`data/config.json` chứa các con số cân chỉnh của GDD mục 2. Chỉ gameplay sửa, kèm kết quả mô phỏng.

## 5. Sân khấu (`Stage` trong `src/stage/stage.ts`, chủ: do-hoa)

| Thành phần | Hợp đồng |
| --- | --- |
| `play(events)` | Diễn lần lượt các sự kiện. Promise xong khi hoạt cảnh cuối kết thúc. Giao diện chờ Promise này rồi mới nhận thao tác tiếp |
| `anchor(player, lane)` | Vị trí một ô theo phần trăm khung bàn đấu, để giao diện đặt nhãn |
| `resize()` | Gọi khi khung đổi kích thước |
| `stats()` | Số lệnh vẽ và số tam giác của khung hình gần nhất, cho đồng hồ hiệu năng |
| `is3D` | `false` khi thiết bị không có WebGL; game vẫn phải chơi được |

Ràng buộc:

- Sân khấu không giữ luật. Nó không biết ai thắng nếu chưa nhận `combatResolved`.
- Với `speed = 0` (tham số `?nhanh=1`), mọi hoạt cảnh kết thúc trong một khung hình. Kiểm thử tự động dựa vào điều này.
- Chỉ vẽ lại khi có chuyển động. Màn hình đứng yên thì không chạy vòng lặp vẽ.
- Mô hình chưa có thì dùng hình khối thay thế; không được làm hỏng ván đấu.

Quy ước tài nguyên 3D:

- Định dạng glTF nhị phân `.glb`, đặt tại `public/assets/models/<ma>.glb`.
- Tên đoạn chuyển động: `xuat_hien`, `dung_cho`, `tan_cong`, `trung_don`, `thang`, `hoa_thach`.
- Mặt trước của mô hình hướng về trục −Z. Gốc tọa độ ở giữa hai chân, trên mặt đất.
- Giới hạn tam giác và dung lượng: `src/perf/budget.json`.

## 6. Cốt truyện và nội dung (`content/`, chủ: cot-truyen)

- `content/strings/`: mọi chữ trên giao diện. Khóa dạng `nhóm.tên`, tham số viết `{ten}`. Mỗi luồng thêm khóa vào `<luồng>.vi.json` của mình; `vi.json` thuộc cot-truyen và nạp sau cùng, nên khóa trùng thì lời trong `vi.json` thắng. Hai tệp theo luồng không được có khóa trùng nhau; `npm run validate` kiểm tra.
- `content/story/chapters/NN-ten.json`: một chương. Khuôn ở `StoryChapter` trong `src/story/loader.ts`.
- `luc` của một cảnh: `truoc_tran`, `sau_tran_thang`, `sau_tran_thua`. Thêm giá trị mới là đổi hợp đồng.
- `theBai` chỉ chứa mã lá có trong `data/cards.json`. `npm run validate` kiểm tra điều này.
- Một câu thoại tối đa 25 chữ. `npm run validate` kiểm tra điều này.
- `content/handbook/<ma>.json`: thẻ kiến thức của một loài (khuôn do cot-truyen đề xuất ở nhiệm vụ CT-004).

## 7. Hiệu năng (`src/perf/`, chủ: hieu-nang)

- `src/perf/budget.json` là ngân sách chung. `npm run budget` và CI kiểm tra sau mỗi lần build.
- Luồng khác vượt ngân sách thì hoặc tối ưu, hoặc gửi yêu cầu cho hieu-nang nêu lý do cần nới.
- Tham số thử nghiệm `?fps=1`, `?nhanh=1`, `?tudong=N`, `?seed=N` là hợp đồng: các luồng không được bỏ.

## 8. Đổi hợp đồng

1. Ưu tiên **thêm**: trường mới tùy chọn, sự kiện mới, khóa mới. Bên nhận cũ vẫn chạy.
2. **Đổi tên, đổi nghĩa, xóa** chỉ làm khi có mục trong `docs/QUYET_DINH.md`.
3. PR đổi tên, đổi nghĩa hoặc xóa có tiêu đề `[hop-dong] [<luồng>] <MÃ>: …`, sửa cùng lúc kiểu dữ liệu và mọi chỗ dùng để `npm run check` vẫn đạt. Máy tự gộp không gộp PR loại này.
4. Nếu chỗ dùng nằm trong phần của luồng khác, PR được phép sửa tối thiểu cho biên dịch được, và phải kèm tệp yêu cầu trong `docs/yeu-cau/` báo cho luồng đó.
5. Chủ dự án gộp tay mọi PR `[hop-dong]` và cập nhật tài liệu này.
6. Thay đổi kiểu "thêm" nằm trọn trong phần của một luồng thì đi như PR thường và được tự gộp. Mã nguồn (`src/rules/types.ts`) là bản chính; các bảng trong tài liệu này có thể chậm hơn mã.
