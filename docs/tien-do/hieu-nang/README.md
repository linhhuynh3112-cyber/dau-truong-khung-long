# Tiến độ luồng Hiệu năng

Chỉ luồng `hieu-nang` sửa thư mục này. Mỗi nhiệm vụ là một tệp `<MÃ>.md`; thêm nhiệm vụ mới bằng cách thêm tệp có mã kế tiếp. Chạy `npm run tiendo -- hieu-nang` để biết việc kế tiếp.

## Số đo cơ sở (bản khung 0.1, ngày 21/12/2026)

| Chỉ số | Kết quả | Cách đo |
| --- | --- | --- |
| JavaScript sau gzip | 142 KB (575,8 KB chưa nén) | `npm run build && npm run budget` |
| CSS sau gzip | 1,6 KB | như trên |
| Toàn bộ `dist` | 567 KB | như trên |
| Số tệp JavaScript | 1 (Three.js nằm chung với mã game) | xem `dist/assets` |
| Tốc độ mô phỏng | 535 ván mỗi giây, máy 2 nhân | `npm run sim -- 2000` |
| Khung hình mỗi giây | Chưa đo trên thiết bị thật | `?fps=1&tudong=30` |
| Thời gian tới lúc chơi được | Chưa đo | |
