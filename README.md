# Smart Enterprise Workflow

AI-powered proposal, approval and cross-department workflow management for **manufacturing marketing teams**.

Giao diện **cam – trắng**, song ngữ **Tiếng Việt / English**, chạy hoàn toàn phía client và lưu trạng thái bằng `localStorage`.

## Tính năng chính

- **Quản lý đề xuất, trình ký, phê duyệt**
  - Tạo đề xuất / tờ trình, lưu nháp hoặc trình ký ngay.
  - Luồng duyệt nhiều bước: Marketing → Kinh doanh / Tài chính / Sản xuất → Ban Giám đốc.
  - Phê duyệt, ký số, từ chối, yêu cầu chỉnh sửa, bình luận.
- **Theo dõi tiến độ giữa các phòng ban**
  - Dashboard KPI, hàng đợi phê duyệt, tiến độ từng phòng ban.
  - Ma trận bàn giao / trách nhiệm theo từng bước xử lý.
- **Nhắc việc khi quá hạn**
  - SLA theo từng bước, cảnh báo quá hạn, nhắc việc và leo thang.
  - Trung tâm thông báo với trạng thái đã đọc / chưa đọc.
- **Lịch sử xử lý và trách nhiệm**
  - Audit trail đầy đủ: ai làm gì, lúc nào, ý kiến và chữ ký số.
  - Ma trận trách nhiệm và hiệu suất xử lý theo phòng ban.
- **AI Assistant**
  - Hỏi đáp về đề xuất quá hạn, nút thắt phê duyệt, tiến độ ngân sách.
  - AI rà soát rủi ro, gợi ý luồng duyệt, soạn dàn ý tờ trình.
- **Hình minh họa & nhận diện**
  - Bộ minh họa AI tone cam – trắng: nhà máy thông minh, trợ lý AI và empty state.
  - Tối ưu WebP, responsive, có alt text song ngữ và dark-mode treatment.
- **Tiện ích**
  - Tìm kiếm, lọc, xuất CSV, dark mode, responsive mobile.
  - Dữ liệu demo có thể khôi phục trong mục Cài đặt.

## Công nghệ

- React 18 + TypeScript + Vite
- Lucide React icons
- CSS thuần, tone cam – trắng, dark mode
- Không cần backend; dữ liệu lưu tại trình duyệt

## Chạy local

```bash
npm install
npm run dev
```

Mở `http://localhost:5173`.

Build production:

```bash
npm run build
npm run preview
```

## Cấu trúc

```text
src/
  components/   Layout, modal chi tiết đề xuất, UI dùng chung
  data/         Dữ liệu demo
  lib/          i18n, định dạng tiền/ngày, tiện ích
  pages/        Dashboard, Proposals, Approvals, Tracking, History, AI...
  store/        State management + nghiệp vụ workflow
  types/        TypeScript models
```

## Ghi chú bảo mật

Không commit token, mật khẩu hoặc file `.env`. Repo này chỉ chứa mã nguồn frontend demo; khi triển khai thật cần bổ sung backend, xác thực, phân quyền, chữ ký số và cơ sở dữ liệu.

## License

MIT
