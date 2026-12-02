import { ReactNode, useState } from 'react';
import {
  LayoutDashboard,
  FileSignature,
  CheckSquare,
  GitBranch,
  History,
  Bell,
  Sparkles,
  Search,
  Plus,
  Sun,
  Moon,
  Languages,
  Menu,
  X,
  ChevronRight,
  Settings,
} from 'lucide-react';
import { useApp, useT } from '../store/AppContext';
import { Avatar } from './ui';
import { classNames } from '../lib/i18n';

export type PageKey = 'dashboard' | 'proposals' | 'approvals' | 'tracking' | 'history' | 'notifications' | 'ai' | 'settings';

const navItems: Array<{ key: PageKey; icon: typeof LayoutDashboard; label: string; badge?: 'unread' }> = [
  { key: 'dashboard', icon: LayoutDashboard, label: 'nav_dashboard' },
  { key: 'proposals', icon: FileSignature, label: 'nav_proposals' },
  { key: 'approvals', icon: CheckSquare, label: 'nav_approvals' },
  { key: 'tracking', icon: GitBranch, label: 'nav_tracking' },
  { key: 'history', icon: History, label: 'nav_history' },
  { key: 'notifications', icon: Bell, label: 'nav_notifications', badge: 'unread' },
  { key: 'ai', icon: Sparkles, label: 'nav_ai' },
  { key: 'settings', icon: Settings, label: 'settings' },
];

export function Layout({
  page,
  onNavigate,
  onCreate,
  onSearch,
  children,
}: {
  page: PageKey;
  onNavigate: (page: PageKey) => void;
  onCreate: () => void;
  onSearch: (q: string) => void;
  children: ReactNode;
}) {
  const { state, setLanguage, toggleDarkMode, unreadCount, currentUser } = useApp();
  const t = useT();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');

  const submitSearch = (value: string) => {
    setQuery(value);
    onSearch(value);
    if (value.trim()) onNavigate('proposals');
  };

  return (
    <div className="app-shell">
      <aside className={classNames('sidebar', mobileOpen && 'sidebar-open')}>
        <div className="brand">
          <div className="brand-mark">S</div>
          <div>
            <div className="brand-name">Smart Enterprise</div>
            <div className="brand-sub">Workflow AI</div>
          </div>
          <button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)}><X size={18} /></button>
        </div>
        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                className={classNames('nav-item', page === item.key && 'nav-item-active')}
                onClick={() => {
                  onNavigate(item.key);
                  setMobileOpen(false);
                }}
              >
                <Icon size={18} />
                <span>{t(item.label)}</span>
                {item.badge === 'unread' && unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
                {page === item.key && <ChevronRight size={15} className="nav-chevron" />}
              </button>
            );
          })}
        </nav>
        <div className="sidebar-card">
          <div className="sidebar-card-title"><Sparkles size={15} /> {t('aiInsight')}</div>
          <p>{t('aiInsightBody')}</p>
          <button className="link-btn" onClick={() => onNavigate('ai')}>{t('nav_ai')} →</button>
        </div>
        <div className="sidebar-user">
          <Avatar userId={currentUser.id} size={38} />
          <div className="sidebar-user-meta">
            <strong>{state.language === 'vi' ? currentUser.name : currentUser.nameEn}</strong>
            <span>{t(currentUser.role)} · {t(currentUser.department)}</span>
          </div>
        </div>
      </aside>
      {mobileOpen && <div className="sidebar-scrim" onClick={() => setMobileOpen(false)} />}

      <div className="main-area">
        <header className="topbar">
          <button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
          <div className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => submitSearch(e.target.value)}
              placeholder={t('search')}
              aria-label={t('search')}
            />
            {query && <button className="icon-btn" onClick={() => submitSearch('')}><X size={14} /></button>}
          </div>
          <div className="topbar-actions">
            <button className="btn btn-primary" onClick={onCreate}><Plus size={17} /> <span className="hide-sm">{t('newProposal')}</span></button>
            <button className="icon-btn" onClick={() => setLanguage(state.language === 'vi' ? 'en' : 'vi')} title={t('language')}>
              <Languages size={18} /><span className="lang-label">{state.language === 'vi' ? 'VI' : 'EN'}</span>
            </button>
            <button className="icon-btn" onClick={toggleDarkMode} title="Theme">
              {state.darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="icon-btn notification-btn" onClick={() => onNavigate('notifications')} title={t('nav_notifications')}>
              <Bell size={18} />
              {unreadCount > 0 && <span className="dot-badge">{unreadCount}</span>}
            </button>
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

export function Toasts() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="toast-stack">
      {toasts.map((toast) => (
        <div key={toast.id} className={classNames('toast', `toast-${toast.tone}`)}>
          <span>{toast.message}</span>
          <button className="icon-btn" onClick={() => dismissToast(toast.id)}><X size={14} /></button>
        </div>
      ))
      }
    </div>
  );
}