# Quy luật phát triển liên tục

Bốn luồng AI tự chọn việc, tự làm, tự lập việc kế tiếp, không chờ người giao từng nhiệm vụ. Tài liệu này là bộ quy luật để việc tự làm đó luôn đi đúng hướng và mỗi đợt đều đáng giá. Lệnh `npm run phien -- ket-thuc` soát các quy luật có ghi **(máy soát)** và in `DỪNG` nếu chưa đạt.

Một **đợt** là một lần làm việc của một luồng: một nhiệm vụ, một PR.

## 1. Đích đến

Mọi việc phải đưa game tới gần mốc kế tiếp. Mốc hiện tại ghi ở `docs/TIEN_DO.md`. Luồng nào xong phần của mình ở mốc hiện tại thì làm tiếp phần của mốc sau, không ngồi chờ luồng khác.

| Mốc | Gameplay | Đồ họa | Cốt truyện | Hiệu năng |
| --- | --- | --- | --- | --- |
| **M1. Luật đủ** | 30 khủng long và 12 lá hỗ trợ đều `daLapTrinh: true`, mỗi lá có test; người đi trước thắng 48–52% | Mọi `GameEvent` đều có phản hồi nhìn thấy được; màn dọc và màn ngang điện thoại không vỡ bố cục | Lời của 42 lá và mọi thông báo đúng bảng thuật ngữ ở GDD mục 7 | Số đo khung hình, dung lượng, thời gian tải được đo tự động; có kiểm thử chạy trọn một ván trên trình duyệt |
| **M2. Bản mẫu chơi được với trẻ** | Ba mức máy; chênh lệch tỷ lệ thắng giữa các nhóm không quá 5 điểm; ván kịch bản cho hướng dẫn | Kéo thả, khung lá bài hoàn chỉnh, phóng to lá bài, các màn hình ở GDD mục 7 | Ba ván hướng dẫn; thẻ kiến thức cho 15 loài | Tự hạ chất lượng trên máy yếu; không rò bộ nhớ qua 20 ván |
| **M3. Lát cắt 3D** | Hai người một máy; chế độ Khủng Long Con | Năm khủng long 3D, mỗi nhóm một con, đủ hoạt cảnh; hiệu ứng cho mọi lá hỗ trợ | Phiêu lưu chương 1 và 2; đố vui sau trận | 30 khung hình mỗi giây với đủ sáu khủng long trên bàn |
| **M4. Bản đầy đủ** | Đủ các chế độ của bản đầu tiên ở GDD mục 8; tiến trình và mở khóa | Đủ tranh cho 42 lá; đủ màn hình; trang trí mở khóa | Thẻ kiến thức cho 30 loài; Phiêu lưu đủ 5 chương; danh sách lồng tiếng | Chơi được khi mất mạng; mọi ngân sách đạt trên bản đầy đủ |
| **M5. Mở rộng** | Bộ bài mở rộng, trận trùm, chế độ mới | Tranh, mô hình, sân đấu cho bộ mở rộng | Vùng mới, chương mới, thẻ kiến thức mới | Giữ ngân sách khi nội dung tăng |

M5 không có điểm kết thúc: xong một bộ mở rộng thì lập bộ kế tiếp theo mục 5.

## 2. Mỗi đợt phải có tiến bộ đáng kể

Một đợt đạt khi có **ít nhất một** kết quả dưới đây, và kết quả đó chứng minh được.

