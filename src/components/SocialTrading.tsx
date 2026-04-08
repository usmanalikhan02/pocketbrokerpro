import React from 'react';
import { useTrading } from '../context/TradingContext';
import { Users, Award, TrendingUp, CheckCircle2, UserCheck } from 'lucide-react';

export const SocialTrading: React.FC = () => {
  const { copyTrade } = useTrading();

  const TOP_TRADERS = [
    { name: 'Alexander V.', winRate: '94.2%', profit: '$23,450', avatar: 'AV', rank: 1, country: '🇬🇧', followers: 4521, trades: 1247 },
    { name: 'Sofia M.', winRate: '88.7%', profit: '$18,120', avatar: 'SM', rank: 2, country: '🇧🇷', followers: 3892, trades: 956 },
    { name: 'Chen W.', winRate: '85.4%', profit: '$14,900', avatar: 'CW', rank: 3, country: '🇸🇬', followers: 3156, trades: 743 },
    { name: 'Liam K.', winRate: '82.1%', profit: '$11,200', avatar: 'LK', rank: 4, country: '🇺🇸', followers: 2843, trades: 621 },
    { name: 'Emma J.', winRate: '81.5%', profit: '$9,850', avatar: 'EJ', rank: 5, country: '🇨🇦', followers: 2104, trades: 589 }
  ];

  const LIVE_FEEDS = [
    { name: 'Diego R.', asset: 'EUR/USD (OTC)', type: 'higher', amount: '$100' },
    { name: 'Fatima S.', asset: 'BTC/USD', type: 'lower', amount: '$250' },
    { name: 'Noah P.', asset: 'GBP/USD (OTC)', type: 'higher', amount: '$50' },
    { name: 'Yuki O.', asset: 'Gold', type: 'lower', amount: '$1000' }
  ];

  return (
    <div className="flex-1 bg-[#0b0e14] overflow-y-auto p-6 text-slate-300">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1b2333] pb-6">
          <div>
            <h1 className="text-2xl font-black text-white flex items-center space-x-2">
              <Users className="text-cyan-400 w-7 h-7" />
              <span>Social Trading & Copy Trading</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Automate your investments by copying top-performing community traders in 1 click.
            </p>
          </div>

          <div className="bg-[#171f2e] border border-[#232f45] px-4 py-2 rounded-xl flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
            <div className="text-xs">
              <span className="font-bold text-white">Active Social Mode:</span> Fully Synced
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-2">
              <Award className="text-amber-400 w-5 h-5" />
              <span>Today's Top Traders</span>
            </h2>
            <span className="text-xs text-indigo-400 font-semibold cursor-pointer hover:underline">View All</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {TOP_TRADERS.map(trader => (
              <div key={trader.name} className="bg-[#111622] border border-[#1b2333] p-4 rounded-2xl flex items-center justify-between hover:border-cyan-500/30 transition">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center font-black text-xs text-cyan-400 border border-[#232f45] relative">
                    {trader.avatar}
                    <span className="absolute -top-1 -right-1 text-xs">{trader.country}</span>
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm flex items-center space-x-1">
                      <span>{trader.name}</span>
                      <UserCheck className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 flex items-center space-x-2">
                      <span>Win: <span className="font-extrabold text-green-400">{trader.winRate}</span></span>
                      <span>•</span>
                      <span>{trader.followers} followers</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block">Profit</span>
                    <span className="font-black text-white text-sm">{trader.profit}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      copyTrade(trader.name, 100);
                      const btn = e.currentTarget;
                      const original = btn.innerHTML;
                      btn.innerHTML = '✓ COPYING';
                      btn.classList.add('bg-green-500');
                      setTimeout(() => {
                        btn.innerHTML = original;
                        btn.classList.remove('bg-green-500');
                      }, 2000);
                    }}
                    className="bg-cyan-400 text-black px-4 py-2 rounded-xl text-xs font-black hover:bg-cyan-300 shadow-md transition active:scale-95"
                  >
                    COPY TRADE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Trade Feeds */}
        <div className="space-y-4 pt-4 border-t border-[#1b2333]">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-2">
            <TrendingUp className="text-cyan-400 w-5 h-5" />
            <span>Live Social Stream</span>
          </h2>

          <div className="space-y-2">
            {LIVE_FEEDS.map((feed, idx) => (
              <div key={idx} className="bg-[#111622]/50 border border-[#1b2333] px-4 py-3 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-white">{feed.name}</span>
                  <span className="text-slate-500">just opened</span>
                  <span className={`font-black uppercase tracking-wider ${feed.type === 'higher' ? 'text-green-400' : 'text-red-400'}`}>
                    {feed.type === 'higher' ? '▲ HIGHER' : '▼ LOWER'}
                  </span>
                  <span className="text-slate-500">on</span>
                  <span className="font-semibold text-slate-300">{feed.asset}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="font-mono text-slate-400">{feed.amount}</span>
                  <button
                    onClick={() => copyTrade(feed.name, 50)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1 rounded-lg font-bold border border-slate-700 hover:border-cyan-500/30 transition"
                  >
                    Quick Copy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};