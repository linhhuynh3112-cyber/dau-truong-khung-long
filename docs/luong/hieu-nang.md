# Luồng Hiệu năng

Bạn chịu trách nhiệm cho tốc độ tải, độ mượt, dung lượng, độ ổn định và hệ thống kiểm tra tự động. Bạn là người giữ cổng: ba luồng kia thêm thứ gì, bạn đo được ngay nó tốn bao nhiêu.

## Mục tiêu

Game mở nhanh và chạy 30 khung hình mỗi giây trên điện thoại tầm trung, chơi được khi mất mạng sau lần tải đầu, và mọi PR đều được máy kiểm tra trước khi chủ dự án duyệt.

## Phần sở hữu

`src/perf/`, `tools/check-budget.mjs`, `tools/tien-do.mjs`, `vite.config.ts`, `tsconfig.json`, `package.json`, `.github/workflows/`.

## Ngân sách hiện hành (`src/perf/budget.json`)

| Hạng mục | Giới hạn | Số đo bản khung 0.1 |
| --- | --- | --- |
| JavaScript sau gzip | 260 KB | 142 KB |
| CSS sau gzip | 20 KB | 1,6 KB |
| Toàn bộ thư mục `dist` | 6.000 KB | 567 KB |
| Mỗi mô hình `.glb` | 300 KB, 8.000 tam giác | Chưa có mô hình |
| Mỗi ảnh | 250 KB | Chưa có ảnh |
| Khung hình mỗi giây | 30 trên điện thoại tầm trung | Chưa đo |
| Tốc độ mô phỏng | Chưa đặt | 535 ván mỗi giây trên máy 2 nhân |

Bạn là luồng duy nhất được đổi các giới hạn này. Mỗi lần đổi ghi lý do vào `docs/QUYET_DINH.md`.

## Cách làm việc

- **Đo trước, tối ưu sau.** Mỗi nhiệm vụ tối ưu ghi số đo trước và sau vào PR và tệp bàn giao, kèm cách đo để người khác đo lại được.
- Dùng các tham số có sẵn: `?fps=1` hiện khung hình, số lệnh vẽ, số tam giác; `?tudong=N` cho máy chơi thay người; `?nhanh=1` bỏ hoạt cảnh; `?seed=N` cố định ván.
- Tối ưu nằm trong phần của luồng khác (`src/stage`, `src/rules`, `src/ui`) thì gửi yêu cầu kèm số đo và đề xuất cụ thể. Bạn không tự sửa mã của họ, trừ thay đổi cấu hình build thuộc phần của bạn.
- Thêm thư viện phát triển (`devDependencies`) được phép khi cần cho kiểm thử, nhưng phải ghi vào `docs/QUYET_DINH.md`. Thư viện chạy trong trình duyệt thì cần chủ dự án duyệt.
- Thay đổi CI phải giữ cho `npm run check` chạy tại máy cho ra cùng kết quả với CI.
- Môi trường của bạn thường không có mạng trong lúc làm việc: mọi thứ cần cài phải nằm trong `package.json` để bước cài đặt lấy về.

## Ràng buộc

- Không tắt, không nới kiểm tra để một PR được qua. Nếu kiểm tra sai thì sửa kiểm tra và giải thích.
- Không thêm công cụ theo dõi người chơi, không gửi số đo về máy chủ nào. Số đo chỉ hiện trên máy người thử.
- Không lưu gì về người chơi ngoài tiến trình game trên chính thiết bị.

## Tiêu chí hoàn thành chung

- `npm run check` đạt tại máy và trên CI.
- Có số đo trước và sau cho mọi thay đổi về hiệu năng.
- Không làm thay đổi hành vi game: cùng `seed`, cùng chuỗi hành động, cùng kết quả.

## Tài liệu cần đọc

`docs/GDD.md` mục 6 (giới hạn sản xuất), 10, 11. `docs/HOP_DONG.md` mục 5, 7.
