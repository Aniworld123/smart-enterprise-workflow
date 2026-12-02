import { useMemo } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Clock3, GitBranch, Users } from 'lucide-react';
import { useApp, useT, users } from '../store/AppContext';
import { Avatar, ProgressBar, SectionHeader, SlaText, StatusBadge } from '../components/ui';
import { classNames } from '../lib/i18n';

const departments = ['marketing', 'sales', 'finance', 'production', 'board'] as const;

export function Tracking({ onOpen }: { onOpen: (id: string) => void }) {
  const { state } = useApp();
  const t = useT();
  const lang = state.language;

  const matrix = useMemo(() => {
    return state.proposals.map((p) => ({
      proposal: p,
      cells: departments.map((dept) => p.steps.find((s) => s.department === dept)),
    }));
  }, [state.proposals]);

  const perf = departments.map((dept) => {
    const steps = state.proposals.flatMap((p) => p.steps.filter((s) => s.department === dept));
    const approved = steps.filter((s) => s.status === 'approved').length;
    const active = steps.filter((s) => s.status === 'in_progress').length;
    const overdue = steps.filter((s) => s.status === 'in_progress' && new Date(s.dueAt).getTime() < Date.now()).length;
    const rate = steps.length ? Math.round((approved / steps.length) * 100) : 0;
    return { dept, total: steps.length, approved, active, overdue, rate };
  });

  return (
    <div className="page">
      <div className="page-heading"><div><h1>{t('nav_tracking')}</h1><p>{t('deptProgress')}</p></div></div>
      <div className="dept-summary-grid">
        {perf.map((d) => (
          <div key={d.dept} className="card dept-summary">
            <div className="dept-summary-head"><strong>{t(d.dept)}</strong><span className={classNames('chip', d.overdue > 0 && 'chip-danger')}>{d.overdue > 0 ? `${d.overdue} ${t('overdue')}` : t('onTimeRate')}</span></div>
            <div className="dept-big">{d.rate}%</div>
            <ProgressBar value={d.rate} tone={d.rate >= 60 ? 'green' : d.rate >= 35 ? 'orange' : 'red'} />
            <div className="dept-summary-meta"><span><CheckCircle2 size={13} /> {d.approved} {t('done')}</span><span><Clock3 size={13} /> {d.active} {t('inProgress')}</span></div>
          </div>
        ))}
      </div>

      <section className="card">
        <SectionHeader title={t('responsibility')} action={<span className="chip"><Users size={13} /> {users.length} {t('owner').toLowerCase()}</span>} />
        <div className="matrix-wrap">
          <table className="matrix">
            <thead><tr><th>{t('proposal')}</th>{departments.map((d) => <th key={d}>{t(d)}</th>)}<th>{t('progress')}</th></tr></thead>
            <tbody>
              {matrix.map(({ proposal, cells }) => {
                const done = proposal.steps.filter((s) => s.status === 'approved').length;
                const pct = Math.round((done / proposal.steps.length) * 100);
                return (
                  <tr key={proposal.id}>
                    <td><button className="cell-title as-button" onClick={() => onOpen(proposal.id)}><strong>{lang === 'vi' ? proposal.title : proposal.titleEn}</strong><span>{proposal.code}</span></button></td>
                    {cells.map((s, i) => (
                      <td key={i}>
                        {!s ? <span className="matrix-na">—</span> : (
                          <div className={classNames('matrix-cell', `matrix-${s.status}`)} title={`${t(s.status)} · ${s.dueAt}`}>
                            <Avatar userId={s.assigneeId} size={24} />
                            <span>{s.status === 'approved' ? <CheckCircle2 size={12} /> : s.status === 'rejected' ? '×' : s.status === 'in_progress' ? <Clock3 size={12} /> : s.status === 'changes_requested' ? '!' : '·'}</span>
                          </div>
                        )}
                      </td>
                    ))}
                    <td><div className="table-progress"><ProgressBar value={pct} tone={proposal.status === 'approved' ? 'green' : proposal.status === 'overdue' ? 'red' : 'orange'} /><span>{pct}%</span></div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="card span-2">
          <SectionHeader title={t('overdueAlerts')} action={<AlertTriangle size={17} className="icon-red" />} />
          <div className="handoff-list">
            {state.proposals.filter((p) => p.status !== 'approved' && p.status !== 'draft').map((p) => {
              const activeIndex = p.steps.findIndex((s) => s.status === 'in_progress' || s.status === 'changes_requested');
              const active = p.steps[activeIndex];
              const next = p.steps[activeIndex + 1];
              if (!active) return null;
              const late = new Date(active.dueAt).getTime() < Date.now();
              return (
                <div key={p.id} className={classNames('handoff-item', late && 'handoff-late')}>
                  <div className="handoff-main">
                    <StatusBadge status={p.status} />
                    <button className="cell-title as-button" onClick={() => onOpen(p.id)}><strong>{lang === 'vi' ? p.title : p.titleEn}</strong><span>{p.code}</span></button>
                  </div>
                  <div className="handoff-flow">
                    <span className="handoff-node"><Avatar userId={active.assigneeId} size={26} /> {t(active.department)}</span>
                    <ArrowRight size={15} />
                    <span className="handoff-node muted-node">{next ? <><Avatar userId={next.assigneeId} size={26} /> {t(next.department)}</> : <><CheckCircle2 size={15} /> {t('done')}</>}</span>
                  </div>
                  <SlaText proposal={p} />
                </div>
              );
            })}
          </div>
        </section>
        <section className="card">
          <SectionHeader title={t('performance')} action={<GitBranch size={17} className="icon-orange" />} />
          <div className="performance-list">
            {perf.map((d) => (
              <div key={d.dept} className="performance-item">
                <div><strong>{t(d.dept)}</strong><span>{d.total} {t('handled').toLowerCase()}</span></div>
                <div className="performance-score"><strong>{Math.max(1, 4 - d.overdue * 0.5).toFixed(1)}h</strong><span>{t('avgResponse')}</span></div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}