import React, { useState, useEffect } from 'react';
import { TradingProvider, useTrading } from './context/TradingContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ChartArea } from './components/ChartArea';
import { TradingPanel } from './components/TradingPanel';
import { AssetsModal } from './components/AssetsModal';
import { DepositModal } from './components/DepositModal';
import { WithdrawModal } from './components/WithdrawModal';
import { ProfileModal } from './components/ProfileModal';
import { SettingsModal } from './components/SettingsModal';
import { SocialTrading } from './components/SocialTrading';
import { Signals } from './components/Signals';
import { Education } from './components/Education';
import { Tournaments } from './components/Tournaments';
import { AuthModal } from './components/AuthModal';
import { Timer, Hourglass } from 'lucide-react';

const MainLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState('trade');
  const [isAssetsOpen, setIsAssetsOpen] = useState(false);
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);
  const [isMobileTradingOpen, setIsMobileTradingOpen] = useState(false);

  const { activeTrades } = useTrading();

  useEffect(() => {
    // Check if user is already authenticated
    const auth = localStorage.getItem('pocket_broker_auth');
    const userData = localStorage.getItem('pocket_broker_user');
    if (auth === 'true' && userData) {
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(userData));
    } else {
      setIsAuthModalOpen(true);
    }
  }, []);

  const handleAuthSuccess = (user: { name: string; email: string }) => {
    setIsAuthenticated(true);
    setCurrentUser(user);
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('pocket_broker_auth');
    localStorage.removeItem('pocket_broker_user');
    setIsAuthenticated(false);
    setCurrentUser(null);
    setIsAuthModalOpen(true);
  };

  if (!isAuthenticated) {
    return (
      <>
        <div className="flex flex-col h-screen bg-[#0b0e14] items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-violet-600 to-cyan-500 grid place-items-center shadow-2xl shadow-violet-900/30 animate-pulse">
              <span className="text-white font-black text-3xl">P</span>
            </div>
            <h1 className="text-3xl font-black text-white mb-2">Pocket Broker Pakistan</h1>
            <p className="text-slate-400 mb-8">Please login to continue trading</p>
            <div className="w-8 h-8 border-2 border-violet-500/30 border-t-violet-500 rounded-full animate-spin mx-auto"></div>
          </div>
        </div>
        <AuthModal 
          isOpen={isAuthModalOpen} 
          onClose={() => {}} 
          onAuthSuccess={handleAuthSuccess}
        />
      </>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#0b0e14] text-slate-300 font-sans select-none overflow-hidden safe-top">
      {/* Top Header */}
      <Header
        onOpenAssets={() => setIsAssetsOpen(true)}
        onOpenDeposit={() => setIsDepositOpen(true)}
        onOpenWithdraw={() => setIsWithdrawOpen(true)}
        onOpenEducation={() => setActiveTab('education')}
        onOpenTournaments={() => setActiveTab('tournaments')}
        onOpenTrade={() => setActiveTab('trade')}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main workspace */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Navigation Sidebar - Hidden on mobile, shown as bottom nav */}
        <div className="hidden md:flex">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onOpenSettings={() => setIsSettingsOpen(true)} />
        </div>

        {/* Dynamic Center Panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {activeTab === 'trade' && <ChartArea />}
          {activeTab === 'social' && <SocialTrading />}
          {activeTab === 'signals' && <Signals />}
          {activeTab === 'education' && <Education />}
          {activeTab === 'tournaments' && <Tournaments />}
        </div>

        {/* Trading execution terminal - Desktop: right sidebar, Mobile: bottom sheet */}
        {activeTab === 'trade' && (
          <>
            <div className="hidden lg:flex">
              <TradingPanel />
            </div>
            {/* Mobile trading button */}
            <button
              onClick={() => setIsMobileTradingOpen(true)}
              className="lg:hidden fixed bottom-[80px] right-4 w-16 h-16 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full shadow-2xl shadow-cyan-500/40 flex items-center justify-center z-30 active:scale-90 transition-all border-2 border-white/10"
            >
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </button>
          </>
        )}

        {/* Mobile Trading Panel Overlay */}
        {activeTab === 'trade' && isMobileTradingOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex items-end">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsMobileTradingOpen(false)} />
            <div className="relative w-full max-h-[85vh] bg-[#111622] rounded-t-3xl border-t border-[#1b2333] overflow-hidden animate-in slide-in-from-bottom duration-300">
              <div className="w-12 h-1.5 bg-[#232f45] rounded-full mx-auto mt-3 mb-2" />
              <div className="h-[80vh] overflow-y-auto">
                <TradingPanel />
              </div>
            </div>
          </div>
        )}

        {/* Bottom active trades ticker */}
        {activeTab === 'trade' && (
          <div className="absolute bottom-0 left-0 md:left-20 lg:right-80 right-0 bg-[#111622]/98 backdrop-blur-xl border-t border-[#1b2333] h-[60px] md:h-20 pb-[2px] md:pb-0 px-2 md:px-4 flex items-center space-x-2 md:space-x-4 overflow-x-auto z-20">
            <div className="flex items-center space-x-1 md:space-x-2 border-r border-[#232f45] pr-2 md:pr-4 shrink-0">
              <Hourglass className="w-3.5 h-3.5 md:w-4 md:h-4 text-cyan-400 animate-spin" />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-slate-400 hidden sm:inline">Live</span>
            </div>

            {activeTrades.length === 0 && (
              <span className="text-[10px] md:text-xs text-slate-500 font-medium italic whitespace-nowrap">No open trades</span>
            )}

            {activeTrades.map(trade => {
              const secondsLeft = Math.max(0, Math.floor((trade.endTime - Date.now()) / 1000));
              return (
                <div key={trade.id} className="bg-[#0b0e14] border border-[#232f45] rounded-lg md:rounded-xl px-2.5 md:px-4 py-1.5 md:py-2.5 flex items-center space-x-2 md:space-x-3 text-[10px] md:text-xs min-w-[160px] md:min-w-[200px] shrink-0">
                  <div className="min-w-0">
                    <span className="font-bold text-white block truncate">{trade.assetName}</span>
                    <span className="text-[9px] md:text-[10px] text-slate-500 hidden md:block">Strike: {trade.strikePrice}</span>
                  </div>

                  <div className="text-center border-l border-[#1b2333] pl-2 md:pl-3 shrink-0">
                    <span className={`font-black text-[10px] md:text-xs ${trade.type === 'higher' ? 'text-green-400' : 'text-red-400'}`}>
                      {trade.type === 'higher' ? '▲' : '▼'}
                    </span>
                    <div className="text-[9px] md:text-[10px] text-slate-400 font-mono flex items-center justify-center space-x-0.5 md:space-x-1 mt-0.5">
                      <Timer className="w-3 h-3 md:w-3.5 md:h-3.5 text-cyan-400" />
                      <span>{secondsLeft}s</span>
                    </div>
                  </div>

                  <div className="text-right border-l border-[#1b2333] pl-2 md:pl-3 shrink-0">
                    <span className="text-[9px] md:text-[10px] text-slate-500 block">Amt</span>
                    <span className="font-extrabold text-white">${trade.amount}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#111622]/98 backdrop-blur-xl border-t border-[#1b2333] h-[64px] safe-bottom flex items-center justify-around px-2 z-40">
        {[
          { id: 'trade', icon: '📊', label: 'Trade' },
          { id: 'social', icon: '👥', label: 'Social' },
          { id: 'signals', icon: '📡', label: 'Signals' },
          { id: 'education', icon: '🎓', label: 'Learn' },
          { id: 'tournaments', icon: '🏆', label: 'Contests' },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all ${activeTab === item.id ? 'text-cyan-400' : 'text-slate-500'}`}
          >
            <span className="text-xl mb-0.5">{item.icon}</span>
            <span className="text-[9px] font-semibold">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Asset Switcher Modal */}
      <AssetsModal isOpen={isAssetsOpen} onClose={() => setIsAssetsOpen(false)} />

      {/* Cashier Payment Modal */}
      <DepositModal isOpen={isDepositOpen} onClose={() => setIsDepositOpen(false)} />
      
      {/* Withdrawal Modal */}
      <WithdrawModal isOpen={isWithdrawOpen} onClose={() => setIsWithdrawOpen(false)} />
      
      {/* Profile & Settings Modal */}
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      
      {/* Settings Modal */}
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      
      {/* Auth Modal (for re-login) */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
};

export default function App() {
  return (
    <TradingProvider>
      <MainLayout />
    </TradingProvider>
  );
}