| Luồng | Tính là tiến bộ |
| --- | --- |
| Gameplay | Một nhóm kỹ năng hoặc lá bài mới chạy được và có test · một chỉ số cân bằng tiến ít nhất 2 điểm phần trăm về phía ngưỡng · một mức máy hoặc một chế độ chơi được từ đầu đến cuối |
| Đồ họa | Một màn hình, một thao tác hoặc một loại hoạt cảnh mới mà người chơi thấy ngay · tranh hoặc mô hình mới cho ít nhất ba lá · một lỗi bố cục được sửa trên cả màn dọc và màn ngang |
| Cốt truyện | Một chương, một ván hướng dẫn hoặc một bộ câu đố chạy được trong game · thẻ kiến thức đã kiểm chứng cho ít nhất năm loài · rà xong lời của một màn hình hoặc một nhóm lá bài |
| Hiệu năng | Một số đo tốt lên ít nhất 10% · một loại lỗi từ nay bị `npm run check` hoặc CI bắt được · một khả năng mới: chạy khi mất mạng, tự hạ chất lượng |

**Không tính là tiến bộ:** chỉ sửa tệp nhiệm vụ, bàn giao, yêu cầu **(máy soát)**; đổi tên, sắp xếp lại, sửa chú thích; đổi con số mà không có kết quả mô phỏng trước và sau; viết lại thứ đang chạy tốt mà không số đo nào đổi.

**Cách chứng minh (máy soát):** tệp bàn giao có mục "Tiến bộ của đợt này" với bốn dòng: người chơi được gì, trước, sau, bằng chứng. Bằng chứng là thứ người khác kiểm lại được: tên test, lệnh và kết quả, đường dẫn tệp, tham số địa chỉ để mở đúng cảnh.

Nhiệm vụ quá nhỏ để đạt mức trên thì gộp với nhiệm vụ liền kề thành một nhiệm vụ. Nhiệm vụ quá lớn cho một đợt thì thu hẹp theo `AGENTS.md`: làm trọn một phần chạy được, phần còn lại thành nhiệm vụ mới.

## 3. Hàng chờ không bao giờ cạn

- Sau mỗi đợt, luồng phải còn **ít nhất 3 việc nhận được**: trạng thái Sẵn sàng, phụ thuộc đã xong, chưa có PR **(máy soát)**. Thiếu thì lập thêm ngay trong PR của đợt đó. Không có đợt nào chỉ để lập kế hoạch.
- Hàng chờ trống khi bắt đầu đợt: lập ít nhất 4 nhiệm vụ và làm trọn nhiệm vụ đầu tiên ngay trong đợt.
- Thứ tự làm: ưu tiên Cao trước, rồi theo mã. Chủ dự án đổi thứ tự bằng cách thêm dòng `- **Ưu tiên:** Cao` vào tệp nhiệm vụ.

## 4. Lập nhiệm vụ mới

Lấy việc theo thứ tự nguồn sau, hết nguồn trên mới xuống nguồn dưới:

1. **Yêu cầu** gửi cho luồng trong `docs/yeu-cau/` còn trạng thái Mới. Yêu cầu của chủ dự án và yêu cầu "Chặn việc" đặt `Ưu tiên: Cao`.
2. **Lỗi và chỗ làm tạm** ghi ở mục "Vấn đề đã biết" của các bàn giao gần đây, kể cả của luồng khác nếu nằm trong phần mình sở hữu.
3. **Tiêu chí của mốc hiện tại** ở mục 1 mà chưa có nhiệm vụ nào phủ.
4. **Trục đang bị bỏ quên** (bảng dưới), rồi tới tiêu chí của mốc kế tiếp.

Để phát triển toàn diện, mỗi luồng có năm trục. Hàng chờ phải có việc thuộc **ít nhất hai trục**, và không làm cùng một trục quá hai đợt liên tiếp khi trục khác còn việc.

| Luồng | Trục |
| --- | --- |
| Gameplay | Luật và kỹ năng · Cân bằng · Máy đối thủ · Chế độ chơi · Bộ bài mở rộng |
| Đồ họa | Lá bài và tranh · Sân khấu 3D · Hoạt cảnh và hiệu ứng · Giao diện và thao tác · Trợ năng |
| Cốt truyện | Chương truyện · Hướng dẫn chơi · Sổ tay khủng long · Lời và giọng văn · Âm thanh |
| Hiệu năng | Tốc độ khung hình · Dung lượng và tải · Độ ổn định · Công cụ đo · Máy yếu và ngoại tuyến |

