import type { Language } from '../types';

type Dict = Record<string, { vi: string; en: string }>;

const dict: Dict = {
  appName: { vi: 'Smart Enterprise Workflow', en: 'Smart Enterprise Workflow' },
  tagline: { vi: 'AI điều phối đề xuất & phê duyệt cho doanh nghiệp sản xuất', en: 'AI-orchestrated proposals & approvals for manufacturing enterprises' },
  nav_dashboard: { vi: 'Tổng quan', en: 'Dashboard' },
  nav_proposals: { vi: 'Đề xuất & Trình ký', en: 'Proposals & Signing' },
  nav_approvals: { vi: 'Phê duyệt', en: 'Approvals' },
  nav_tracking: { vi: 'Tiến độ phòng ban', en: 'Department Tracking' },
  nav_history: { vi: 'Lịch sử & Trách nhiệm', en: 'History & Accountability' },
  nav_notifications: { vi: 'Thông báo', en: 'Notifications' },
  nav_ai: { vi: 'Trợ lý AI', en: 'AI Assistant' },
  search: { vi: 'Tìm đề xuất, mã, người phụ trách…', en: 'Search proposals, code, owner…' },
  newProposal: { vi: 'Tạo đề xuất', en: 'New proposal' },
  language: { vi: 'Ngôn ngữ', en: 'Language' },
  signOut: { vi: 'Đăng xuất', en: 'Sign out' },
  kpi_total: { vi: 'Tổng đề xuất', en: 'Total proposals' },
  kpi_pending: { vi: 'Đang chờ duyệt', en: 'Pending approval' },
  kpi_overdue: { vi: 'Quá hạn', en: 'Overdue' },
  kpi_approved: { vi: 'Đã phê duyệt', en: 'Approved' },
  kpi_budget: { vi: 'Ngân sách trình ký', en: 'Budget in workflow' },
  kpi_cycle: { vi: 'Chu kỳ duyệt TB', en: 'Avg. approval cycle' },
  days: { vi: 'ngày', en: 'days' },
  aiInsight: { vi: 'AI Insight', en: 'AI Insight' },
  aiInsightBody: { vi: '3 đề xuất có nguy cơ trễ SLA. Ưu tiên xử lý ngân sách Q4 và chiến dịch ra mắt dây chuyền mới.', en: '3 proposals are at SLA risk. Prioritize Q4 budget and the new production line launch campaign.' },
  viewAll: { vi: 'Xem tất cả', en: 'View all' },
  recentProposals: { vi: 'Đề xuất gần đây', en: 'Recent proposals' },
  approvalQueue: { vi: 'Hàng đợi phê duyệt của tôi', en: 'My approval queue' },
  deptProgress: { vi: 'Tiến độ giữa các phòng ban', en: 'Cross-department progress' },
  overdueAlerts: { vi: 'Cảnh báo quá hạn', en: 'Overdue alerts' },
  auditTrail: { vi: 'Dấu vết kiểm toán', en: 'Audit trail' },
  code: { vi: 'Mã', en: 'Code' },
  proposal: { vi: 'Đề xuất', en: 'Proposal' },
  owner: { vi: 'Người phụ trách', en: 'Owner' },
  department: { vi: 'Phòng ban', en: 'Department' },
  amount: { vi: 'Giá trị', en: 'Amount' },
  priority: { vi: 'Ưu tiên', en: 'Priority' },
  status: { vi: 'Trạng thái', en: 'Status' },
  dueDate: { vi: 'Hạn xử lý', en: 'Due date' },
  progress: { vi: 'Tiến độ', en: 'Progress' },
  actions: { vi: 'Thao tác', en: 'Actions' },
  view: { vi: 'Xem', en: 'View' },
  approve: { vi: 'Phê duyệt', en: 'Approve' },
  reject: { vi: 'Từ chối', en: 'Reject' },
  requestChanges: { vi: 'Yêu cầu chỉnh sửa', en: 'Request changes' },
  remind: { vi: 'Nhắc việc', en: 'Remind' },
  sign: { vi: 'Ký số', en: 'Digital sign' },
  submit: { vi: 'Trình ký', en: 'Submit for signing' },
  saveDraft: { vi: 'Lưu nháp', en: 'Save draft' },
  cancel: { vi: 'Hủy', en: 'Cancel' },
  create: { vi: 'Tạo đề xuất', en: 'Create proposal' },
  close: { vi: 'Đóng', en: 'Close' },
  filterAll: { vi: 'Tất cả', en: 'All' },
  filterMine: { vi: 'Của tôi', en: 'Mine' },
  filterOverdue: { vi: 'Quá hạn', en: 'Overdue' },
  filterPending: { vi: 'Chờ duyệt', en: 'Pending' },
  filterApproved: { vi: 'Đã duyệt', en: 'Approved' },
  filterRejected: { vi: 'Từ chối', en: 'Rejected' },
  noResults: { vi: 'Không tìm thấy đề xuất phù hợp.', en: 'No matching proposals.' },
  timeline: { vi: 'Dòng thời gian', en: 'Timeline' },
  approvalFlow: { vi: 'Luồng trình ký', en: 'Approval flow' },
  comments: { vi: 'Trao đổi', en: 'Discussion' },
  addComment: { vi: 'Thêm bình luận / ý kiến xử lý…', en: 'Add a comment / decision note…' },
  send: { vi: 'Gửi', en: 'Send' },
  aiReview: { vi: 'AI rà soát', en: 'AI review' },
  riskScore: { vi: 'Điểm rủi ro AI', en: 'AI risk score' },
  sla: { vi: 'SLA', en: 'SLA' },
  remaining: { vi: 'Còn lại', en: 'Remaining' },
  hours: { vi: 'giờ', en: 'hours' },
  overdueBy: { vi: 'Quá hạn', en: 'Overdue by' },
  escalate: { vi: 'Leo thang', en: 'Escalate' },
  reminded: { vi: 'Đã nhắc việc', en: 'Reminder sent' },
  reminderSent: { vi: 'Đã gửi nhắc việc đến người phụ trách.', en: 'Reminder sent to the assignee.' },
  approvedToast: { vi: 'Đã phê duyệt và ký số thành công.', en: 'Approved and digitally signed.' },
  rejectedToast: { vi: 'Đã từ chối đề xuất.', en: 'Proposal rejected.' },
  changesToast: { vi: 'Đã gửi yêu cầu chỉnh sửa.', en: 'Change request sent.' },
  createdToast: { vi: 'Đã tạo đề xuất mới.', en: 'Proposal created.' },
  submittedToast: { vi: 'Đã trình ký đến các phòng ban.', en: 'Submitted to departments.' },
  escalatedToast: { vi: 'Đã leo thang đến Ban Giám đốc.', en: 'Escalated to the Board.' },
  signedBy: { vi: 'Ký bởi', en: 'Signed by' },
  waiting: { vi: 'Chờ xử lý', en: 'Waiting' },
  inProgress: { vi: 'Đang xử lý', en: 'In progress' },
  done: { vi: 'Hoàn tất', en: 'Completed' },
  skipped: { vi: 'Bỏ qua', en: 'Skipped' },
  draft: { vi: 'Nháp', en: 'Draft' },
  pending: { vi: 'Chờ duyệt', en: 'Pending' },
  in_review: { vi: 'Đang rà soát', en: 'In review' },
  approved: { vi: 'Đã duyệt', en: 'Approved' },
  rejected: { vi: 'Từ chối', en: 'Rejected' },
  changes_requested: { vi: 'Cần chỉnh sửa', en: 'Changes requested' },
  overdue: { vi: 'Quá hạn', en: 'Overdue' },
  low: { vi: 'Thấp', en: 'Low' },
  medium: { vi: 'Trung bình', en: 'Medium' },
  high: { vi: 'Cao', en: 'High' },
  urgent: { vi: 'Khẩn', en: 'Urgent' },
  marketing: { vi: 'Marketing', en: 'Marketing' },
  sales: { vi: 'Kinh doanh', en: 'Sales' },
  finance: { vi: 'Tài chính', en: 'Finance' },
  production: { vi: 'Sản xuất', en: 'Production' },
  board: { vi: 'Ban Giám đốc', en: 'Board' },
  admin: { vi: 'Quản trị', en: 'Admin' },
  director: { vi: 'Giám đốc', en: 'Director' },
  createTitle: { vi: 'Tạo đề xuất / tờ trình mới', en: 'Create proposal / submission' },
  fieldTitle: { vi: 'Tiêu đề', en: 'Title' },
  fieldTitleEn: { vi: 'Tiêu đề (English)', en: 'Title (English)' },
  fieldSummary: { vi: 'Tóm tắt nội dung', en: 'Summary' },
  fieldCategory: { vi: 'Nhóm đề xuất', en: 'Category' },
  fieldAmount: { vi: 'Giá trị (VND)', en: 'Amount (VND)' },
  fieldPriority: { vi: 'Mức ưu tiên', en: 'Priority' },
  fieldDue: { vi: 'Hạn phê duyệt', en: 'Approval deadline' },
  fieldWatchers: { vi: 'Người theo dõi', en: 'Watchers' },
  aiSuggest: { vi: 'AI gợi ý luồng duyệt', en: 'AI suggested workflow' },
  aiSuggestBody: { vi: 'Dựa trên giá trị và nhóm chi phí, AI đề xuất: Marketing → Tài chính → Sản xuất → Ban Giám đốc.', en: 'Based on amount and category, AI suggests: Marketing → Finance → Production → Board.' },
  required: { vi: 'Vui lòng nhập đầy đủ thông tin bắt buộc.', en: 'Please complete required fields.' },
  notificationsTitle: { vi: 'Trung tâm thông báo', en: 'Notification center' },
  markAllRead: { vi: 'Đánh dấu đã đọc', en: 'Mark all read' },
  unread: { vi: 'Chưa đọc', en: 'Unread' },
  all: { vi: 'Tất cả', en: 'All' },
  responsibility: { vi: 'Ma trận trách nhiệm', en: 'Responsibility matrix' },
  actor: { vi: 'Người thực hiện', en: 'Actor' },
  action: { vi: 'Hành động', en: 'Action' },
  time: { vi: 'Thờigian', en: 'Time' },
  detail: { vi: 'Chi tiết', en: 'Detail' },
  performance: { vi: 'Hiệu suất xử lý', en: 'Processing performance' },
  avgResponse: { vi: 'Phản hồi TB', en: 'Avg. response' },
  onTimeRate: { vi: 'Đúng hạn', en: 'On-time rate' },
  handled: { vi: 'Đã xử lý', en: 'Handled' },
  aiAssistantTitle: { vi: 'Trợ lý AI Workflow', en: 'AI Workflow Assistant' },
  aiAssistantSub: { vi: 'Hỏi về tiến độ, rủi ro SLA, hoặc nhờ soạn tờ trình.', en: 'Ask about progress, SLA risk, or draft a proposal.' },
  askPlaceholder: { vi: 'Ví dụ: Đề xuất nào đang quá hạn? Soạn tờ trình ngân sách Q4…', en: 'e.g. Which proposals are overdue? Draft a Q4 budget memo…' },
  aiThinking: { vi: 'AI đang phân tích dữ liệu workflow…', en: 'AI is analyzing workflow data…' },
  aiSources: { vi: 'Nguồn dữ liệu', en: 'Data sources' },
  runAiReview: { vi: 'Chạy rà soát AI', en: 'Run AI review' },
  aiReviewDone: { vi: 'AI đã rà soát: đề xuất đủ điều kiện trình ký, rủi ro thấp.', en: 'AI review complete: eligible for submission, low risk.' },
  export: { vi: 'Xuất báo cáo', en: 'Export report' },
  exportDone: { vi: 'Đã xuất báo cáo CSV.', en: 'CSV report exported.' },
  today: { vi: 'Hôm nay', en: 'Today' },
  thisWeek: { vi: 'Tuần này', en: 'This week' },
  thisMonth: { vi: 'Tháng này', en: 'This month' },
  thisQuarter: { vi: 'Quý này', en: 'This quarter' },
  welcome: { vi: 'Chào buổi sáng', en: 'Good morning' },
  welcomeSub: { vi: 'Đây là bức tranh vận hành phê duyệt hôm nay.', en: 'Here is today’s approval operations snapshot.' },
  switchTo: { vi: 'English', en: 'Tiếng Việt' },
  empty: { vi: 'Không có dữ liệu.', en: 'No data.' },
  confirmDelete: { vi: 'Xóa', en: 'Delete' },
  deleteProposal: { vi: 'Xóa đề xuất', en: 'Delete proposal' },
  deletedToast: { vi: 'Đã xóa đề xuất.', en: 'Proposal deleted.' },
  edit: { vi: 'Sửa', en: 'Edit' },
  save: { vi: 'Lưu', en: 'Save' },
  savedToast: { vi: 'Đã lưu thay đổi.', en: 'Changes saved.' },
  settings: { vi: 'Cài đặt', en: 'Settings' },
  workflowPolicy: { vi: 'Chính sách SLA', en: 'SLA policy' },
  policyBody: { vi: 'Mặc định 48h/bước. Quá hạn tự động nhắc sau 4h, leo thang sau 24h.', en: 'Default 48h/step. Auto-remind after 4h overdue, escalate after 24h.' },
  aiAuto: { vi: 'Tự động nhắc việc', en: 'Auto reminders' },
  aiEscalation: { vi: 'Tự động leo thang', en: 'Auto escalation' },
  enable: { vi: 'Bật', en: 'On' },
  disable: { vi: 'Tắt', en: 'Off' },
  menu: { vi: 'Menu', en: 'Menu' },
};

export function t(key: string, lang: Language): string {
  const entry = dict[key];
  if (!entry) return key;
  return entry[lang];
}

export function formatDate(iso: string, lang: Language): string {
  const d = new Date(iso);
  return d.toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(iso: string, lang: Language): string {
  const d = new Date(iso);
  return d.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatMoney(amount: number, lang: Language, currency: 'VND' | 'USD' = 'VND'): string {
  if (currency === 'USD') {
    return new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  if (lang === 'vi') {
    if (amount >= 1_000_000_000) return `${(amount / 1_000_000_000).toFixed(2)} tỷ`;
    if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(0)} triệu`;
    return `${amount.toLocaleString('vi-VN')} ₫`;
  }
  if (amount >= 1_000_000_000) return `VND ${(amount / 1_000_000_000).toFixed(2)}B`;
  if (amount >= 1_000_000) return `VND ${(amount / 1_000_000).toFixed(0)}M`;
  return `VND ${amount.toLocaleString('en-US')}`;
}

export function hoursUntil(iso: string, now = new Date()): number {
  return Math.round((new Date(iso).getTime() - now.getTime()) / 36e5);
}

export function classNames(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}