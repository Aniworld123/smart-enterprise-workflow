import React from 'react';
import { classNames, formatDate, formatDateTime, formatMoney, hoursUntil } from '../lib/i18n';
import type { Language, Priority, Proposal, ProposalStatus } from '../types';
import { useApp, useT } from '../store/AppContext';
import { AlertTriangle, CheckCircle2, Clock3, FileSignature, XCircle, PencilLine, LoaderCircle, FileEdit } from 'lucide-react';
import emptyProposalsIllustration from '../assets/illustrations/empty-proposals.webp';

export function Avatar({ userId, size = 34 }: { userId: string; size?: number }) {
  const { userById, state } = useApp();
  const user = userById(userId);
  const initials = (state.language === 'vi' ? user.name : user.nameEn)
    .split(' ')
    .slice(-2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, background: user.avatarColor, fontSize: size * 0.36 }}
      title={state.language === 'vi' ? user.name : user.nameEn}
    >
      {initials}
    </span>
  );
}

export function StatusBadge({ status }: { status: ProposalStatus }) {
  const t = useT();
  const map: Record<ProposalStatus, string> = {
    draft: 'badge-gray',
    pending: 'badge-amber',
    in_review: 'badge-blue',
    approved: 'badge-green',
    rejected: 'badge-red',
    changes_requested: 'badge-purple',
    overdue: 'badge-red',
  };
  return <span className={classNames('badge', map[status])}>{t(status)}</span>;
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const t = useT();
  return <span className={classNames('priority', `priority-${priority}`)}>{t(priority)}</span>;
}

export function StatusIcon({ status }: { status: ProposalStatus }) {
  if (status === 'approved') return <CheckCircle2 size={18} className="icon-green" />;
  if (status === 'rejected') return <XCircle size={18} className="icon-red" />;
  if (status === 'overdue') return <AlertTriangle size={18} className="icon-red" />;
  if (status === 'in_review' || status === 'pending') return <LoaderCircle size={18} className="icon-blue" />;
  if (status === 'changes_requested') return <PencilLine size={18} className="icon-purple" />;
  return <FileEdit size={18} className="icon-gray" />;
}

export function ProgressBar({ value, tone = 'orange' }: { value: number; tone?: 'orange' | 'green' | 'red' | 'blue' }) {
  return (
    <div className="progress-track" aria-label={`${value}%`}>
      <div className={classNames('progress-fill', `progress-${tone}`)} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function proposalProgress(p: Proposal): number {
  if (!p.steps.length) return 0;
  const done = p.steps.filter((s) => s.status === 'approved' || s.status === 'skipped').length;
  return Math.round((done / p.steps.length) * 100);
}

export function SlaText({ proposal }: { proposal: Proposal }) {
  const { state } = useApp();
  const t = useT();
  const lang = state.language;
  const active = proposal.steps.find((s) => s.status === 'in_progress' || s.status === 'changes_requested');
  if (!active) return <span className="muted">—</span>;
  const hours = hoursUntil(active.dueAt);
  if (hours < 0) {
    return (
      <span className="sla overdue-text">
        <Clock3 size={13} /> {t('overdueBy')} {Math.abs(hours)}{t('hours')}
      </span>
    );
  }
  return (
    <span className={classNames('sla', hours <= 8 ? 'warn-text' : 'muted')}>
      <Clock3 size={13} /> {t('remaining')} {hours}{t('hours')}
    </span>
  );
}

export function Money({ amount, currency = 'VND' }: { amount: number; currency?: 'VND' | 'USD' }) {
  const { state } = useApp();
  return <>{formatMoney(amount, state.language, currency)}</>;
}

export function DateText({ iso, time = false }: { iso: string; time?: boolean }) {
  const { state } = useApp();
  return <>{time ? formatDateTime(iso, state.language) : formatDate(iso, state.language)}</>;
}

export function EmptyState({ text, illustration }: { text?: string; illustration?: string }) {
  const t = useT();
  if (illustration) {
    return (
      <div className="empty-state illustrated-empty">
        <img src={illustration} alt="" loading="lazy" />
        <p>{text ?? t('empty')}</p>
      </div>
    );
  }
  return <div className="empty-state">{text ?? t('empty')}</div>;
}

export const illustrations = {
  emptyProposals: emptyProposalsIllustration,
};

export function Modal({ open, onClose, title, children, width = 720 }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; width?: number }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" style={{ maxWidth: width }} onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function KpiCard({ label, value, sub, icon, tone = 'orange' }: { label: string; value: React.ReactNode; sub?: string; icon: React.ReactNode; tone?: string }) {
  return (
    <div className="kpi-card">
      <div className={classNames('kpi-icon', `kpi-${tone}`)}>{icon}</div>
      <div className="kpi-content">
        <div className="kpi-label">{label}</div>
        <div className="kpi-value">{value}</div>
        {sub && <div className="kpi-sub">{sub}</div>}
      </div>
    </div>
  );
}

export function SectionHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
      {action}
    </div>
  );
}

export function SignatureMark({ name }: { name: string }) {
  return (
    <span className="signature">
      <FileSignature size={13} /> {name}
    </span>
  );
}

export function LangText({ vi, en, lang }: { vi: string; en: string; lang: Language }) {
  return <>{lang === 'vi' ? vi : en}</>;
}