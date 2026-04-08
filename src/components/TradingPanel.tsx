import React from 'react';
import { useTrading } from '../context/TradingContext';
import { ArrowUpCircle, ArrowDownCircle, Timer, DollarSign, Zap, Clock, ShieldCheck } from 'lucide-react';

export const TradingPanel: React.FC = () => {
  const {
    currentAsset,
    tradeAmount,
    setTradeAmount,
    timeframe,
    setTimeframe,
    placeTrade,
    currentBalanceType,
    demoBalance,
    realBalance
  } = useTrading();

  const currentBalance = currentBalanceType === 'demo' ? demoBalance : realBalance;

  const handleAmountChange = (val: number) => {
    if (val < 1) return;
    if (val > currentBalance) return;
    setTradeAmount(val);
  };

  const potentialProfit = tradeAmount * (currentAsset.payout / 100);

  const timeOptions = [
    { label: '15s', value: 15 },
    { label: '30s', value: 30 },
    { label: '1m', value: 60 },
    { label: '2m', value: 120 },
    { label: '5m', value: 300 }
  ];

  return (
    <div className="w-full lg:w-80 bg-[#111622] lg:border-l border-[#1b2333] flex flex-col select-none h-full z-20">
      <div className="p-4 border-b border-[#1b2333] bg-[#0b0e14]/50">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center">
            <Zap className="w-3.5 h-3.5 mr-1 text-cyan-400" /> Options Mode
          </span>
          <span className="text-[10px] bg-emerald-400/20 text-emerald-300 font-extrabold px-2 py-0.5 rounded-full flex items-center border border-emerald-400/20">
            <ShieldCheck className="w-3 h-3 mr-1" /> Safe
          </span>
        </div>
      </div>

      <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto space-y-4">
        {/* Timeframe selector */}
        <div>
          <label className="text-xs font-semibold text-slate-400 mb-2 flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <Timer className="w-4 h-4 text-cyan-400" />
              <span>EXPIRATION TIME</span>
            </div>
            <span className="text-[10px] text-indigo-400">Quick Trade</span>
          </label>

          <div className="grid grid-cols-5 gap-1.5 bg-[#0b0e14] p-1 border border-[#1b2333] rounded-xl">
            {timeOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setTimeframe(option.value)}
                className={`py-2 text-xs font-black rounded-lg transition-all ${timeframe === option.value ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/10' : 'text-slate-400 hover:text-white hover:bg-[#1a2538]'}`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Investment Amount */}
        <div>
          <label className="text-xs font-semibold text-slate-400 mb-2 flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>INVESTMENT AMOUNT</span>
            </div>
            <span className="text-[10px] text-slate-400">Min $1</span>
          </label>

          <div className="bg-[#0b0e14] border border-[#1b2333] p-3 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <button
                onClick={() => handleAmountChange(tradeAmount - 10)}
                className="w-8 h-8 flex items-center justify-center bg-[#171f2e] hover:bg-[#1f2d45] border border-[#232f45] rounded-lg text-slate-300 font-black transition"
              >
                -10
              </button>
              <input
                type="number"
                value={tradeAmount}
                onChange={(e) => handleAmountChange(parseInt(e.target.value) || 0)}
                className="w-24 bg-transparent text-center font-black text-xl text-white outline-none"
              />
              <button
                onClick={() => handleAmountChange(tradeAmount + 10)}
                className="w-8 h-8 flex items-center justify-center bg-[#171f2e] hover:bg-[#1f2d45] border border-[#232f45] rounded-lg text-slate-300 font-black transition"
              >
                +10
              </button>
            </div>

            <div className="grid grid-cols-4 gap-1">
              <button
                onClick={() => handleAmountChange(10)}
                className="py-1 text-[10px] font-extrabold bg-[#171f2e] hover:bg-[#232f45] rounded-md text-slate-300 transition"
              >
                $10
              </button>
              <button
                onClick={() => handleAmountChange(50)}
                className="py-1 text-[10px] font-extrabold bg-[#171f2e] hover:bg-[#232f45] rounded-md text-slate-300 transition"
              >
                $50
              </button>
              <button
                onClick={() => handleAmountChange(100)}
                className="py-1 text-[10px] font-extrabold bg-[#171f2e] hover:bg-[#232f45] rounded-md text-slate-300 transition"
              >
                $100
              </button>
              <button
                onClick={() => handleAmountChange(Math.floor(currentBalance / 2))}
                className="py-1 text-[10px] font-extrabold bg-[#171f2e] hover:bg-[#232f45] rounded-md text-slate-300 transition"
              >
                1/2
              </button>
            </div>
          </div>
        </div>

        {/* Profitability widget */}
        <div className="bg-[#171f2e]/50 border border-[#232f45] p-3 rounded-xl space-y-1.5 text-center">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Estimated Profit</span>
          <div className="text-2xl font-black text-green-400">
            +${potentialProfit.toFixed(2)}
          </div>
          <p className="text-[10px] text-slate-500 font-medium">If strike price is correctly forecasted</p>
        </div>

        {/* Action buttons */}
        <div className="space-y-3 pt-4 border-t border-[#1b2333]">
          <button
            onClick={() => placeTrade('higher')}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-black py-4 rounded-2xl font-black text-lg shadow-lg shadow-emerald-500/10 active:scale-[0.98] transition-all flex flex-col items-center justify-center relative overflow-hidden group"
          >
            <div className="flex items-center space-x-1 z-10">
              <ArrowUpCircle className="w-6 h-6 animate-bounce" />
              <span>HIGHER</span>
            </div>
            <div className="text-xs font-bold text-teal-950 opacity-80 z-10">UP TO +{currentAsset.payout}%</div>
            {/* Background glowing effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-300 opacity-0 group-hover:opacity-10 transition duration-300 blur" />
          </button>

          <button
            onClick={() => placeTrade('lower')}
            className="w-full bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-black py-4 rounded-2xl font-black text-lg shadow-lg shadow-red-500/10 active:scale-[0.98] transition-all flex flex-col items-center justify-center relative overflow-hidden group"
          >
            <div className="flex items-center space-x-1 z-10">
              <ArrowDownCircle className="w-6 h-6 animate-bounce" />
              <span>LOWER</span>
            </div>
            <div className="text-xs font-bold text-rose-950 opacity-80 z-10">UP TO +{currentAsset.payout}%</div>
            {/* Background glowing effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-red-300 opacity-0 group-hover:opacity-10 transition duration-300 blur" />
          </button>
        </div>
      </div>

      {/* Footer disclaimer */}
      <div className="p-4 bg-[#0b0e14]/60 border-t border-[#1b2333] text-center">
        <div className="flex items-center justify-center space-x-1 text-slate-500 text-[10px]">
          <Clock className="w-3.5 h-3.5" />
          <span>Real-time market quotes (OTC)</span>
        </div>
      </div>
    </div>
  );
};