# Smart Enterprise Workflow

**AI-powered proposal, digital signing and cross-department approval workflow for manufacturing marketing teams.**

**Hệ thống AI quản lý đề xuất, trình ký và phê duyệt liên phòng ban dành cho phòng Marketing doanh nghiệp sản xuất.**

<p align="center">
  <a href="#vietnamese">🇻🇳 Tiếng Việt</a> · <a href="#english">🇬🇧 English</a>
</p>

<p align="center">
  <img src="src/assets/illustrations/dashboard-hero.webp" alt="Smart Enterprise Workflow — smart factory and approval workflow illustration" width="860" />
</p>

---

<a id="vietnamese"></a>

## 🇻🇳 Tiếng Việt

### Giới thiệu

**Smart Enterprise Workflow** giúp phòng Marketing và các phòng ban liên quan quản lý toàn bộ vòng đời đề xuất: tạo tờ trình, trình ký, phê duyệt, ký số, theo dõi SLA, nhắc việc quá hạn và lưu vết trách nhiệm.

Ứng dụng có giao diện **cam – trắng**, hỗ trợ **Tiếng Việt / English**, dark mode và responsive trên desktop, tablet, mobile.

> **Phạm vi hiện tại:** frontend demo chạy hoàn toàn phía client. Dữ liệu và lịch sử xử lý được lưu bằng `localStorage`; trợ lý AI hiện phân tích cục bộ trên dữ liệu demo.

### Tính năng chính

#### 1. Quản lý đề xuất, trình ký, phê duyệt

- Tạo đề xuất/tờ trình với tiêu đề, tóm tắt, nhóm chi phí, giá trị, mức ưu tiên và hạn phê duyệt.
- Lưu nháp hoặc trình ký ngay vào luồng duyệt.
- Luồng duyệt nhiều bước: **Marketing → Kinh doanh / Tài chính / Sản xuất → Ban Giám đốc**.
- Phê duyệt, ký số, từ chối, yêu cầu chỉnh sửa và bình luận trên từng đề xuất.
- Tìm kiếm, lọc theo trạng thái, xem chi tiết và xuất báo cáo CSV.

#### 2. Theo dõi tiến độ giữa các phòng ban

- Dashboard KPI: tổng đề xuất, đang chờ duyệt, quá hạn, đã duyệt, ngân sách trình ký và chu kỳ duyệt.
- Hàng đợi phê duyệt theo người phụ trách.
- Ma trận bàn giao và trách nhiệm theo từng phòng ban.
- Thanh tiến độ, SLA còn lại và cảnh báo quá hạn theo thời gian thực.

#### 3. Nhắc việc khi quá hạn

- SLA riêng cho từng bước xử lý.
- Cảnh báo quá hạn trên dashboard và trung tâm thông báo.
- Gửi nhắc việc cho người phụ trách.
- Leo thang đến trưởng phòng/Ban Giám đốc khi cần.
- Cấu hình mô phỏng tự động nhắc sau 4 giờ và leo thang sau 24 giờ.

#### 4. Lịch sử xử lý và trách nhiệm

- Audit trail ghi nhận **ai làm gì, lúc nào, nội dung xử lý và chữ ký số**.
- Dòng thời gian đầy đủ cho từng đề xuất.
- Ma trận trách nhiệm và thống kê hiệu suất theo phòng ban.
- Tìm kiếm/lọc lịch sử theo loại hành động và người thực hiện.

#### 5. Trợ lý AI

- Hỏi về đề xuất quá hạn, nút thắt phê duyệt và tiến độ ngân sách Q4.
- AI rà soát rủi ro, điểm tuân thủ và điều kiện trình ký.
- Gợi ý luồng duyệt theo giá trị và nhóm chi phí.
- Soạn dàn ý tờ trình từ dữ liệu hiện có.

#### 6. Hình minh họa và trải nghiệm

- Bộ minh họa AI tone cam – trắng: nhà máy thông minh, trợ lý AI và empty state.
- Ảnh WebP tối ưu, responsive, có alt text song ngữ và dark-mode treatment.
- Chuyển đổi Tiếng Việt/English tức thì.
- Dark mode, toast thông báo, modal chi tiết và điều hướng mobile.
- Khôi phục dữ liệu demo trong mục **Cài đặt**.

### Công nghệ

| Thành phần | Công nghệ |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| Icons | Lucide React |
| Styling | CSS thuần, CSS variables, responsive layout |
| State | React Context + `localStorage` |
| Assets | WebP, tối ưu kích thước |
| CI | GitHub Actions: `npm ci` + `npm run build` |

### Chạy local

Yêu cầu **Node.js 20+** và npm.

```bash
git clone https://github.com/Aniworld123/smart-enterprise-workflow.git
cd smart-enterprise-workflow
npm install
npm run dev
```

Mở `http://localhost:5173`.

Build và xem bản production:

```bash
npm run build
npm run preview
```

### Cấu trúc thư mục

```text
src/
  assets/illustrations/  Hình minh họa WebP
  components/            Layout, modal chi tiết, UI dùng chung
  data/                  Dữ liệu demo
  lib/                   i18n, định dạng tiền/ngày, tiện ích
  pages/                 Dashboard, Proposals, Approvals, Tracking,
                         History, Notifications, AI Assistant, Settings
  store/                 State management và nghiệp vụ workflow
  types/                 TypeScript models
```

