import { useMemo, useRef, useState } from 'react';
import { Bot, Send, Sparkles, User, AlertTriangle, CheckCircle2, FileSignature, TrendingUp, Lightbulb } from 'lucide-react';
import { useApp, useT, users } from '../store/AppContext';
import { Money, SectionHeader } from '../components/ui';
import { classNames } from '../lib/i18n';
import aiAssistantIllustration from '../assets/illustrations/ai-assistant.webp';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  cards?: Array<{ title: string; body: string; tone?: string }>;
}

const suggestions = {
  vi: ['Đề xuất nào đang quá hạn?', 'Tóm tắt tiến độ ngân sách Q4', 'Soạn tờ trình ngân sách Q4', 'Ai đang là nút thắt phê duyệt?'],
  en: ['Which proposals are overdue?', 'Summarize Q4 budget progress', 'Draft a Q4 budget memo', 'Who is the approval bottleneck?'],
};

export function AIAssistant({ onOpen }: { onOpen: (id: string) => void }) {
  const { state } = useApp();
  const t = useT();
  const lang = state.language;
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: lang === 'vi'
        ? 'Xin chào! Tôi là trợ lý AI Workflow. Tôi có thể phân tích tiến độ, phát hiện rủi ro SLA, xác định nút thắt và soạn nháp tờ trình từ dữ liệu hiện có.'
        : 'Hello! I am your AI Workflow assistant. I can analyze progress, detect SLA risks, identify bottlenecks, and draft memos from live data.',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  const overdue = state.proposals.filter((p) => p.status === 'overdue');
  const pending = state.proposals.filter((p) => ['pending', 'in_review', 'changes_requested'].includes(p.status));

  const answer = (q: string): Message => {
    const lower = q.toLowerCase();
    if (lower.includes('quá hạn') || lower.includes('overdue') || lower.includes('trễ')) {
      return {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: lang === 'vi'
          ? `Hiện có ${overdue.length} đề xuất quá hạn và ${pending.length} đề xuất đang chờ xử lý. Tôi khuyến nghị nhắc việc ngay và leo thang các hồ sơ quá 24 giờ.`
          : `There are ${overdue.length} overdue proposals and ${pending.length} awaiting action. I recommend immediate reminders and escalation for items over 24 hours.`,
        cards: overdue.map((p) => ({ title: `${p.code} · ${lang === 'vi' ? p.title : p.titleEn}`, body: lang === 'vi' ? p.aiNote : p.aiNoteEn, tone: 'red' })),
      };
    }
    if (lower.includes('q4') || lower.includes('ngân sách') || lower.includes('budget')) {
      const p = state.proposals.find((x) => x.id === 'p1') ?? state.proposals[0];
      return {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: lang === 'vi'
          ? `Tờ trình ${p.code} đang ở bước Tài chính, tiến độ ${Math.round((p.steps.filter((s) => s.status === 'approved').length / p.steps.length) * 100)}%. Rủi ro chính: ngân sách vượt định mức 12%. Đề xuất hành động: bổ sung ROI, xác nhận công suất Sản xuất, sau đó trình Giám đốc.`
          : `Memo ${p.code} is at Finance, ${Math.round((p.steps.filter((s) => s.status === 'approved').length / p.steps.length) * 100)}% complete. Key risk: budget exceeds threshold by 12%. Next actions: add ROI, confirm Production capacity, then submit to the Board.`,
        cards: [
          { title: lang === 'vi' ? 'Rủi ro' : 'Risk', body: lang === 'vi' ? p.aiNote : p.aiNoteEn, tone: 'orange' },
          { title: lang === 'vi' ? 'Giá trị' : 'Amount', body: `${p.amount.toLocaleString()} VND`, tone: 'blue' },
        ],
      };
    }
    if (lower.includes('soạn') || lower.includes('draft') || lower.includes('tờ trình')) {
      return {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: lang === 'vi'
          ? 'Dưới đây là dàn ý tờ trình do AI tạo. Bạn có thể dùng nút “Tạo đề xuất” để đưa vào luồng duyệt.'
          : 'Here is an AI-generated memo outline. Use “New proposal” to put it into the approval workflow.',
        cards: [
          { title: lang === 'vi' ? '1. Mục tiêu' : '1. Objective', body: lang === 'vi' ? 'Tăng nhận diện và tạo 250 leads B2B chất lượng cho dây chuyền đóng gói thông minh trong Q4.' : 'Build awareness and generate 250 qualified B2B leads for the smart packaging line in Q4.' },
          { title: lang === 'vi' ? '2. Ngân sách' : '2. Budget', body: lang === 'vi' ? '2,85 tỷ VND: 45% digital, 30% demo nhà máy, 15% content, 10% đo lường.' : 'VND 2.85B: 45% digital, 30% factory demo, 15% content, 10% measurement.' },
          { title: lang === 'vi' ? '3. Luồng duyệt' : '3. Approval route', body: lang === 'vi' ? 'Marketing → Tài chính → Sản xuất → Ban Giám đốc. SLA 48h/bước.' : 'Marketing → Finance → Production → Board. SLA 48h/step.' },
        ],
      };
    }
    if (lower.includes('nút thắt') || lower.includes('bottleneck') || lower.includes('ai đang')) {
      return {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: lang === 'vi'
          ? 'Phân tích lịch sử xử lý cho thấy Tài chính là nút thắt chính: 2 bước đang mở, 1 bước quá hạn. Thời gian phản hồi trung bình 26 giờ, cao hơn SLA mục tiêu.'
          : 'Workflow history shows Finance is the main bottleneck: 2 open steps, 1 overdue. Average response is 26h, above the target SLA.',
        cards: [{ title: lang === 'vi' ? 'Khuyến nghị' : 'Recommendation', body: lang === 'vi' ? 'Ủy quyền phê duyệt cho phó phòng và bật auto-escalation sau 24h.' : 'Delegate approval to the deputy and enable auto-escalation after 24h.', tone: 'orange' }],
      };
    }
    return {
      id: `a-${Date.now()}`,
      role: 'assistant',
      content: lang === 'vi'
        ? `Tôi đã rà soát ${state.proposals.length} đề xuất: ${pending.length} đang xử lý, ${overdue.length} quá hạn, ${state.proposals.filter((p) => p.status === 'approved').length} đã duyệt. Hãy hỏi cụ thể hơn về tiến độ, ngân sách, SLA hoặc soạn tờ trình.`
        : `I reviewed ${state.proposals.length} proposals: ${pending.length} in progress, ${overdue.length} overdue, ${state.proposals.filter((p) => p.status === 'approved').length} approved. Ask me about progress, budget, SLA, or drafting a memo.`,
    };
  };

  const send = (text?: string) => {
    const q = (text ?? input).trim();
    if (!q || thinking) return;
    const userMsg: Message = { id: `u-${Date.now()}`, role: 'user', content: q };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setThinking(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, answer(q)]);
      setThinking(false);
      window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    }, 700);
  };

  return (
    <div className="page ai-page">
      <div className="page-heading"><div><h1>{t('aiAssistantTitle')}</h1><p>{t('aiAssistantSub')}</p></div><span className="chip chip-ai"><Sparkles size={14} /> AI Copilot</span></div>
      <div className="ai-layout">
        <section className="card chat-card">
          <div className="chat-messages">
            {messages.map((m) => (
              <div key={m.id} className={classNames('chat-message', m.role === 'user' ? 'chat-user' : 'chat-assistant')}>
                <div className="chat-avatar">{m.role === 'user' ? <User size={16} /> : <Bot size={16} />}</div>
                <div className="chat-content">
                  <p>{m.content}</p>
                  {m.cards && <div className="chat-cards">{m.cards.map((c, i) => <div key={i} className={classNames('chat-card-item', c.tone && `chat-card-${c.tone}`)}><strong>{c.title}</strong><span>{c.body}</span></div>)}</div>}
                </div>
              </div>
            ))}
            {thinking && <div className="chat-message chat-assistant"><div className="chat-avatar"><Bot size={16} /></div><div className="chat-content thinking"><span /><span /><span /> {t('aiThinking')}</div></div>}
            <div ref={endRef} />
          </div>
          <div className="chat-suggestions">
            {suggestions[lang].map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}
          </div>
          <div className="chat-input">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder={t('askPlaceholder')} />
            <button className="btn btn-primary" onClick={() => send()} disabled={thinking}><Send size={16} /></button>
          </div>
        </section>
        <aside className="ai-sidebar">
          <div className="card ai-visual-card">
            <img src={aiAssistantIllustration} alt={lang === 'vi' ? 'Trợ lý AI điều phối workflow' : 'AI workflow assistant illustration'} />
            <div className="ai-visual-caption"><Sparkles size={14} /> {t('aiAssistantSub')}</div>
          </div>
          <div className="card">
            <SectionHeader title={t('aiSources')} action={<Sparkles size={16} className="icon-orange" />} />
            <div className="source-list">
              <div><FileSignature size={15} /><span>{state.proposals.length} {t('nav_proposals').toLowerCase()}</span></div>
              <div><TrendingUp size={15} /><span>{state.proposals.reduce((s, p) => s + p.history.length, 0)} {t('auditTrail').toLowerCase()}</span></div>
              <div><AlertTriangle size={15} /><span>{overdue.length} {t('overdue').toLowerCase()}</span></div>
              <div><CheckCircle2 size={15} /><span>{users.length} {t('owner').toLowerCase()}</span></div>
            </div>
          </div>
          <div className="card">
            <SectionHeader title={t('aiInsight')} action={<Lightbulb size={16} className="icon-orange" />} />
            <div className="ai-tip-list">
              {overdue.slice(0, 3).map((p) => <button key={p.id} onClick={() => onOpen(p.id)}><strong>{p.code}</strong><span>{lang === 'vi' ? p.title : p.titleEn}</span></button>)}
              {overdue.length === 0 && <p className="muted">{t('empty')}</p>}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}