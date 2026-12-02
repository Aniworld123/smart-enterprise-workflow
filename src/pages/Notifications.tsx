import { useState } from 'react';
import { AlertTriangle, Bell, Bot, CheckCheck, FileSignature, PenLine } from 'lucide-react';
import { useApp, useT } from '../store/AppContext';
import { DateText, EmptyState, SectionHeader } from '../components/ui';
import { classNames } from '../lib/i18n';

export function Notifications({ onOpen }: { onOpen: (id: string) => void }) {
  const { state, markAllNotificationsRead, markNotificationRead, unreadCount } = useApp();
  const t = useT();
  const lang = state.language;
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const list = state.notifications.filter((n) => filter === 'all' || !n.read);

  const iconFor = (type: string) => {
    if (type === 'overdue') return <AlertTriangle size={17} />;
    if (type === 'signed') return <PenLine size={17} />;
    if (type === 'approval') return <FileSignature size={17} />;
    if (type === 'ai') return <Bot size={17} />;
    return <Bell size={17} />;
  };

  return (
    <div className="page narrow-page">
      <div className="page-heading">
        <div><h1>{t('notificationsTitle')}</h1><p>{unreadCount} {t('unread').toLowerCase()}</p></div>
        <button className="btn btn-secondary" onClick={markAllNotificationsRead}><CheckCheck size={15} /> {t('markAllRead')}</button>
      </div>
      <div className="card">
        <SectionHeader title={t('nav_notifications')} action={<div className="filter-scroll"><button className={classNames('filter-chip', filter === 'all' && 'active')} onClick={() => setFilter('all')}>{t('all')}</button><button className={classNames('filter-chip', filter === 'unread' && 'active')} onClick={() => setFilter('unread')}>{t('unread')}</button></div>} />
        <div className="notification-list">
          {list.length === 0 && <EmptyState />}
          {list.map((n) => (
            <button key={n.id} className={classNames('notification-item', !n.read && 'unread')} onClick={() => { markNotificationRead(n.id); onOpen(n.proposalId); }}>
              <span className={classNames('notification-icon', `notification-${n.type}`)}>{iconFor(n.type)}</span>
              <span className="notification-body">
                <strong>{lang === 'vi' ? n.title : n.titleEn}</strong>
                <span>{lang === 'vi' ? n.body : n.bodyEn}</span>
                <small><DateText iso={n.at} time /></small>
              </span>
              {!n.read && <span className="unread-dot" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}