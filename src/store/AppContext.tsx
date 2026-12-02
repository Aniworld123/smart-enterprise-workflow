import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { AppState, HistoryEntry, Language, NotificationItem, Proposal, ProposalStatus } from '../types';
import { seedNotifications, seedProposals, users } from '../data/seed';
import { t } from '../lib/i18n';

interface Toast {
  id: string;
  message: string;
  tone: 'success' | 'error' | 'info';
}

interface AppContextValue {
  state: AppState;
  toasts: Toast[];
  setLanguage: (lang: Language) => void;
  toggleDarkMode: () => void;
  notify: (message: string, tone?: Toast['tone']) => void;
  dismissToast: (id: string) => void;
  createProposal: (input: {
    title: string;
    titleEn: string;
    summary: string;
    summaryEn: string;
    category: string;
    categoryEn: string;
    amount: number;
    priority: Proposal['priority'];
    dueAt: string;
    submit: boolean;
  }) => Proposal;
  updateProposal: (id: string, patch: Partial<Proposal>) => void;
  deleteProposal: (id: string) => void;
  submitProposal: (id: string) => void;
  approveProposal: (id: string, comment?: string) => void;
  rejectProposal: (id: string, comment?: string) => void;
  requestChanges: (id: string, comment?: string) => void;
  remindProposal: (id: string) => void;
  escalateProposal: (id: string) => void;
  addComment: (id: string, comment: string) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  currentUser: typeof users[number];
  userById: (id: string) => typeof users[number];
  unreadCount: number;
}

const AppContext = createContext<AppContextValue | null>(null);
const STORAGE_KEY = 'smart-enterprise-workflow-v1';

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed.proposals?.length) return { ...parsed, darkMode: Boolean(parsed.darkMode) };
    }
  } catch {
    // ignore malformed local data
  }
  return {
    language: 'vi',
    currentUserId: 'u1',
    proposals: seedProposals,
    notifications: seedNotifications,
    darkMode: false,
  };
}

function addHistory(
  proposal: Proposal,
  entry: Omit<HistoryEntry, 'id' | 'at'> & { at?: string },
): Proposal {
  const item: HistoryEntry = {
    id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    at: entry.at ?? new Date().toISOString(),
    actorId: entry.actorId,
    action: entry.action,
    actionEn: entry.actionEn,
    type: entry.type,
    detail: entry.detail,
    detailEn: entry.detailEn,
  };
  return { ...proposal, history: [item, ...proposal.history] };
}

