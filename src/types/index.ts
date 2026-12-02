export type Language = 'vi' | 'en';

export type Role = 'marketing' | 'sales' | 'finance' | 'production' | 'director' | 'admin';

export type ProposalStatus =
  | 'draft'
  | 'pending'
  | 'in_review'
  | 'approved'
  | 'rejected'
  | 'changes_requested'
  | 'overdue';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type Department =
  | 'marketing'
  | 'sales'
  | 'finance'
  | 'production'
  | 'board';

export interface User {
  id: string;
  name: string;
  nameEn: string;
  role: Role;
  department: Department;
  avatarColor: string;
  email: string;
}

export interface ApprovalStep {
  id: string;
  department: Department;
  assigneeId: string;
  status: 'waiting' | 'in_progress' | 'approved' | 'rejected' | 'changes_requested' | 'skipped';
  dueAt: string;
  actedAt?: string;
  comment?: string;
  signature?: string;
}

export interface HistoryEntry {
  id: string;
  at: string;
  actorId: string;
  action: string;
  actionEn: string;
  detail?: string;
  detailEn?: string;
  type: 'create' | 'submit' | 'approve' | 'reject' | 'comment' | 'remind' | 'escalate' | 'sign' | 'edit' | 'system';
}

export interface Proposal {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  category: string;
  categoryEn: string;
  amount: number;
  currency: 'VND' | 'USD';
  priority: Priority;
  status: ProposalStatus;
  creatorId: string;
  department: Department;
  createdAt: string;
  submittedAt?: string;
  dueAt: string;
  currentStep: number;
  steps: ApprovalStep[];
  history: HistoryEntry[];
  tags: string[];
  aiScore: number;
  aiNote: string;
  aiNoteEn: string;
  attachments: number;
  watchers: string[];
}

export interface NotificationItem {
  id: string;
  proposalId: string;
  type: 'overdue' | 'approval' | 'mention' | 'signed' | 'reminder' | 'ai';
  title: string;
  titleEn: string;
  body: string;
  bodyEn: string;
  at: string;
  read: boolean;
}

export interface AppState {
  language: Language;
  currentUserId: string;
  proposals: Proposal[];
  notifications: NotificationItem[];
  darkMode: boolean;
}