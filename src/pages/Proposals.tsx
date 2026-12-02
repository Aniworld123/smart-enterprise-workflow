import { useMemo, useState } from 'react';
import { Download, Eye, FileSignature, Filter, Plus, Trash2 } from 'lucide-react';
import { useApp, useT, users } from '../store/AppContext';
import { Avatar, DateText, EmptyState, Money, PriorityBadge, ProgressBar, StatusBadge, SlaText, illustrations, proposalProgress } from '../components/ui';
import type { ProposalStatus } from '../types';

type FilterKey = 'all' | 'mine' | 'overdue' | 'pending' | 'approved' | 'rejected';

export function Proposals({
  search,
  onOpen,
  onCreate,
}: {
  search: string;
  onOpen: (id: string) => void;
  onCreate: () => void;
}) {
  const { state, deleteProposal, notify } = useApp();
  const t = useT();
  const lang = state.language;
  const [filter, setFilter] = useState<FilterKey>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.proposals.filter((p) => {
      const matchesQuery = !q || [p.code, p.title, p.titleEn, p.category, p.categoryEn, p.summary, p.summaryEn].some((v) => v.toLowerCase().includes(q));
      if (!matchesQuery) return false;
      if (filter === 'mine') return p.creatorId === state.currentUserId || p.watchers.includes(state.currentUserId);
      if (filter === 'overdue') return p.status === 'overdue';
      if (filter === 'pending') return ['pending', 'in_review', 'changes_requested'].includes(p.status);
      if (filter === 'approved') return p.status === 'approved';
      if (filter === 'rejected') return p.status === 'rejected';
      return true;
    });
  }, [state.proposals, search, filter, state.currentUserId]);

  const filters: Array<{ key: FilterKey; label: string; count: number }> = [
    { key: 'all', label: t('filterAll'), count: state.proposals.length },
    { key: 'mine', label: t('filterMine'), count: state.proposals.filter((p) => p.creatorId === state.currentUserId || p.watchers.includes(state.currentUserId)).length },
    { key: 'pending', label: t('filterPending'), count: state.proposals.filter((p) => ['pending', 'in_review', 'changes_requested'].includes(p.status)).length },
    { key: 'overdue', label: t('filterOverdue'), count: state.proposals.filter((p) => p.status === 'overdue').length },
    { key: 'approved', label: t('filterApproved'), count: state.proposals.filter((p) => p.status === 'approved').length },
    { key: 'rejected', label: t('filterRejected'), count: state.proposals.filter((p) => p.status === 'rejected').length },
  ];

  const exportCsv = () => {
    const header = ['Code', 'Title', 'Category', 'Amount VND', 'Priority', 'Status', 'Department', 'Due date'];
    const rows = filtered.map((p) => [p.code, lang === 'vi' ? p.title : p.titleEn, lang === 'vi' ? p.category : p.categoryEn, p.amount, p.priority, p.status, p.department, p.dueAt]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'smart-enterprise-workflow-proposals.csv';
    a.click();
    URL.revokeObjectURL(url);
    notify(t('exportDone'), 'info');
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div><h1>{t('nav_proposals')}</h1><p>{t('tagline')}</p></div>
        <div className="heading-actions">
          <button className="btn btn-secondary" onClick={exportCsv}><Download size={15} /> {t('export')}</button>
          <button className="btn btn-primary" onClick={onCreate}><Plus size={16} /> {t('newProposal')}</button>
        </div>
      </div>
      <div className="filter-bar">
        <Filter size={16} />
        {filters.map((f) => (
          <button key={f.key} className={f.key === filter ? 'filter-chip active' : 'filter-chip'} onClick={() => setFilter(f.key)}>
            {f.label}<span>{f.count}</span>
          </button>
        ))}
      </div>
      <div className="card table-card">
        {filtered.length === 0 ? <EmptyState text={t('noResults')} illustration={illustrations.emptyProposals} /> : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{t('code')}</th><th>{t('proposal')}</th><th>{t('owner')}</th><th>{t('department')}</th><th>{t('amount')}</th><th>{t('priority')}</th><th>{t('status')}</th><th>{t('dueDate')}</th><th>{t('progress')}</th><th>{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td><button className="code-link" onClick={() => onOpen(p.id)}>{p.code}</button></td>
                    <td><button className="cell-title as-button" onClick={() => onOpen(p.id)}><strong>{lang === 'vi' ? p.title : p.titleEn}</strong><span>{lang === 'vi' ? p.category : p.categoryEn}</span></button></td>
                    <td><div className="person-cell"><Avatar userId={p.creatorId} size={28} /><span>{lang === 'vi' ? users.find((u) => u.id === p.creatorId)?.name : users.find((u) => u.id === p.creatorId)?.nameEn}</span></div></td>
                    <td>{t(p.department)}</td>
                    <td><strong><Money amount={p.amount} currency={p.currency} /></strong></td>
                    <td><PriorityBadge priority={p.priority} /></td>
                    <td><StatusBadge status={p.status} /></td>
                    <td><div className="date-cell"><DateText iso={p.dueAt} /><SlaText proposal={p} /></div></td>
                    <td><div className="table-progress"><ProgressBar value={proposalProgress(p)} tone={p.status === 'approved' ? 'green' : p.status === 'overdue' ? 'red' : 'orange'} /><span>{proposalProgress(p)}%</span></div></td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-btn" title={t('view')} onClick={() => onOpen(p.id)}><Eye size={16} /></button>
                        {p.status === 'draft' && <button className="icon-btn danger" title={t('deleteProposal')} onClick={() => { deleteProposal(p.id); notify(t('deletedToast'), 'info'); }}><Trash2 size={16} /></button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <div className="list-footer"><FileSignature size={14} /> {filtered.length} / {state.proposals.length} {t('nav_proposals').toLowerCase()}</div>
    </div>
  );
}

export function statusLabel(status: ProposalStatus, t: (k: string) => string) { return t(status); }