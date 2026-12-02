import { useState } from 'react';
import { AlertTriangle, BellRing, Bot, Check, CheckCircle2, Clock3, FileSignature, MessageSquare, Paperclip, PencilLine, Send, ShieldCheck, Sparkles, TrendingUp, X, XCircle } from 'lucide-react';
import type { Proposal } from '../types';
import { useApp, useT } from '../store/AppContext';
import { Avatar, DateText, EmptyState, Modal, Money, PriorityBadge, ProgressBar, SlaText, SignatureMark, StatusBadge, proposalProgress } from './ui';
import { classNames } from '../lib/i18n';

export function ProposalDetail({
  proposal,
  open,
  onClose,
}: {
  proposal: Proposal | null;
  open: boolean;
  onClose: () => void;
}) {
  const { state, approveProposal, rejectProposal, requestChanges, remindProposal, escalateProposal, addComment, submitProposal, notify, userById } = useApp();
  const t = useT();
  const lang = state.language;
  const [comment, setComment] = useState('');
  const [tab, setTab] = useState<'flow' | 'timeline' | 'ai'>('flow');
  const [aiRunning, setAiRunning] = useState(false);
  const [aiDone, setAiDone] = useState(false);

  if (!proposal) return null;

  const activeStep = proposal.steps.find((s) => s.status === 'in_progress' || s.status === 'changes_requested');
  const canAct = Boolean(activeStep) && proposal.status !== 'draft' && proposal.status !== 'approved' && proposal.status !== 'rejected';
  const progress = proposalProgress(proposal);
  const userName = (id: string) => {
    const u = userById(id);
    return lang === 'vi' ? u.name : u.nameEn;
  };

  const sendComment = () => {
    if (!comment.trim()) return;
    addComment(proposal.id, comment.trim());
    setComment('');
  };

  const runAi = () => {
    setAiRunning(true);
    setAiDone(false);
    window.setTimeout(() => {
      setAiRunning(false);
      setAiDone(true);
      notify(t('aiReviewDone'));
    }, 900);
  };

  return (
    <Modal open={open} onClose={onClose} title={`${proposal.code} · ${t('proposal')}`} width={920}>
      <div className="detail-hero">
        <div>
          <div className="detail-badges">
            <StatusBadge status={proposal.status} />
            <PriorityBadge priority={proposal.priority} />
            <span className="chip">{lang === 'vi' ? proposal.category : proposal.categoryEn}</span>
          </div>
          <h3>{lang === 'vi' ? proposal.title : proposal.titleEn}</h3>
          <p className="detail-summary">{lang === 'vi' ? proposal.summary : proposal.summaryEn}</p>
          <div className="detail-meta">
            <span className="person-cell"><Avatar userId={proposal.creatorId} size={24} /> {userName(proposal.creatorId)} · {t('owner')}</span>
          </div>
        </div>
        <div className="detail-score">
          <div className="score-ring" style={{ ['--score' as string]: `${proposal.aiScore * 3.6}deg` }}>
            <strong>{proposal.aiScore}</strong>
            <span>{t('riskScore')}</span>
          </div>
        </div>
      </div>

      <div className="detail-stats">
        <div><span>{t('amount')}</span><strong><Money amount={proposal.amount} currency={proposal.currency} /></strong></div>
        <div><span>{t('department')}</span><strong>{t(proposal.department)}</strong></div>
        <div><span>{t('dueDate')}</span><strong><DateText iso={proposal.dueAt} /></strong></div>
        <div><span>{lang === 'vi' ? 'Tệp đính kèm' : 'Attachments'}</span><strong><Paperclip size={14} /> {proposal.attachments}</strong></div>
      </div>

      <div className="progress-row">
        <span>{t('progress')}</span>
        <ProgressBar value={progress} tone={proposal.status === 'overdue' ? 'red' : proposal.status === 'approved' ? 'green' : 'orange'} />
        <strong>{progress}%</strong>
      </div>

      <div className="tabs">
        <button className={classNames('tab', tab === 'flow' && 'tab-active')} onClick={() => setTab('flow')}><FileSignature size={15} /> {t('approvalFlow')}</button>
        <button className={classNames('tab', tab === 'timeline' && 'tab-active')} onClick={() => setTab('timeline')}><Clock3 size={15} /> {t('timeline')}</button>
        <button className={classNames('tab', tab === 'ai' && 'tab-active')} onClick={() => setTab('ai')}><Sparkles size={15} /> {t('aiReview')}</button>
      </div>

      {tab === 'flow' && (
        <div className="flow-list">
          {proposal.steps.map((s, index) => {
            const active = s.status === 'in_progress' || s.status === 'changes_requested';
            return (
              <div key={s.id} className={classNames('flow-item', `flow-${s.status}`)}>
                <div className="flow-line"><span className="flow-dot">{s.status === 'approved' ? <Check size={13} /> : s.status === 'rejected' ? <X size={13} /> : index + 1}</span>{index < proposal.steps.length - 1 && <span className="flow-connector" />}</div>
                <div className="flow-content">
                  <div className="flow-top">
                    <strong>{t(s.department)}</strong>
                    <span className={classNames('mini-status', `mini-${s.status}`)}>{t(s.status)}</span>
                  </div>
                  <div className="flow-person"><Avatar userId={s.assigneeId} size={24} /> {t('owner')}: {state.language === 'vi' ? (s.assigneeId === 'u1' ? 'Nguyễn Minh Anh' : s.assigneeId === 'u2' ? 'Trần Quốc Bảo' : s.assigneeId === 'u3' ? 'Lê Thu Hà' : s.assigneeId === 'u4' ? 'Phạm Đức Hùng' : s.assigneeId === 'u5' ? 'Võ Thanh Tâm' : 'Đỗ Hoàng Long') : (s.assigneeId === 'u1' ? 'Minh Anh Nguyen' : s.assigneeId === 'u2' ? 'Quoc Bao Tran' : s.assigneeId === 'u3' ? 'Thu Ha Le' : s.assigneeId === 'u4' ? 'Duc Hung Pham' : s.assigneeId === 'u5' ? 'Thanh Tam Vo' : 'Hoang Long Do')}</div>
                  <div className="flow-meta">
                    <span>{t('dueDate')}: <DateText iso={s.dueAt} time /></span>
                    {s.actedAt && <span>· <DateText iso={s.actedAt} time /></span>}
                  </div>
                  {s.comment && <p className="flow-comment">“{s.comment}”</p>}
                  {s.signature && <SignatureMark name={s.signature} />}
                  {active && <div className="flow-sla"><SlaText proposal={proposal} /></div>}
                </div>
              </div>
            );
          })}
          {!proposal.steps.length && <EmptyState />}
        </div>
      )}

      {tab === 'timeline' && (
        <div className="timeline">
          {proposal.history.map((h) => (
            <div key={h.id} className="timeline-item">
              <div className={classNames('timeline-icon', `timeline-${h.type}`)}>
                {h.type === 'approve' || h.type === 'sign' ? <CheckCircle2 size={14} /> : h.type === 'reject' ? <XCircle size={14} /> : h.type === 'remind' ? <BellRing size={14} /> : h.type === 'escalate' ? <AlertTriangle size={14} /> : <MessageSquare size={14} />}
              </div>
              <div className="timeline-body">
                <div className="timeline-head">
                  <strong>{lang === 'vi' ? h.action : h.actionEn}</strong>
                  <span><DateText iso={h.at} time /></span>
                </div>
                <div className="timeline-actor"><Avatar userId={h.actorId} size={20} /> {state.language === 'vi' ? (h.actorId === 'u1' ? 'Nguyễn Minh Anh' : h.actorId === 'u2' ? 'Trần Quốc Bảo' : h.actorId === 'u3' ? 'Lê Thu Hà' : h.actorId === 'u4' ? 'Phạm Đức Hùng' : h.actorId === 'u5' ? 'Võ Thanh Tâm' : h.actorId === 'u6' ? 'Đỗ Hoàng Long' : 'Hoàng Mai Phương') : (h.actorId === 'u1' ? 'Minh Anh Nguyen' : h.actorId === 'u2' ? 'Quoc Bao Tran' : h.actorId === 'u3' ? 'Thu Ha Le' : h.actorId === 'u4' ? 'Duc Hung Pham' : h.actorId === 'u5' ? 'Thanh Tam Vo' : h.actorId === 'u6' ? 'Hoang Long Do' : 'Mai Phuong Hoang')}</div>
                {(h.detail || h.detailEn) && <p>{lang === 'vi' ? h.detail : h.detailEn}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'ai' && (
        <div className="ai-panel">
          <div className="ai-panel-head"><Bot size={20} /><strong>{t('aiReview')}</strong><span className="chip">AI Score {proposal.aiScore}/100</span></div>
          <p>{lang === 'vi' ? proposal.aiNote : proposal.aiNoteEn}</p>
          <div className="ai-checks">
            <div><ShieldCheck size={16} /> {lang === 'vi' ? 'Kiểm tra chính sách & hạn mức' : 'Policy & threshold check'}</div>
            <div><TrendingUp size={16} /> {lang === 'vi' ? 'Dự báo SLA & rủi ro trễ' : 'SLA & delay risk forecast'}</div>
            <div><FileSignature size={16} /> {lang === 'vi' ? 'Đề xuất luồng ký phù hợp' : 'Recommended signing route'}</div>
          </div>
          <button className="btn btn-secondary" onClick={runAi} disabled={aiRunning}>
            <Sparkles size={15} /> {aiRunning ? t('aiThinking') : t('runAiReview')}
          </button>
          {aiDone && <div className="ai-success"><CheckCircle2 size={16} /> {t('aiReviewDone')}</div>}
        </div>
      )}

      <div className="comment-box">
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder={t('addComment')} rows={2} />
        <button className="btn btn-ghost" onClick={sendComment}><Send size={15} /> {t('send')}</button>
      </div>

      <div className="detail-actions">
        {proposal.status === 'draft' && (
          <button className="btn btn-primary" onClick={() => { submitProposal(proposal.id); notify(t('submittedToast')); onClose(); }}><Send size={15} /> {t('submit')}</button>
        )}
        {canAct && (
          <>
            <button className="btn btn-success" onClick={() => { approveProposal(proposal.id, comment || undefined); notify(t('approvedToast')); setComment(''); onClose(); }}><Check size={15} /> {t('approve')} & {t('sign')}</button>
            <button className="btn btn-warning" onClick={() => { requestChanges(proposal.id, comment || undefined); notify(t('changesToast')); setComment(''); onClose(); }}><PencilLine size={15} /> {t('requestChanges')}</button>
            <button className="btn btn-danger" onClick={() => { rejectProposal(proposal.id, comment || undefined); notify(t('rejectedToast')); setComment(''); onClose(); }}><X size={15} /> {t('reject')}</button>
          </>
        )}
        <button className="btn btn-ghost" onClick={() => { remindProposal(proposal.id); notify(t('reminderSent'), 'info'); }}><BellRing size={15} /> {t('remind')}</button>
        {(proposal.status === 'overdue' || proposal.status === 'in_review') && (
          <button className="btn btn-ghost" onClick={() => { escalateProposal(proposal.id); notify(t('escalatedToast'), 'info'); }}><AlertTriangle size={15} /> {t('escalate')}</button>
        )}
      </div>
    </Modal>
  );
}