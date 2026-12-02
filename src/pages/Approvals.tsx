import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Clock3, FileSignature, PencilLine, X } from 'lucide-react';
import { useApp, useT } from '../store/AppContext';
import { Avatar, EmptyState, Money, PriorityBadge, SlaText, StatusBadge } from '../components/ui';
import { classNames } from '../lib/i18n';

export function Approvals({ onOpen }: { onOpen: (id: string) => void }) {
  const { state, approveProposal, rejectProposal, requestChanges, notify } = useApp();
  const t = useT();
  const lang = state.language;
  const [tab, setTab] = useState<'mine' | 'all' | 'done'>('mine');

  const queue = useMemo(() => {
    return state.proposals.filter((p) => {
      if (tab === 'done') return p.status === 'approved' || p.status === 'rejected';
      if (tab === 'all') return p.status !== 'draft';
      return p.steps.some((s) => s.status === 'in_progress' && s.assigneeId === state.currentUserId);
    });
  }, [state.proposals, state.currentUserId, tab]);

  return (
    <div className="page">
      <div className="page-heading"><div><h1>{t('nav_approvals')}</h1><p>{t('approvalQueue')}</p></div></div>
      <div className="tabs page-tabs">
        <button className={classNames('tab', tab === 'mine' && 'tab-active')} onClick={() => setTab('mine')}>{t('filterMine')}</button>
        <button className={classNames('tab', tab === 'all' && 'tab-active')} onClick={() => setTab('all')}>{t('filterAll')}</button>
        <button className={classNames('tab', tab === 'done' && 'tab-active')} onClick={() => setTab('done')}>{t('done')}</button>
      </div>
      <div className="approval-grid">
        {queue.length === 0 && <EmptyState text={t('empty')} />}
        {queue.map((p) => {
          const step = p.steps.find((s) => s.status === 'in_progress' || s.status === 'changes_requested');
          const canAct = Boolean(step) && !['draft', 'approved', 'rejected'].includes(p.status);
          return (
            <div key={p.id} className="card approval-card">
              <div className="approval-top">
                <div className="approval-icon"><FileSignature size={19} /></div>
                <div className="approval-title">
                  <button className="code-link" onClick={() => onOpen(p.id)}>{p.code}</button>
                  <h3>{lang === 'vi' ? p.title : p.titleEn}</h3>
                  <p>{lang === 'vi' ? p.summary : p.summaryEn}</p>
                </div>
                <StatusBadge status={p.status} />
              </div>
              <div className="approval-meta">
                <span><Avatar userId={p.creatorId} size={22} /> </span>
                <span><Money amount={p.amount} currency={p.currency} /></span>
                <PriorityBadge priority={p.priority} />
                <SlaText proposal={p} />
              </div>
              {step && <div className="approval-step"><Clock3 size={14} /> {t('inProgress')}: <strong>{t(step.department)}</strong> · {t('dueDate')} {new Date(step.dueAt).toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US')}</div>}
              <div className="approval-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => onOpen(p.id)}>{t('view')}</button>
                {canAct && (
                  <>
                    <button className="btn btn-success btn-sm" onClick={() => { approveProposal(p.id); notify(t('approvedToast')); }}><Check size={14} /> {t('approve')}</button>
                    <button className="btn btn-warning btn-sm" onClick={() => { requestChanges(p.id); notify(t('changesToast')); }}><PencilLine size={14} /> {t('requestChanges')}</button>
                    <button className="btn btn-danger btn-sm" onClick={() => { rejectProposal(p.id); notify(t('rejectedToast')); }}><X size={14} /> {t('reject')}</button>
                  </>
                )}
                {!canAct && p.status === 'approved' && <span className="signed-note"><CheckCircle2 size={14} /> {t('done')}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}