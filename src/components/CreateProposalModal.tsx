import { useState } from 'react';
import { Sparkles, Send, Save } from 'lucide-react';
import { useApp, useT } from '../store/AppContext';
import { Modal } from './ui';
import type { Priority } from '../types';

export function CreateProposalModal({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated: (id: string) => void }) {
  const { createProposal, notify } = useApp();
  const t = useT();
  const [form, setForm] = useState({
    title: '',
    titleEn: '',
    summary: '',
    summaryEn: '',
    category: 'Ngân sách Marketing',
    categoryEn: 'Marketing Budget',
    amount: 500000000,
    priority: 'medium' as Priority,
    dueAt: new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10),
  });
  const [error, setError] = useState('');

  const set = (key: string, value: string | number) => setForm((f) => ({ ...f, [key]: value }));

  const submit = (asDraft: boolean) => {
    if (!form.title.trim() || !form.summary.trim() || !form.amount) {
      setError(t('required'));
      return;
    }
    const proposal = createProposal({
      ...form,
      dueAt: new Date(form.dueAt + 'T17:00:00+07:00').toISOString(),
      submit: !asDraft,
    });
    notify(asDraft ? t('createdToast') : t('submittedToast'));
    onClose();
    onCreated(proposal.id);
    setForm((f) => ({ ...f, title: '', titleEn: '', summary: '', summaryEn: '' }));
    setError('');
  };

  return (
    <Modal open={open} onClose={onClose} title={t('createTitle')} width={760}>
      <div className="form-grid">
        <label className="field span-2"><span>{t('fieldTitle')} *</span><input value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="VD: Ngân sách chiến dịch Q4…" /></label>
        <label className="field span-2"><span>{t('fieldTitleEn')}</span><input value={form.titleEn} onChange={(e) => set('titleEn', e.target.value)} placeholder="e.g. Q4 campaign budget…" /></label>
        <label className="field span-2"><span>{t('fieldSummary')} *</span><textarea rows={3} value={form.summary} onChange={(e) => set('summary', e.target.value)} /></label>
        <label className="field span-2"><span>Summary (English)</span><textarea rows={2} value={form.summaryEn} onChange={(e) => set('summaryEn', e.target.value)} /></label>
        <label className="field"><span>{t('fieldCategory')}</span>
          <select value={form.category} onChange={(e) => { set('category', e.target.value); const map: Record<string, string> = { 'Ngân sách Marketing': 'Marketing Budget', 'Hợp đồng & Sự kiện': 'Contract & Events', 'Nội dung & Sáng tạo': 'Content & Creative', 'Chính sách Kinh doanh': 'Sales Policy', 'Vận hành Sản xuất': 'Production Operations', 'Truyền thông Nội bộ': 'Internal Communications' }; set('categoryEn', map[e.target.value] ?? e.target.value); }}>
            {['Ngân sách Marketing', 'Hợp đồng & Sự kiện', 'Nội dung & Sáng tạo', 'Chính sách Kinh doanh', 'Vận hành Sản xuất', 'Truyền thông Nội bộ'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label className="field"><span>{t('fieldPriority')}</span>
          <select value={form.priority} onChange={(e) => set('priority', e.target.value)}>
            {(['low', 'medium', 'high', 'urgent'] as Priority[]).map((p) => <option key={p} value={p}>{t(p)}</option>)}
          </select>
        </label>
        <label className="field"><span>{t('fieldAmount')}</span><input type="number" min={0} step={1000000} value={form.amount} onChange={(e) => set('amount', Number(e.target.value))} /></label>
        <label className="field"><span>{t('fieldDue')}</span><input type="date" value={form.dueAt} onChange={(e) => set('dueAt', e.target.value)} /></label>
      </div>
      <div className="ai-suggest"><Sparkles size={17} /><div><strong>{t('aiSuggest')}</strong><p>{t('aiSuggestBody')}</p></div></div>
      {error && <div className="form-error">{error}</div>}
      <div className="modal-footer">
        <button className="btn btn-ghost" onClick={onClose}>{t('cancel')}</button>
        <button className="btn btn-secondary" onClick={() => submit(true)}><Save size={15} /> {t('saveDraft')}</button>
        <button className="btn btn-primary" onClick={() => submit(false)}><Send size={15} /> {t('submit')}</button>
      </div>
    </Modal>
  );
}