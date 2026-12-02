import { AlertTriangle, ArrowRight, CheckCircle2, Clock3, FileSignature, TrendingUp, Wallet, Sparkles, BellRing, GitBranch } from 'lucide-react';
import { useApp, useT, users } from '../store/AppContext';
import { Avatar, DateText, KpiCard, Money, PriorityBadge, ProgressBar, SectionHeader, SlaText, StatusBadge, proposalProgress } from '../components/ui';
import type { PageKey } from '../components/Layout';
import dashboardHero from '../assets/illustrations/dashboard-hero.webp';

export function Dashboard({ onNavigate, onOpenProposal }: { onNavigate: (p: PageKey) => void; onOpenProposal: (id: string) => void }) {
  const { state } = useApp();
  const t = useT();
  const lang = state.language;
  const proposals = state.proposals;
  const pending = proposals.filter((p) => ['pending', 'in_review', 'changes_requested'].includes(p.status));
  const overdue = proposals.filter((p) => p.status === 'overdue' || (p.steps.some((s) => s.status === 'in_progress' && new Date(s.dueAt).getTime() < Date.now()) && !['approved', 'rejected', 'draft'].includes(p.status)));
  const approved = proposals.filter((p) => p.status === 'approved');
  const budget = proposals.filter((p) => !['rejected', 'draft'].includes(p.status)).reduce((sum, p) => sum + p.amount, 0);
  const queue = proposals.filter((p) => p.steps.some((s) => s.status === 'in_progress' && s.assigneeId === state.currentUserId));

  const deptStats = (['marketing', 'sales', 'finance', 'production', 'board'] as const).map((dept) => {
    const related = proposals.filter((p) => p.steps.some((s) => s.department === dept));
    const done = related.filter((p) => p.steps.find((s) => s.department === dept)?.status === 'approved').length;
    const active = related.filter((p) => p.steps.find((s) => s.department === dept)?.status === 'in_progress').length;
    return { dept, total: related.length, done, active, rate: related.length ? Math.round((done / related.length) * 100) : 0 };
  });

  return (
    <div className="page">
      <section className="hero-banner">
        <div className="hero-copy">
          <span className="chip hero-chip"><Sparkles size={14} /> {t('aiInsight')}</span>
          <h1>{t('welcome')}, {lang === 'vi' ? 'Minh Anh' : 'Minh Anh'} 👋</h1>
          <p>{t('welcomeSub')}</p>
          <div className="heading-actions">
            <span className="chip"><Clock3 size={14} /> <DateText iso={new Date().toISOString()} /></span>
            <button className="btn btn-secondary" onClick={() => onNavigate('tracking')}><GitBranch size={15} /> {t('nav_tracking')}</button>
          </div>
        </div>
        <div className="hero-art">
          <img src={dashboardHero} alt={lang === 'vi' ? 'Minh họa nhà máy thông minh và luồng phê duyệt' : 'Smart factory and approval workflow illustration'} />
        </div>
      </section>

      <div className="kpi-grid">
        <KpiCard label={t('kpi_total')} value={proposals.length} sub={`${pending.length} ${t('filterPending').toLowerCase()}`} icon={<FileSignature size={20} />} tone="orange" />
        <KpiCard label={t('kpi_pending')} value={pending.length} sub={`${queue.length} ${t('approvalQueue').toLowerCase()}`} icon={<Clock3 size={20} />} tone="blue" />
        <KpiCard label={t('kpi_overdue')} value={overdue.length} sub={t('overdueAlerts')} icon={<AlertTriangle size={20} />} tone="red" />
        <KpiCard label={t('kpi_approved')} value={approved.length} sub={`${Math.round((approved.length / Math.max(1, proposals.length)) * 100)}%`} icon={<CheckCircle2 size={20} />} tone="green" />
        <KpiCard label={t('kpi_budget')} value={<Money amount={budget} />} sub="VND" icon={<Wallet size={20} />} tone="purple" />
        <KpiCard label={t('kpi_cycle')} value={`2.4 ${t('days')}`} sub="-18% MoM" icon={<TrendingUp size={20} />} tone="teal" />
      </div>

      <div className="dashboard-grid">
        <section className="card span-2">
          <SectionHeader title={t('recentProposals')} action={<button className="link-btn" onClick={() => onNavigate('proposals')}>{t('viewAll')} <ArrowRight size={14} /></button>} />
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>{t('proposal')}</th><th>{t('owner')}</th><th>{t('amount')}</th><th>{t('status')}</th><th>{t('dueDate')}</th><th>{t('progress')}</th></tr></thead>
              <tbody>
                {proposals.slice(0, 6).map((p) => (
                  <tr key={p.id} onClick={() => onOpenProposal(p.id)}>
                    <td><div className="cell-title"><strong>{lang === 'vi' ? p.title : p.titleEn}</strong><span>{p.code} · {lang === 'vi' ? p.category : p.categoryEn}</span></div></td>
                    <td><div className="person-cell"><Avatar userId={p.creatorId} size={28} /><span>{lang === 'vi' ? users.find((u) => u.id === p.creatorId)?.name : users.find((u) => u.id === p.creatorId)?.nameEn}</span></div></td>
                    <td><Money amount={p.amount} currency={p.currency} /></td>
                    <td><StatusBadge status={p.status} /></td>
                    <td><SlaText proposal={p} /></td>
                    <td><div className="table-progress"><ProgressBar value={proposalProgress(p)} tone={p.status === 'approved' ? 'green' : p.status === 'overdue' ? 'red' : 'orange'} /><span>{proposalProgress(p)}%</span></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <SectionHeader title={t('aiInsight')} action={<Sparkles size={17} className="icon-orange" />} />
          <div className="ai-insight-card">
            <p>{t('aiInsightBody')}</p>
            <ul>
              <li><AlertTriangle size={14} /> {lang === 'vi' ? '2 hợp đồng có nguy cơ vi phạm SLA' : '2 contracts at SLA breach risk'}</li>
              <li><TrendingUp size={14} /> {lang === 'vi' ? 'Chu kỳ duyệt giảm 18% so với tháng trước' : 'Approval cycle down 18% MoM'}</li>
              <li><CheckCircle2 size={14} /> {lang === 'vi' ? '4 hồ sơ đủ điều kiện phê duyệt nhanh' : '4 dossiers eligible for fast-track'}</li>
            </ul>
            <button className="btn btn-primary btn-block" onClick={() => onNavigate('ai')}>{t('nav_ai')} <ArrowRight size={15} /></button>
          </div>
          <div className="mini-chart">
            {[42, 58, 47, 72, 65, 88, 79].map((v, i) => <span key={i} style={{ height: `${v}%` }} title={`${v}`} />)}
          </div>
          <div className="chart-labels"><span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span></div>
        </section>

        <section className="card">
          <SectionHeader title={t('approvalQueue')} action={<span className="chip">{queue.length}</span>} />
          <div className="queue-list">
            {queue.length === 0 && <div className="empty-state">{t('empty')}</div>}
            {queue.map((p) => (
              <button key={p.id} className="queue-item" onClick={() => onOpenProposal(p.id)}>
                <div className="queue-icon"><FileSignature size={17} /></div>
                <div className="queue-body">
                  <strong>{lang === 'vi' ? p.title : p.titleEn}</strong>
                  <span>{p.code} · <Money amount={p.amount} currency={p.currency} /></span>
                  <SlaText proposal={p} />
                </div>
                <PriorityBadge priority={p.priority} />
              </button>
            ))}
          </div>
        </section>

        <section className="card span-2">
          <SectionHeader title={t('deptProgress')} action={<button className="link-btn" onClick={() => onNavigate('tracking')}>{t('viewAll')} <ArrowRight size={14} /></button>} />
          <div className="dept-grid">
            {deptStats.map((d) => (
              <div key={d.dept} className="dept-card">
                <div className="dept-head"><strong>{t(d.dept)}</strong><span>{d.rate}%</span></div>
                <ProgressBar value={d.rate} tone={d.rate >= 70 ? 'green' : d.rate >= 40 ? 'orange' : 'red'} />
                <div className="dept-meta"><span>{d.done}/{d.total} {t('done')}</span><span>{d.active} {t('inProgress')}</span></div>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <SectionHeader title={t('overdueAlerts')} action={<BellRing size={17} className="icon-red" />} />
          <div className="alert-list">
            {overdue.length === 0 && <div className="empty-state">{t('empty')}</div>}
            {overdue.map((p) => (
              <div key={p.id} className="alert-item">
                <AlertTriangle size={16} />
                <div>
                  <strong>{lang === 'vi' ? p.title : p.titleEn}</strong>
                  <span>{p.code} · <SlaText proposal={p} /></span>
                </div>
                <button className="btn btn-sm btn-ghost" onClick={() => onOpenProposal(p.id)}>{t('view')}</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}