function recalcStatus(p: Proposal): ProposalStatus {
  if (p.status === 'draft' || p.status === 'rejected') return p.status;
  const active = p.steps.find((s) => s.status === 'in_progress' || s.status === 'changes_requested');
  if (!active) {
    if (p.steps.every((s) => s.status === 'approved' || s.status === 'skipped')) return 'approved';
    return p.status;
  }
  if (active.status === 'changes_requested') return 'changes_requested';
  const overdue = new Date(active.dueAt).getTime() < Date.now();
  return overdue ? 'overdue' : 'in_review';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.classList.toggle('dark', state.darkMode);
    document.documentElement.lang = state.language;
  }, [state]);

  const notify = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const setLanguage = useCallback((language: Language) => setState((s) => ({ ...s, language })), []);
  const toggleDarkMode = useCallback(() => setState((s) => ({ ...s, darkMode: !s.darkMode })), []);

  const currentUser = users.find((u) => u.id === state.currentUserId) ?? users[0];
  const userById = useCallback((id: string) => users.find((u) => u.id === id) ?? users[0], []);

  const mutate = useCallback((id: string, fn: (p: Proposal) => Proposal) => {
    setState((s) => ({
      ...s,
      proposals: s.proposals.map((p) => (p.id === id ? fn(p) : p)),
    }));
  }, []);

  const pushNotification = useCallback((n: Omit<NotificationItem, 'id' | 'at' | 'read'>) => {
    setState((s) => ({
      ...s,
      notifications: [
        { ...n, id: `n-${Date.now()}`, at: new Date().toISOString(), read: false },
        ...s.notifications,
      ],
    }));
  }, []);

  const createProposal: AppContextValue['createProposal'] = useCallback(
    (input) => {
      const id = `p-${Date.now()}`;
      const code = `MKT-2026-${String(160 + Math.floor(Math.random() * 80)).padStart(4, '0')}`;
      const baseSteps: Proposal['steps'] = input.submit
        ? [
            { id: `${id}-s1`, department: 'marketing', assigneeId: 'u2', status: 'in_progress', dueAt: new Date(Date.now() + 24 * 36e5).toISOString() },
            { id: `${id}-s2`, department: 'finance', assigneeId: 'u3', status: 'waiting', dueAt: new Date(Date.now() + 48 * 36e5).toISOString() },
            { id: `${id}-s3`, department: 'production', assigneeId: 'u4', status: 'waiting', dueAt: new Date(Date.now() + 72 * 36e5).toISOString() },
            { id: `${id}-s4`, department: 'board', assigneeId: 'u6', status: 'waiting', dueAt: input.dueAt },
          ]
        : [
            { id: `${id}-s1`, department: 'marketing', assigneeId: 'u2', status: 'waiting', dueAt: new Date(Date.now() + 24 * 36e5).toISOString() },
            { id: `${id}-s2`, department: 'finance', assigneeId: 'u3', status: 'waiting', dueAt: new Date(Date.now() + 48 * 36e5).toISOString() },
            { id: `${id}-s3`, department: 'production', assigneeId: 'u4', status: 'waiting', dueAt: new Date(Date.now() + 72 * 36e5).toISOString() },
            { id: `${id}-s4`, department: 'board', assigneeId: 'u6', status: 'waiting', dueAt: input.dueAt },
          ];
      let proposal: Proposal = {
        id,
        code,
        title: input.title,
        titleEn: input.titleEn || input.title,
        summary: input.summary,
        summaryEn: input.summaryEn || input.summary,
        category: input.category,
        categoryEn: input.categoryEn || input.category,
        amount: input.amount,
        currency: 'VND',
        priority: input.priority,
        status: input.submit ? 'in_review' : 'draft',
        creatorId: state.currentUserId,
        department: 'marketing',
        createdAt: new Date().toISOString(),
        submittedAt: input.submit ? new Date().toISOString() : undefined,
        dueAt: input.dueAt,
        currentStep: input.submit ? 0 : 0,
        steps: baseSteps,
        history: [],
        tags: ['New'],
        aiScore: 86,
        aiNote: 'AI đã kiểm tra cấu trúc tờ trình. Đề xuất đủ thông tin để bắt đầu luồng duyệt.',
        aiNoteEn: 'AI validated the memo structure. The proposal is ready to start the approval flow.',
        attachments: 0,
        watchers: [],
      };
      proposal = addHistory(proposal, {
        actorId: state.currentUserId,
        action: input.submit ? 'Tạo và trình ký' : 'Tạo nháp',
        actionEn: input.submit ? 'Created and submitted' : 'Created draft',
        type: input.submit ? 'submit' : 'create',
      });
      setState((s) => ({ ...s, proposals: [proposal, ...s.proposals] }));
      if (input.submit) {
        pushNotification({
          proposalId: id,
          type: 'approval',
          title: `Đề xuất mới chờ duyệt: ${input.title}`,
          titleEn: `New proposal awaiting approval: ${input.titleEn || input.title}`,
          body: `${code} đã được trình ký.`,
          bodyEn: `${code} has been submitted.`,
        });
      }
      return proposal;
    },
    [state.currentUserId, pushNotification],
  );

  const updateProposal = useCallback(
    (id: string, patch: Partial<Proposal>) => {
      mutate(id, (p) => ({ ...p, ...patch }));
    },
    [mutate],
  );

  const deleteProposal = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      proposals: s.proposals.filter((p) => p.id !== id),
      notifications: s.notifications.filter((n) => n.proposalId !== id),
    }));
  }, []);

  const submitProposal = useCallback(
    (id: string) => {
      mutate(id, (p) => {
        let next: Proposal = {
          ...p,
          status: 'in_review',
          submittedAt: new Date().toISOString(),
          currentStep: 0,
          steps: p.steps.map((s, i) => (i === 0 ? { ...s, status: 'in_progress' } : s)),
        };
        next = addHistory(next, {
          actorId: state.currentUserId,
          action: 'Trình ký',
          actionEn: 'Submitted for approval',
          type: 'submit',
          detail: 'Gửi đến các phòng ban phê duyệt.',
          detailEn: 'Sent to departments for approval.',
        });
        return next;
      });
      pushNotification({
        proposalId: id,
        type: 'approval',
        title: 'Đề xuất đã được trình ký',
        titleEn: 'Proposal submitted for approval',
        body: 'Luồng phê duyệt đã bắt đầu.',
        bodyEn: 'The approval workflow has started.',
      });
    },
    [mutate, pushNotification, state.currentUserId],
  );

  const advanceStep = useCallback(
    (id: string, decision: 'approved' | 'rejected' | 'changes_requested', comment?: string) => {
      mutate(id, (p) => {
        const steps = p.steps.map((s) => ({ ...s }));
        const idx = steps.findIndex((s) => s.status === 'in_progress' || s.status === 'changes_requested');
        if (idx < 0) return p;
        const now = new Date().toISOString();
        if (decision === 'approved') {
          steps[idx] = {
            ...steps[idx],
            status: 'approved',
            actedAt: now,
            comment,
            signature: userById(state.currentUserId).nameEn,
          };
          const nextIdx = steps.findIndex((s, i) => i > idx && s.status === 'waiting');
          if (nextIdx >= 0) steps[nextIdx] = { ...steps[nextIdx], status: 'in_progress' };
        } else if (decision === 'rejected') {
          steps[idx] = { ...steps[idx], status: 'rejected', actedAt: now, comment };
        } else {
          steps[idx] = { ...steps[idx], status: 'changes_requested', actedAt: now, comment };
        }
        let next: Proposal = { ...p, steps, currentStep: Math.max(0, steps.findIndex((s) => s.status === 'in_progress')) };
        const actionMap = {
          approved: { vi: 'Phê duyệt', en: 'Approved', type: 'approve' as const },
          rejected: { vi: 'Từ chối', en: 'Rejected', type: 'reject' as const },
          changes_requested: { vi: 'Yêu cầu chỉnh sửa', en: 'Requested changes', type: 'comment' as const },
        };
        next = addHistory(next, {
          actorId: state.currentUserId,
          action: actionMap[decision].vi,
          actionEn: actionMap[decision].en,
          type: actionMap[decision].type,
          detail: comment,
          detailEn: comment,
        });
        if (decision === 'approved') {
          next = addHistory(next, {
            actorId: state.currentUserId,
            action: 'Ký số',
            actionEn: 'Digitally signed',
            type: 'sign',
            detail: `Chữ ký số: ${userById(state.currentUserId).nameEn}`,
            detailEn: `Digital signature: ${userById(state.currentUserId).nameEn}`,
          });
        }
        next.status = decision === 'rejected' ? 'rejected' : recalcStatus(next);
        if (decision === 'approved' && next.steps.every((s) => s.status === 'approved' || s.status === 'skipped')) {
          next.status = 'approved';
        }
        return next;
      });
    },
    [mutate, state.currentUserId, userById],
  );

  const approveProposal = useCallback(
    (id: string, comment?: string) => {
      advanceStep(id, 'approved', comment);
      pushNotification({
        proposalId: id,
        type: 'signed',
        title: 'Đề xuất đã được phê duyệt',
        titleEn: 'Proposal approved',
        body: 'Một bước phê duyệt vừa hoàn tất và đã ký số.',
        bodyEn: 'An approval step was completed and digitally signed.',
      });
    },
    [advanceStep, pushNotification],
  );

  const rejectProposal = useCallback(
    (id: string, comment?: string) => {
      advanceStep(id, 'rejected', comment);
      pushNotification({
        proposalId: id,
        type: 'approval',
        title: 'Đề xuất bị từ chối',
        titleEn: 'Proposal rejected',
        body: comment || 'Đề xuất đã bị từ chối.',
        bodyEn: comment || 'The proposal was rejected.',
      });
    },
    [advanceStep, pushNotification],
  );

  const requestChanges = useCallback(
    (id: string, comment?: string) => {
      advanceStep(id, 'changes_requested', comment);
      pushNotification({
        proposalId: id,
        type: 'reminder',
        title: 'Yêu cầu chỉnh sửa đề xuất',
        titleEn: 'Changes requested',
        body: comment || 'Vui lòng cập nhật theo góp ý.',
        bodyEn: comment || 'Please update per feedback.',
      });
    },
    [advanceStep, pushNotification],
  );

  const remindProposal = useCallback(
    (id: string) => {
      mutate(id, (p) =>
        addHistory(p, {
          actorId: state.currentUserId,
          action: 'Nhắc việc',
          actionEn: 'Reminder sent',
          type: 'remind',
          detail: 'Gửi nhắc việc đến người phụ trách bước hiện tại.',
          detailEn: 'Sent reminder to the current step assignee.',
        }),
      );
      pushNotification({
        proposalId: id,
        type: 'reminder',
        title: 'Đã gửi nhắc việc',
        titleEn: 'Reminder sent',
        body: 'Người phụ trách đã nhận thông báo nhắc việc.',
        bodyEn: 'The assignee has been notified.',
      });
    },
    [mutate, pushNotification, state.currentUserId],
  );

  const escalateProposal = useCallback(
    (id: string) => {
      mutate(id, (p) =>
        addHistory(p, {
          actorId: state.currentUserId,
          action: 'Leo thang',
          actionEn: 'Escalated',
          type: 'escalate',
          detail: 'Leo thang đến Trưởng phòng và Ban Giám đốc.',
          detailEn: 'Escalated to department head and Board.',
        }),
      );
      pushNotification({
        proposalId: id,
        type: 'overdue',
        title: 'Đã leo thang xử lý',
        titleEn: 'Escalation triggered',
        body: 'Ban Giám đốc đã được thông báo.',
        bodyEn: 'The Board has been notified.',
      });
    },
    [mutate, pushNotification, state.currentUserId],
  );

  const addComment = useCallback(
    (id: string, comment: string) => {
      if (!comment.trim()) return;
      mutate(id, (p) =>
        addHistory(p, {
          actorId: state.currentUserId,
          action: 'Bình luận',
          actionEn: 'Commented',
          type: 'comment',
          detail: comment,
          detailEn: comment,
        }),
      );
    },
    [mutate, state.currentUserId],
  );

  const markAllNotificationsRead = useCallback(() => {
    setState((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, read: true })) }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      toasts,
      setLanguage,
      toggleDarkMode,
      notify,
      dismissToast,
      createProposal,
      updateProposal,
      deleteProposal,
      submitProposal,
      approveProposal,
      rejectProposal,
      requestChanges,
      remindProposal,
      escalateProposal,
      addComment,
      markAllNotificationsRead,
      markNotificationRead,
      currentUser,
      userById,
      unreadCount,
    }),
    [
      state,
      toasts,
      setLanguage,
      toggleDarkMode,
      notify,
      dismissToast,
      createProposal,
      updateProposal,
      deleteProposal,
      submitProposal,
      approveProposal,
      rejectProposal,
      requestChanges,
      remindProposal,
      escalateProposal,
      addComment,
      markAllNotificationsRead,
      markNotificationRead,
      currentUser,
      userById,
      unreadCount,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function useT() {
  const { state } = useApp();
  return useCallback((key: string) => t(key, state.language), [state.language]);
}

export { users };