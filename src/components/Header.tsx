import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import { RefreshCw, Wallet, HelpCircle, Trophy, PlusCircle, LogOut, Menu, X, User, Settings, ArrowDownToLine, ArrowUpFromLine, BookOpen, TrendingUp } from 'lucide-react';

interface HeaderProps {
  onOpenAssets: () => void;
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenEducation: () => void;
  onOpenTournaments: () => void;
  onOpenTrade: () => void;
  onOpenProfile: () => void;
  onOpenSettings?: () => void;
  currentUser?: { name: string; email: string } | null;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAssets,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenEducation,
  onOpenTournaments,
  onOpenTrade,
  onOpenProfile,
  onOpenSettings,
  currentUser,
  onLogout
}) => {
  const {
    demoBalance,
    realBalance,
    currentBalanceType,
    setCurrentBalanceType,
    setDemoBalance,
    currentAsset
  } = useTrading();

  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const formatMoney = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  const menuItems = [
    { id: 'trade', label: 'Trade Now', icon: TrendingUp, action: onOpenTrade, color: 'text-violet-400' },
    { id: 'deposit', label: 'Deposit Funds', icon: ArrowDownToLine, action: onOpenDeposit, color: 'text-emerald-400' },
    { id: 'withdraw', label: 'Withdraw', icon: ArrowUpFromLine, action: onOpenWithdraw, color: 'text-orange-400' },
    { id: 'education', label: 'Education', icon: BookOpen, action: onOpenEducation, color: 'text-blue-400' },
    { id: 'tournaments', label: 'Tournaments', icon: Trophy, action: onOpenTournaments, color: 'text-amber-400' },
    { id: 'profile', label: 'My Profile', icon: User, action: onOpenProfile, color: 'text-cyan-400' },
    { id: 'settings', label: 'Settings', icon: Settings, action: onOpenSettings || (() => {}), color: 'text-slate-400' },
  ];

  return (
    <>
      <header className="bg-[#111622] border-b border-[#1b2333] h-14 md:h-16 flex items-center justify-between px-3 md:px-4 text-white select-none z-50 relative safe-left safe-right">
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 -ml-2 hover:bg-[#171f2e] rounded-xl transition"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center space-x-1.5 md:space-x-2 cursor-pointer">
            <div className="bg-gradient-to-tr from-indigo-600 to-cyan-400 p-1.5 md:p-2 rounded-lg shadow-lg">
              <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </div>
            <span className="text-base md:text-xl font-extrabold tracking-wider bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              POCKET<span className="text-cyan-400 hidden xs:inline">BROKER</span>
            </span>
          </div>

          {/* Asset Switcher - Compact on mobile */}
          <button
            onClick={onOpenAssets}
            className="flex items-center space-x-1.5 md:space-x-3 bg-[#171f2e] border border-[#232f45] px-2.5 md:px-3 py-1.5 rounded-lg md:rounded-xl hover:border-cyan-400/50 hover:bg-[#1a2538] transition-all group"
          >
            <div>
              <div className="font-bold text-xs md:text-sm text-white group-hover:text-cyan-400 flex items-center">
                <span className="truncate max-w-[60px] xs:max-w-[80px] md:max-w-none">{currentAsset.name}</span>
                <PlusCircle className="w-3 h-3 md:w-3.5 md:h-3.5 ml-1 text-cyan-400 shrink-0" />
              </div>
            </div>
            <div className="hidden sm:flex items-center border-l border-[#232f45] pl-2">
              <div className="font-bold text-xs text-green-400">+{currentAsset.payout}%</div>
            </div>
          </button>
        </div>

        <div className="flex items-center space-x-2 md:space-x-3">
          {/* Desktop Quick Actions */}
          <div className="hidden lg:flex items-center space-x-1">
            <button
              onClick={onOpenEducation}
              className="p-2 hover:bg-[#171f2e] rounded-xl text-slate-400 hover:text-white transition"
              title="Education"
            >
              <HelpCircle className="w-5 h-5" />
            </button>
            <button
              onClick={onOpenTournaments}
              className="p-2 hover:bg-[#171f2e] rounded-xl text-slate-400 hover:text-white transition"
              title="Tournaments"
            >
              <Trophy className="w-5 h-5" />
            </button>
          </div>

          {/* Balance - Always visible, compact on mobile */}
          <div className="relative">
            <button
              onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
              className="flex items-center space-x-1.5 bg-[#0c1017] border border-[#171f2e] px-2.5 md:px-3 py-1.5 rounded-xl hover:bg-[#171f2e] hover:border-cyan-400/30 transition"
            >
              <div className="text-right">
                <div className="text-[9px] leading-none text-slate-500 font-medium hidden sm:block">
                  {currentBalanceType === 'demo' ? 'DEMO' : 'REAL'}
                </div>
                <div className="font-black text-sm text-white leading-tight">
                  {formatMoney(currentBalanceType === 'demo' ? demoBalance : realBalance)}
                </div>
              </div>
              <div className={`w-2 h-2 rounded-full ${currentBalanceType === 'demo' ? 'bg-cyan-400' : 'bg-green-400'} animate-pulse`} />
            </button>

            {isAccountMenuOpen && (
              <div className="absolute top-full right-0 mt-2 bg-[#171f2e] border border-[#232f45] rounded-2xl p-2 w-[260px] shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <button
                  onClick={() => {
                    setCurrentBalanceType('demo');
                    setIsAccountMenuOpen(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl transition ${currentBalanceType === 'demo' ? 'bg-[#232f45] ring-1 ring-cyan-500/50' : 'hover:bg-[#1f293a]'}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-cyan-400 font-bold">DEMO ACCOUNT</div>
                      <div className="text-lg font-black text-white mt-0.5">{formatMoney(demoBalance)}</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 grid place-items-center">
                      <span className="text-cyan-400 font-black text-sm">D</span>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setCurrentBalanceType('real');
                    setIsAccountMenuOpen(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl mt-1.5 transition ${currentBalanceType === 'real' ? 'bg-[#232f45] ring-1 ring-green-500/50' : 'hover:bg-[#1f293a]'}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-green-400 font-bold">REAL ACCOUNT</div>
                      <div className="text-lg font-black text-white mt-0.5">{formatMoney(realBalance)}</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-green-500/20 grid place-items-center">
                      <span className="text-green-400 font-black text-sm">$</span>
                    </div>
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-1.5 mt-2 pt-2 border-t border-[#232f45]">
                  <button
                    onClick={() => {
                      onOpenDeposit();
                      setIsAccountMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-1.5 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs font-bold transition"
                  >
                    <Wallet className="w-3.5 h-3.5" />
                    Deposit
                  </button>
                  <button
                    onClick={() => {
                      onOpenWithdraw();
                      setIsAccountMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-1.5 py-2 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/20 rounded-xl text-orange-400 text-xs font-bold transition"
                  >
                    <ArrowUpFromLine className="w-3.5 h-3.5" />
                    Withdraw
                  </button>
                </div>

                {currentBalanceType === 'demo' && (
                  <button
                    onClick={() => setDemoBalance(50000)}
                    className="w-full mt-1.5 flex items-center justify-center space-x-1.5 py-2 text-[11px] text-slate-400 hover:text-white transition"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reset to $50,000</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* User Avatar - Desktop only */}
          <button onClick={onOpenProfile} className="hidden md:flex items-center group">
            <div className="w-9 h-9 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center border border-[#232f45] text-cyan-400 font-black text-sm group-hover:border-cyan-400/50 transition-all">
              {currentUser?.name ? currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) : 'DT'}
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Slide-out Menu */}
      {isMobileMenuOpen && (
        <>
          <div 
            className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-in fade-in duration-200"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="md:hidden fixed top-0 left-0 bottom-0 w-[280px] bg-[#0f141f] border-r border-[#1b2333] z-50 animate-in slide-in-from-left duration-300 overflow-y-auto">
            <div className="p-4 border-b border-[#1b2333]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-cyan-400 rounded-xl grid place-items-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-black text-white">POCKET BROKER</div>
                    <div className="text-[10px] text-slate-500">Pakistan</div>
                  </div>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-[#171f2e] rounded-xl">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              {/* User Card */}
              <div className="bg-[#171f2e] rounded-2xl p-3 border border-[#232f45]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl grid place-items-center border border-[#232f45]">
                    <span className="text-cyan-400 font-black">
                      {currentUser?.name ? currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) : 'DT'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-white truncate">{currentUser?.name || 'Demo Trader'}</div>
                    <div className="text-xs text-slate-500 truncate">{currentUser?.email || 'demo@pocketbroker.pk'}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="bg-[#0c1017] rounded-xl p-2 text-center">
                    <div className="text-[10px] text-cyan-400">DEMO</div>
                    <div className="font-bold text-white text-sm">{formatMoney(demoBalance)}</div>
                  </div>
                  <div className="bg-[#0c1017] rounded-xl p-2 text-center">
                    <div className="text-[10px] text-green-400">REAL</div>
                    <div className="font-bold text-white text-sm">{formatMoney(realBalance)}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      item.action();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#171f2e] active:bg-[#1f293a] transition text-left group"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-[#171f2e] group-hover:bg-[#1f293a] grid place-items-center border border-[#232f45] group-hover:border-[#2a3549] transition`}>
                      <Icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-white text-sm">{item.label}</div>
                      <div className="text-[11px] text-slate-500">
                        {item.id === 'trade' && 'Start trading now'}
                        {item.id === 'deposit' && 'JazzCash • Easypaisa • SadaPay'}
                        {item.id === 'withdraw' && 'Instant to your wallet'}
                        {item.id === 'education' && 'Learn trading strategies'}
                        {item.id === 'tournaments' && 'Win prize pools'}
                        {item.id === 'profile' && 'Account & security'}
                        {item.id === 'settings' && 'Preferences'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-3 mt-auto border-t border-[#1b2333]">
              {onLogout && (
                <button
                  onClick={() => {
                    onLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-semibold text-sm transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              )}
              <div className="text-center mt-3">
                <div className="text-[10px] text-slate-600">WhatsApp Support</div>
                <div className="text-xs text-slate-500 font-mono">+92 305 7943838</div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};