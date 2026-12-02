import { useState } from 'react';
import { BellRing, Clock3, Languages, Moon, RotateCcw, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { useApp, useT } from '../store/AppContext';
import { SectionHeader } from '../components/ui';
import { seedNotifications, seedProposals } from '../data/seed';

export function Settings() {
  const { state, setLanguage, toggleDarkMode, notify } = useApp();
  const t = useT();
  const lang = state.language;
  const [autoRemind, setAutoRemind] = useState(true);
  const [autoEscalate, setAutoEscalate] = useState(true);
  const [sla, setSla] = useState(48);

  const reset = () => {
    localStorage.removeItem('smart-enterprise-workflow-v1');
    notify(lang === 'vi' ? 'Đã khôi phục dữ liệu mẫu. Tải lại trang…' : 'Demo data restored. Reloading…', 'info');
    window.setTimeout(() => window.location.reload(), 700);
  };

  return (
    <div className="page narrow-page">
      <div className="page-heading"><div><h1>{t('settings')}</h1><p>{t('tagline')}</p></div></div>
      <div className="settings-grid">
        <section className="card">
          <SectionHeader title={t('language')} action={<Languages size={17} className="icon-orange" />} />
          <div className="setting-row">
            <div><strong>{t('language')}</strong><p>English / Tiếng Việt</p></div>
            <div className="segmented">
              <button className={lang === 'vi' ? 'active' : ''} onClick={() => setLanguage('vi')}>Tiếng Việt</button>
              <button className={lang === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>English</button>
            </div>
          </div>
          <div className="setting-row">
            <div><strong>{lang === 'vi' ? 'Giao diện' : 'Appearance'}</strong><p>{lang === 'vi' ? 'Tone cam trắng / tối' : 'Orange-white / dark'}</p></div>
            <button className="btn btn-secondary" onClick={toggleDarkMode}>{state.darkMode ? <Sun size={15} /> : <Moon size={15} />} {state.darkMode ? 'Light' : 'Dark'}</button>
          </div>
        </section>
        <section className="card">
          <SectionHeader title={t('workflowPolicy')} action={<Clock3 size={17} className="icon-orange" />} />
          <p className="muted">{t('policyBody')}</p>
          <div className="setting-row"><div><strong>SLA / {lang === 'vi' ? 'bước' : 'step'}</strong><p>{sla}h</p></div><input type="range" min={12} max={96} step={12} value={sla} onChange={(e) => setSla(Number(e.target.value))} /></div>
          <div className="setting-row"><div><strong>{t('aiAuto')}</strong><p>{lang === 'vi' ? 'Nhắc sau 4 giờ quá hạn' : 'Remind after 4h overdue'}</p></div><button className={autoRemind ? 'toggle on' : 'toggle'} onClick={() => setAutoRemind((v) => !v)}><span /></button></div>
          <div className="setting-row"><div><strong>{t('aiEscalation')}</strong><p>{lang === 'vi' ? 'Leo thang sau 24 giờ' : 'Escalate after 24h'}</p></div><button className={autoEscalate ? 'toggle on' : 'toggle'} onClick={() => setAutoEscalate((v) => !v)}><span /></button></div>
        </section>
        <section className="card">
          <SectionHeader title={t('aiReview')} action={<Sparkles size={17} className="icon-orange" />} />
          <div className="ai-panel compact-ai">
            <div><ShieldCheck size={16} /> {lang === 'vi' ? 'Kiểm tra hạn mức tự động' : 'Automatic threshold checks'}</div>
            <div><BellRing size={16} /> {lang === 'vi' ? 'Dự báo rủi ro SLA' : 'SLA risk prediction'}</div>
            <div><Sparkles size={16} /> {lang === 'vi' ? 'Gợi ý luồng duyệt theo giá trị' : 'Value-based workflow suggestions'}</div>
          </div>
        </section>
        <section className="card danger-zone">
          <SectionHeader title={lang === 'vi' ? 'Dữ liệu demo' : 'Demo data'} action={<RotateCcw size={17} />} />
          <p className="muted">{lang === 'vi' ? 'Khôi phục toàn bộ đề xuất, thông báo và lịch sử về dữ liệu mẫu ban đầu.' : 'Restore proposals, notifications, and history to the original seed data.'}</p>
          <button className="btn btn-danger" onClick={reset}><RotateCcw size={15} /> {lang === 'vi' ? 'Khôi phục dữ liệu mẫu' : 'Reset demo data'}</button>
          <span className="muted small">{seedProposals.length} proposals · {seedNotifications.length} notifications</span>
        </section>
      </div>
    </div>
  );
}