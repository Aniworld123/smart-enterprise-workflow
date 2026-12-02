import { useMemo, useState } from 'react';
import { AlertTriangle, BellRing, CheckCircle2, FileSignature, MessageSquare, Search, ShieldCheck, XCircle } from 'lucide-react';
import { useApp, useT, users } from '../store/AppContext';
import { Avatar, DateText, EmptyState, SectionHeader, StatusBadge } from '../components/ui';
import { classNames } from '../lib/i18n';

export function HistoryPage({ onOpen }: { onOpen: (id: string) => void }) {
  const { state } = useApp();
  const t = useT();
  const lang = state.language;
  const [query, setQuery] = useState('');
  const [type, setType] = useState<string>('all');

  const entries = useMemo(() => {
    const all = state.proposals.flatMap((p) => p.history.map((h) => ({ ...h, proposal: p })));
    return all
      .filter((e) => type === 'all' || e.type === type)
      .filter((e) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        const actor = users.find((u) => u.id === e.actorId);
        return [e.action, e.actionEn, e.detail, e.detailEn, e.proposal.code, e.proposal.title, e.proposal.titleEn, actor?.name, actor?.nameEn]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(q));
      })
      .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
  }, [state.proposals, query, type]);

  const accountability = users.map((u) => {
    const actions = state.proposals.flatMap((p) => p.history.filter((h) => h.actorId === u.id));
    const approvals = actions.filter((h) => h.type === 'approve' || h.type === 'sign').length;
    const reminders = actions.filter((h) => h.type === 'remind' || h.type === 'escalate').length;
    const comments = actions.filter((h) => h.type === 'comment').length;
    return { user: u, total: actions.length, approvals, reminders, comments };
  }).sort((a, b) => b.total - a.total);

  const types = ['all', 'create', 'submit', 'approve', 'sign', 'reject', 'remind', 'escalate', 'comment'];

  return (
    <div className="page">
      <div className="page-heading"><div><h1>{t('nav_history')}</h1><p>{t('auditTrail')}</p></div></div>
      <div className="dashboard-grid">
        <section className="card span-2">
          <SectionHeader title={t('auditTrail')} action={<span className="chip"><ShieldCheck size={13} /> {entries.length}</span>} />
          <div className="history-toolbar">
            <div className="search-box compact"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('search')} /></div>
            <div className="filter-scroll">
              {types.map((tp) => <button key={tp} className={classNames('filter-chip', type === tp && 'active')} onClick={() => setType(tp)}>{tp === 'all' ? t('all') : tp}</button>)}
            </div>
          </div>
          <div className="audit-list">
            {entries.length === 0 && <EmptyState text={t('noResults')} />}
            {entries.map((e) => {
              const actor = users.find((u) => u.id === e.actorId);
              return (
                <div key={`${e.proposal.id}-${e.id}`} className="audit-item">
                  <div className={classNames('timeline-icon', `timeline-${e.type}`)}>
                    {e.type === 'approve' || e.type === 'sign' ? <CheckCircle2 size={14} /> : e.type === 'reject' ? <XCircle size={14} /> : e.type === 'remind' ? <BellRing size={14} /> : e.type === 'escalate' ? <AlertTriangle size={14} /> : e.type === 'submit' ? <FileSignature size={14} /> : <MessageSquare size={14} />}
                  </div>
                  <div className="audit-body">
                    <div className="audit-head">
                      <strong>{lang === 'vi' ? e.action : e.actionEn}</strong>
                      <span><DateText iso={e.at} time /></span>
                    </div>
                    <div className="audit-meta">
                      <span className="person-cell"><Avatar userId={e.actorId} size={20} /> {lang === 'vi' ? actor?.name : actor?.nameEn}</span>
                      <button className="code-link" onClick={() => onOpen(e.proposal.id)}>{e.proposal.code}</button>
                      <StatusBadge status={e.proposal.status} />
                    </div>
                    {(e.detail || e.detailEn) && <p>{lang === 'vi' ? e.detail : e.detailEn}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section className="card">
          <SectionHeader title={t('responsibility')} action={<ShieldCheck size={17} className="icon-orange" />} />
          <div className="accountability-list">
            {accountability.map((a) => (
              <div key={a.user.id} className="accountability-item">
                <Avatar userId={a.user.id} size={34} />
                <div className="accountability-meta">
                  <strong>{lang === 'vi' ? a.user.name : a.user.nameEn}</strong>
                  <span>{t(a.user.department)} · {a.total} {t('actions').toLowerCase()}</span>
                  <div className="accountability-bars">
                    <span className="bar-green" style={{ width: `${Math.min(100, a.approvals * 18)}%` }} />
                    <span className="bar-orange" style={{ width: `${Math.min(100, a.comments * 16)}%` }} />
                    <span className="bar-red" style={{ width: `${Math.min(100, a.reminders * 20)}%` }} />
                  </div>
                </div>
                <div className="accountability-count"><strong>{a.approvals}</strong><span>{t('approved')}</span></div>
              </div>
            ))}
          </div>        </section>
      </div>
    </div>
  );
}