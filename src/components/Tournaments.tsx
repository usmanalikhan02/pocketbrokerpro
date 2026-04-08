import React from 'react';
import { Trophy, Users, Timer, Sparkles, Award } from 'lucide-react';

export const Tournaments: React.FC = () => {
  const CONTESTS = [
    {
      title: 'Daily Express Blitz',
      prize: '$2,500',
      entry: 'Free',
      duration: '4h 12m left',
      participants: '1,420',
      category: 'Pro'
    },
    {
      title: 'Crypto Weekend Bull Run',
      prize: '$10,000',
      entry: '$5',
      duration: '2 days left',
      participants: '845',
      category: 'VIP'
    },
    {
      title: 'Forex Masters Cup',
      prize: '$5,000',
      entry: 'Free',
      duration: '18h 45m left',
      participants: '3,112',
      category: 'Beginner'
    }
  ];

  return (
    <div className="flex-1 bg-[#0b0e14] overflow-y-auto p-6 text-slate-300">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1b2333] pb-6">
          <div>
            <h1 className="text-2xl font-black text-white flex items-center space-x-2">
              <Trophy className="text-yellow-400 w-7 h-7" />
              <span>Tournaments & Trading Contests</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Compete against global traders on a demo balance to win real money prizes.
            </p>
          </div>

          <span className="text-xs bg-cyan-400/10 border border-cyan-400/30 px-3 py-1 text-cyan-400 rounded-full font-bold flex items-center">
            <Sparkles className="w-3.5 h-3.5 mr-1" /> $50,000 Prize Pool Month
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONTESTS.map((contest, idx) => (
            <div key={idx} className="bg-[#111622] border border-[#1b2333] rounded-2xl overflow-hidden hover:border-[#232f45] transition flex flex-col justify-between shadow-2xl">
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                    {contest.category}
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-rose-400 font-mono">
                    <Timer className="w-3.5 h-3.5" />
                    <span>{contest.duration}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-white leading-tight">{contest.title}</h3>
                  <div className="text-xs text-slate-400 mt-1 flex items-center">
                    <Users className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                    <span>{contest.participants} traders joined</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1b2333] flex items-end justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase block">Prize Pool</span>
                    <span className="text-xl font-black text-green-400 leading-none">{contest.prize}</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase block text-right">Entry</span>
                    <span className="text-xs font-bold text-white leading-none">{contest.entry}</span>
                  </div>
                </div>
              </div>

              <button className="w-full bg-[#1a2538] hover:bg-cyan-400 hover:text-black py-3 text-xs font-black text-slate-300 transition-all border-t border-[#1b2333] uppercase tracking-wider">
                Register Free
              </button>
            </div>
          ))}
        </div>

        {/* Previous winners leaderboard preview */}
        <div className="bg-[#111622] border border-[#1b2333] rounded-2xl p-5 space-y-4">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">Last Week's Champions</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-3 bg-[#0b0e14]/50 rounded-xl border border-[#1b2333]">
              <span className="text-xl">🏆</span>
              <div className="text-xs font-bold text-white mt-1">vlad_trade</div>
              <span className="text-[10px] text-green-400 font-bold">+$12,400</span>
            </div>
            <div className="p-3 bg-[#0b0e14]/50 rounded-xl border border-[#1b2333]">
              <span className="text-xl">🥈</span>
              <div className="text-xs font-bold text-white mt-1">crypto_king</div>
              <span className="text-[10px] text-green-400 font-bold">+$8,500</span>
            </div>
            <div className="p-3 bg-[#0b0e14]/50 rounded-xl border border-[#1b2333]">
              <span className="text-xl">🥉</span>
              <div className="text-xs font-bold text-white mt-1">fx_guru</div>
              <span className="text-[10px] text-green-400 font-bold">+$6,100</span>
            </div>
            <div className="p-3 bg-[#0b0e14]/50 rounded-xl border border-[#1b2333]">
              <span className="text-xl">🌟</span>
              <div className="text-xs font-bold text-white mt-1">scalp_god</div>
              <span className="text-[10px] text-green-400 font-bold">+$4,200</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};