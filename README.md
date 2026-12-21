# Đấu Trường Khủng Long

Game thẻ bài khủng long bằng tiếng Việt cho học sinh tiểu học. Lá bài trên tay là 2D; khi đặt xuống bàn, khủng long 3D bước ra chiến đấu. Năm nhóm khủng long khắc nhau theo một vòng tròn.

**Chơi thử:** https://linhhuynh3112-cyber.github.io/dau-truong-khung-long/

![Bản khung 0.2](docs/anh/ban-khung-0.2.png)

Đây là bản khung 0.2: luật lõi chạy được, 7 lá đã có tranh, hình 3D còn là khối tạm. Tên game là tên tạm.

## Chạy tại máy

Cần Node.js 22 trở lên.

```bash
npm ci
npm run dev      # mở địa chỉ được in ra
npm run check    # kiểm tra kiểu, dữ liệu, test, build, ngân sách dung lượng
```

## Kho này được phát triển thế nào

Bốn luồng AI làm song song, mỗi luồng một mảng: đồ họa, gameplay, cốt truyện, hiệu năng. Các phiên chạy theo lịch, mỗi phiên mở một PR, và một máy trong GitHub Actions tự gộp PR đạt kiểm tra.

| Muốn biết | Đọc |
| --- | --- |
| Game được thiết kế ra sao | [docs/GDD.md](docs/GDD.md) |
| Luật chung cho mọi luồng AI | [AGENTS.md](AGENTS.md) |
| Cách giao việc cho Codex | [docs/LOI_NHAC_CODEX.md](docs/LOI_NHAC_CODEX.md) |
| Quy luật để các luồng tự phát triển liên tục | [docs/PHAT_TRIEN.md](docs/PHAT_TRIEN.md) |
| Mỗi luồng làm gì, được sửa gì | [docs/luong/](docs/luong/) |
| Việc đang tới đâu, PR nào đang chờ | [docs/BANG_TIN.md](docs/BANG_TIN.md) và `npm run tiendo` |
| Phiên trước để lại gì | [docs/ban-giao/](docs/ban-giao/) |
| Các luồng nối với nhau ở đâu | [docs/HOP_DONG.md](docs/HOP_DONG.md), [docs/KIEN_TRUC.md](docs/KIEN_TRUC.md) |
| Tự gộp PR và chống xung đột | [docs/QUY_TRINH.md](docs/QUY_TRINH.md) |
| Vì sao chọn như vậy | [docs/QUYET_DINH.md](docs/QUYET_DINH.md) |

## Trạng thái

| Phần | Hiện có |
| --- | --- |
| Luật chơi | Lõi, 4 trên 11 kỹ năng, 6 trên 12 lá hỗ trợ, 22 test |
| Máy đối thủ | Mức Trứng Non |
| Đồ họa | Bộ nhận diện cam–đen, tranh cho 7 trên 42 lá, mặt sau lá bài, sân khấu 3D hình khối |
| Cốt truyện | Một chương mẫu |
| Hiệu năng | CI, ngân sách dung lượng, đồng hồ khung hình |
| Tự động hóa | Máy tự gộp PR, bảng tin tiến độ |

## Ghi chú pháp lý

- Kho chưa có giấy phép mã nguồn mở. Mọi quyền được bảo lưu cho đến khi chủ dự án chọn giấy phép (xem `docs/QUYET_DINH.md`, QĐ-005).
- Dự án không liên quan tới Jurassic World, Jurassic Park, Yu-Gi-Oh! hay bất kỳ thương hiệu nào. Game chỉ dùng các loài có thật và sáng tạo riêng.
- Game không thu thập dữ liệu người chơi.
