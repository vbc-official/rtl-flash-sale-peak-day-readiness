# Chuẩn bị kho vận và nhân lực cho chiến dịch Flash Sale / Ngày đôi siêu sale

> **Nhóm chuyên môn:** Bán lẻ, POS, Kho vận & Chuỗi cung ứng | **Kho độc lập:** `vbc-official/rtl-flash-sale-peak-day-readiness` | **Giấy phép:** MIT

Lập kế hoạch tổng thể (War-room Plan) cho các đợt cao điểm bán hàng (Ngày đôi 9.9, 11.11, 12.12, Black Friday, Tết) từ dự báo sản lượng, chuẩn bị hàng đóng sẵn (Pre-pack), bố trí nhân sự thời vụ đến kịch bản xử lý nghẽn vận chuyển.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chuẩn bị kho vận và nhân lực cho chiến dịch Flash Sale / Ngày đôi siêu sale** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Chuẩn bị bước vào các chiến dịch Mega Sale, Ngày đôi sàn TMĐT, Livestream lớn khiến lượng đơn tăng gấp 3-10 lần ngày thường.
- Các đợt sale trước kho bị quá tải, tồn đơn không kịp bàn giao (quá hạn DTS) bị sàn phạt điểm và khách hủy đơn hàng loạt.
- Cần phối hợp nhịp nhàng giữa Marketing (chốt deal), Mua hàng (đủ hàng), Kho vận (xử lý đơn) và Đối tác vận chuyển (lấy hàng).

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `rtl-flash-sale-peak-day-readiness` để thực hiện: Chuẩn bị kho vận và nhân lực cho chiến dịch Flash Sale / Ngày đôi siêu sale."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chuẩn bị kho vận và nhân lực cho chiến dịch Flash Sale / Ngày đôi siêu sale."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chuẩn bị kho vận và nhân lực cho chiến dịch Flash Sale / Ngày đôi siêu sale."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Quy định về Thời gian chuẩn bị hàng (DTS) và Giới hạn đơn hàng (Order Limit) trong các ngày chiến dịch của Shopee, TikTok Shop, Lazada.
- Bộ luật Lao động 2019 về thời giờ làm việc, làm thêm giờ và hợp đồng lao động thời vụ/khoán việc cho nhân sự tăng cường.
- Nguyên tắc Quản trị Năng lực (Capacity Planning) và Kế hoạch dự phòng (Contingency Plan) trong vận hành chuỗi cung ứng.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Dự báo sản lượng chiến dịch** | Số lượng đơn hàng dự kiến theo ngày (D-Day, D+1, D+2) và Top SKU chạy Flash Sale/Livestream. |
| **Năng lực xử lý hiện tại** | Số đơn tối đa 1 nhân viên xử lý được/giờ, số bàn đóng gói, số máy in nhiệt và công suất xe tải của hãng VC. |
| **Tồn kho & Hàng đang về** | Tồn kho thực tế của các SKU chạy chương trình và lịch nhập hàng bổ sung trước ngày G. |
| **Ngân sách nhân sự & Vật tư** | Kế hoạch thuê nhân sự thời vụ (Part-time), tăng ca và dự trữ vật tư đóng gói cho cả đợt sale. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Dự báo sản lượng chiến dịch": "<Số lượng đơn hàng dự kiến theo ngày (D-Day, D+1,>",
  "Năng lực xử lý hiện tại": "<Số đơn tối đa 1 nhân viên xử lý được/giờ, số bàn>",
  "Tồn kho & Hàng đang về": "<Tồn kho thực tế của các SKU chạy chương trình và>",
  "Ngân sách nhân sự & Vật tư": "<Kế hoạch thuê nhân sự thời vụ (Part-time), tăng >"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: T-14 ngày: Chốt danh mục Sale, dự báo đơn và kiểm tra tồn kho
  - Họp liên phòng ban (Marketing - Kinh doanh - Kho) chốt danh sách SKU Flash Sale, giá bán, Combo và số lượng đơn dự kiến.
  - Kiểm tra tồn kho thực tế và đôn đốc NCC giao đủ hàng về kho chậm nhất trước T-3 ngày; kiểm kê nhanh lại các mã chủ lực để tránh sai lệch tồn.

### Bước 2: T-7 ngày: Chuẩn bị vật tư, thiết bị và nhân sự tăng cường
  - Nhập đủ 120% nhu cầu vật tư đóng gói (hộp, túi, băng keo, giấy in nhiệt) đề phòng vượt dự báo.
  - Tuyển dụng và đào tạo trước nhân sự thời vụ (Part-time) về cách đọc phiếu, đóng gói; bảo trì máy in nhiệt, máy quét và dự phòng đường truyền internet 4G/5G.

### Bước 3: T-2 ngày: Đóng gói trước (Pre-pack) và điều chỉnh mặt bằng kho
  - Đóng gói sẵn (Pre-pack) 50-70% sản lượng dự kiến cho các SKU/Combo bán chạy đơn lẻ (chỉ chừa mặt dán vận đơn).
  - Tạm dời các kệ hàng bán chậm để mở rộng khu vực tập kết gói hàng chờ bàn giao (Staging Area) và lắp thêm bàn đóng gói dã chiến.

### Bước 4: Ngày D-Day & D+1: Vận hành theo ca kíp và làn ưu tiên (Fast-track)
  - Tách riêng làn xử lý: Làn 1 (Đơn Pre-pack/1 món -> in bill, dán và xuất ngay), Làn 2 (Đơn nhiều món -> gom theo Batch Picking).
  - Phân công trưởng ca theo dõi tiến độ mỗi 2 giờ, ưu tiên xử lý các đơn sắp chạm ngưỡng quá hạn DTS của sàn TMĐT trước.

### Bước 5: Phối hợp lấy hàng với ĐVVC và tổng kết sau chiến dịch (Post-mortem)
  - Thông báo trước sản lượng cho bưu cục/AM của GHN, SPX, GHTK, VTP để họ điều xe tải lớn lấy hàng 2-3 chuyến/ngày (hoặc tự chở ra hub nếu quá tải).
  - Sau khi xả hết đơn tồn (Backlog), tổ chức họp tổng kết (Post-mortem) đo lường tỷ lệ đúng hạn DTS, tỷ lệ sai sót và rút kinh nghiệm.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tính số nhân sự cần thiết = Tổng số đơn dự kiến cần xử lý trong ngày / (Năng suất trung bình 1 người/giờ * Số giờ làm việc hiệu quả mỗi ca).
- Quy tắc Ưu tiên Hạn chót (Deadline-first Queue): Luôn in và đóng gói các đơn có thời hạn bàn giao (DTS) gần nhất trước, không đóng gói theo thứ tự ngẫu nhiên.
- Quy tắc Tách biệt Hàng Sale: Hàng dành riêng cho Flash Sale số lượng giới hạn nên được khóa giữ chỗ (Reserve) trên phần mềm trước giờ G để không bị bán lẹm bởi đơn thường.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chỉ lo chạy quảng cáo và chốt đơn mà không báo trước cho kho vận và bưu cục, dẫn đến ngày sale hết giấy in nhiệt, hết băng keo hoặc bưu tá chỉ chạy xe máy không chở hết hàng.
- [!] Để nhân viên tự nhặt từng đơn một (Single Picking) trong ngày có hàng nghìn đơn giống hệt nhau khiến kho kẹt cứng.
- [!] Không Pre-pack trước các Combo chủ lực khiến thời gian đóng gói bị kéo dài gấp 3 lần và trễ hạn DTS hàng loạt.

### Checklist đầu ra bắt buộc
- [ ] Kế hoạch đếm ngược (Countdown Checklist) từ T-14 ngày đến T+3 ngày cho chiến dịch Sale.
- [ ] Bảng tính công suất nhân sự, thiết bị, vật tư đóng gói và lịch xe tải ĐVVC.
- [ ] Sơ đồ bố trí mặt bằng kho dã chiến và quy trình phân làn xử lý đơn Pre-pack vs Multi-item.
- [ ] Mẫu báo cáo theo dõi tiến độ xả đơn theo khung giờ (Hourly Dispatch Tracker) và biên bản Post-mortem.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/rtl-flash-sale-peak-day-readiness.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\rtl-flash-sale-peak-day-readiness` (Windows) hoặc `~/.gemini/config/plugins/rtl-flash-sale-peak-day-readiness` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/rtl-flash-sale-peak-day-readiness/` vào `.agents/skills/rtl-flash-sale-peak-day-readiness` hoặc `.claude/skills/rtl-flash-sale-peak-day-readiness`.

### Cấu trúc tệp trong Repository
```text
rtl-flash-sale-peak-day-readiness/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/rtl-flash-sale-peak-day-readiness/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