### Dữ liệu demo

Ứng dụng khởi tạo với 8 đề xuất ở nhiều trạng thái: nháp, chờ duyệt, đang rà soát, cần chỉnh sửa, quá hạn, đã duyệt và từ chối. Dữ liệu được lưu trong trình duyệt nên các thao tác phê duyệt, bình luận, nhắc việc và thông báo vẫn còn sau khi tải lại trang.

Để xóa dữ liệu cục bộ và quay về dữ liệu mẫu: **Cài đặt → Dữ liệu demo → Khôi phục dữ liệu mẫu**.

### Bảo mật và lộ trình production

- Không commit token, mật khẩu, private key hoặc file `.env`.
- Đây là bản frontend demo, chưa thay thế hệ thống phê duyệt có giá trị pháp lý.
- Khi triển khai thật cần bổ sung: backend API, cơ sở dữ liệu, xác thực SSO, phân quyền theo vai trò, chữ ký số, thông báo email/Zalo, audit log bất biến, kiểm thử và giám sát.
- Trợ lý AI có thể kết nối LLM/API nội bộ sau khi bổ sung kiểm soát dữ liệu và quyền truy cập.

### Giấy phép

Phát hành theo [MIT License](LICENSE).

---

<a id="english"></a>

## 🇬🇧 English

### Overview

**Smart Enterprise Workflow** helps marketing teams and cross-functional departments manage the full proposal lifecycle: drafting, submission, approval, digital signing, SLA tracking, overdue reminders and accountability.

The interface uses an **orange-and-white** visual system, supports **Vietnamese / English**, dark mode and responsive layouts across desktop, tablet and mobile.

> **Current scope:** a fully client-side frontend demo. Data and processing history are persisted in `localStorage`; the AI assistant currently performs local analysis over demo data.

### Key features

#### 1. Proposal, signing and approval management

- Create proposals with title, summary, category, amount, priority and approval deadline.
- Save as draft or submit directly into an approval workflow.
- Multi-step route: **Marketing → Sales / Finance / Production → Board**.
- Approve, digitally sign, reject, request changes and comment on each proposal.
- Search, filter by status, inspect details and export CSV reports.

#### 2. Cross-department progress tracking

- KPI dashboard: total proposals, pending approvals, overdue items, approvals, budget in workflow and average cycle time.
- Personal approval queue by assignee.
- Handoff and responsibility matrix by department.
- Progress bars, remaining SLA and real-time overdue alerts.

#### 3. Overdue reminders and escalation

- Step-level SLA tracking.
- Overdue alerts on the dashboard and notification center.
- Send reminders to the current assignee.
- Escalate to department leads or the Board when needed.
- Simulated policies for auto-reminders after 4 hours and escalation after 24 hours.

#### 4. Processing history and accountability

- Audit trail records **who did what, when, decision notes and digital signatures**.
- Full timeline for every proposal.
- Responsibility matrix and department-level performance statistics.
- Search and filter history by action type or actor.

#### 5. AI assistant

- Ask about overdue proposals, approval bottlenecks and Q4 budget progress.
- AI review for risk, compliance score and submission readiness.
- Value- and category-based workflow recommendations.
- Draft proposal outlines from existing data.

#### 6. Illustrations and experience

- Orange-and-white AI illustrations: smart factory, AI assistant and empty states.
- Optimized WebP assets, responsive layouts, bilingual alt text and dark-mode treatment.
- Instant Vietnamese/English switching.
- Dark mode, toast notifications, detail modals and mobile navigation.
- Restore demo data from **Settings**.

### Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| Icons | Lucide React |
| Styling | Plain CSS, CSS variables, responsive layout |
| State | React Context + `localStorage` |
| Assets | Optimized WebP |
| CI | GitHub Actions: `npm ci` + `npm run build` |

### Run locally

Requires **Node.js 20+** and npm.

```bash
git clone https://github.com/Aniworld123/smart-enterprise-workflow.git
cd smart-enterprise-workflow
npm install
npm run dev
```

Open `http://localhost:5173`.

Build and preview production assets:

```bash
npm run build
npm run preview
```

### Project structure

```text
src/
  assets/illustrations/  WebP illustrations
  components/            Layout, detail modal, shared UI
  data/                  Demo data
  lib/                   i18n, money/date formatting, utilities
  pages/                 Dashboard, Proposals, Approvals, Tracking,
                         History, Notifications, AI Assistant, Settings
  store/                 State management and workflow logic
  types/                 TypeScript models
```

### Demo data

The app starts with 8 proposals across multiple states: draft, pending, in review, changes requested, overdue, approved and rejected. Data persists in the browser, so approvals, comments, reminders and notifications survive page reloads.

To reset local data: **Settings → Demo data → Reset demo data**.

### Security and production roadmap

- Never commit tokens, passwords, private keys or `.env` files.
- This frontend demo is not a legally binding approval system.
- Production deployment requires a backend API, database, SSO authentication, role-based access control, digital signatures, email/chat notifications, immutable audit logs, testing and monitoring.
- The AI assistant can be connected to an internal LLM/API after adding data governance and access controls.

### License

Released under the [MIT License](LICENSE).

---

<p align="center">
  <strong>Smart Enterprise Workflow</strong> · Marketing × Sales × Finance × Production × Board
</p>
