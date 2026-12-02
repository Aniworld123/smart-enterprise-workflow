import { useMemo, useState } from 'react';
import { Layout, Toasts, type PageKey } from './components/Layout';
import { ProposalDetail } from './components/ProposalDetail';
import { CreateProposalModal } from './components/CreateProposalModal';
import { Dashboard } from './pages/Dashboard';
import { Proposals } from './pages/Proposals';
import { Approvals } from './pages/Approvals';
import { Tracking } from './pages/Tracking';
import { HistoryPage } from './pages/HistoryPage';
import { Notifications } from './pages/Notifications';
import { AIAssistant } from './pages/AIAssistant';
import { Settings } from './pages/Settings';
import { useApp } from './store/AppContext';

export default function App() {
  const { state } = useApp();
  const [page, setPage] = useState<PageKey>('dashboard');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [search, setSearch] = useState('');

  const selected = useMemo(() => state.proposals.find((p) => p.id === selectedId) ?? null, [state.proposals, selectedId]);

  const openProposal = (id: string) => setSelectedId(id);

  return (
    <>
      <Layout page={page} onNavigate={setPage} onCreate={() => setCreateOpen(true)} onSearch={setSearch}>
        {page === 'dashboard' && <Dashboard onNavigate={setPage} onOpenProposal={openProposal} />}
        {page === 'proposals' && <Proposals search={search} onOpen={openProposal} onCreate={() => setCreateOpen(true)} />}
        {page === 'approvals' && <Approvals onOpen={openProposal} />}
        {page === 'tracking' && <Tracking onOpen={openProposal} />}
        {page === 'history' && <HistoryPage onOpen={openProposal} />}
        {page === 'notifications' && <Notifications onOpen={openProposal} />}
        {page === 'ai' && <AIAssistant onOpen={openProposal} />}
        {page === 'settings' && <Settings />}
      </Layout>
      <ProposalDetail proposal={selected} open={Boolean(selected)} onClose={() => setSelectedId(null)} />
      <CreateProposalModal open={createOpen} onClose={() => setCreateOpen(false)} onCreated={(id) => setSelectedId(id)} />
      <Toasts />
    </>
  );
}