Tệp nhiệm vụ mới viết theo `docs/tien-do/MAU.md` và phải đủ các dòng Mốc, Trục, Người chơi được gì, Tiêu chí xong, Cách chứng minh **(máy soát)**. Mỗi nhiệm vụ:

- vừa một đợt, và khi xong thì đạt mục 2;
- có tiêu chí xong là điều kiểm được bằng lệnh, bằng test hoặc bằng mắt trên một địa chỉ cụ thể;
- chỉ cần sửa tệp của luồng mình. Cần luồng khác thì viết yêu cầu và ghi phụ thuộc.

Khi nhận một yêu cầu, ghi mã nhiệm vụ đã lập vào mục "Phản hồi của luồng nhận" của tệp yêu cầu đó.

## 5. Được tự mở rộng tới đâu

| Tự làm, không cần hỏi | Phải gửi yêu cầu cho chủ dự án và chờ |
| --- | --- |
| Lá bài mới cho loài có thật, chỉ số theo bảng chuẩn ở GDD mục 4 | Đổi cấu trúc luật: số đường, số Trứng, cỡ bộ bài, vòng tương khắc, điều kiện thắng |
| Kỹ năng mới dùng các từ khóa đã có | Nhóm khủng long thứ sáu, loại lá bài mới, từ khóa mới |
| Chương truyện, câu đố, thẻ kiến thức, lời thoại mới | Chế độ chơi chưa có trong GDD mục 8 |
| Hoạt cảnh, hiệu ứng, màn hình đã nêu trong GDD | Mọi thứ liên quan tới mạng, tài khoản, dữ liệu người chơi, tiền |
| Mức máy, công cụ đo, kiểm thử mới | Thư viện mới, đổi hợp đồng giữa các luồng, nới ngân sách |
| Chỉnh con số trong `data/config.json` để cân bằng, kèm kết quả mô phỏng | Bất cứ điều gì chạm mục "An toàn cho trẻ em và pháp lý" của `AGENTS.md` |

Trong lúc chờ chủ dự án trả lời, làm việc khác trong hàng chờ. Không tự coi im lặng là đồng ý.

Chỉnh con số làm game lệch khỏi GDD thì ghi rõ ở mục "Cần chủ dự án quyết định" của bàn giao, để GDD được cập nhật.

## 6. Giữ chất lượng khi không có người duyệt

- Không hạ tiêu chí để nhiệm vụ thành Xong. Không đạt thì thu hẹp nhiệm vụ.
- Không xóa, không làm yếu test, ngân sách hay phép kiểm để PR được qua.
- Không ghi số đo chưa thật sự đo. Lệnh không chạy được trong môi trường thì ghi "chưa đo được" kèm lý do.
- Thứ mình thêm ở đợt trước bị hỏng thì sửa trước khi làm việc mới.
- Điều máy không soát được, bạn tự soát: lời có hợp với trẻ lớp 1–5 không, kiến thức khủng long có nguồn không, hình có giống tạo hình của phim hay game nào không.

## 7. Chủ dự án điều khiển bằng cách nào

| Muốn | Làm |
| --- | --- |
| Một việc được làm trước | Thêm `- **Ưu tiên:** Cao` vào tệp nhiệm vụ, hoặc ghi mã nhiệm vụ trong lời nhắc |
| Giao một ý mới | Viết tệp vào `docs/yeu-cau/` gửi luồng liên quan, hoặc ghi vào dòng "Ưu tiên của tôi" trong lời nhắc |
| Bỏ một hướng đi | Đổi trạng thái nhiệm vụ thành `Hoãn` |
| Sang mốc mới | Sửa bảng mốc ở `docs/TIEN_DO.md` |
| Đổi số việc tối thiểu hoặc các trục | Sửa `phatTrien` trong `.github/so-huu.json` |
