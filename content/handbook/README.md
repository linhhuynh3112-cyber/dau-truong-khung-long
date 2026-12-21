# Sổ tay Khủng long

Mỗi loài một tệp `<ma>.json`, với `ma` trùng mã lá bài trong `data/cards.json`. Khuôn do luồng Cốt truyện chốt ở nhiệm vụ CT-004.

Khuôn đề xuất:

```json
{
  "ma": "bao_chua",
  "thoiKy": "",
  "chieuDaiMet": null,
  "thucAn": "",
  "noiTimThayHoaThach": "",
  "laKhungLongThat": true,
  "dieuThuVi": "",
  "nguon": "",
  "canKiemChung": true
}
```

Quy tắc:

- Không đoán. Không chắc thì để trống và giữ `canKiemChung: true`.
- `nguon` ghi tên tài liệu đã đối chiếu. Chỉ chủ dự án đổi `canKiemChung` thành `false`.
- Nhóm Bay Lượn và Dưới Nước có `laKhungLongThat: false`, và `dieuThuVi` nên giải thích điều đó cho trẻ.
- `dieuThuVi` tối đa 25 chữ.
