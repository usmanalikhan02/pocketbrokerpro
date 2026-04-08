import React from 'react';
import { useTrading } from '../context/TradingContext';
import { Radio, ShieldCheck, ArrowUpRight, ArrowDownRight, Flame } from 'lucide-react';

export const Signals: React.FC = () => {
  const { placeTrade } = useTrading();

  const PREMIUM_SIGNALS = [
    {
      assetName: 'EUR/USD (OTC)',
      assetId: 'EUR_USD',
      type: 'higher',
      timeframe: '1m',
      power: '94%',
      desc: 'RSI oversold + Bullish engulfing candle detected',
      traders: 1247,
      success: '94.2%'
    },
    {
      assetName: 'BTC/USD',
      assetId: 'BTC_USDT',
      type: 'lower',
      timeframe: '5m',
      power: '88%',
      desc: 'Resistance level $67,500 held firm',
      traders: 892,
      success: '88.7%'
    },
    {
      assetName: 'Gold',
      assetId: 'XAU_USD',
      type: 'higher',
      timeframe: '30s',
      power: '82%',
      desc: 'Moving Average golden cross breakout',
      traders: 2156,
      success: '91.3%'
    },
    {
      assetName: 'GBP/JPY',
      assetId: 'GBP_USD',
      type: 'lower',
      timeframe: '2m',
      power: '91%',
      desc: 'MACD bearish divergence confirmed',
      traders: 543,
      success: '89.5%'
    },
    {
      assetName: 'ETH/USD',
      assetId: 'ETH_USDT',
      type: 'higher',
      timeframe: '1m',
      power: '87%',
      desc: 'Support bounce at $3,420 level',
      traders: 1789,
      success: '85.4%'
    },
    {
      assetName: 'USD/JPY',
      assetId: 'AUD_CAD',
      type: 'higher',
      timeframe: '5m',
      power: '93%',
      desc: 'Breaking resistance with volume spike',
      traders: 967,
      success: '92.1%'
    }
  ];

  return (
    <div className="flex-1 bg-[#0b0e14] overflow-y-auto p-6 text-slate-300">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1b2333] pb-6">
          <div>
            <h1 className="text-2xl font-black text-white flex items-center space-x-2">
              <Radio className="text-rose-400 w-7 h-7 animate-pulse" />
              <span>AI Trading Signals</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Real-time technical indicators processed by neural networks to deliver high-probability trade alerts.
            </p>
          </div>

          <span className="text-xs bg-rose-400/10 border border-rose-400/30 px-3 py-1 text-rose-400 rounded-full font-bold flex items-center">
            <Flame className="w-3.5 h-3.5 mr-1" /> PREMIUM SIGNALS ACTIVE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PREMIUM_SIGNALS.map((signal, idx) => (
            <div key={idx} className="bg-[#111622] border border-[#1b2333] rounded-3xl p-5 hover:border-rose-400/30 transition flex flex-col justify-between space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest block">Neural Alert</span>
                  <h3 className="text-lg font-black text-white mt-0.5">{signal.assetName}</h3>
                  <p className="text-xs text-slate-400 mt-1">{signal.desc}</p>
                </div>

                <div className="bg-[#0b0e14] border border-[#1b2333] px-3 py-1.5 rounded-xl text-center">
                  <span className="text-[9px] text-slate-500 font-bold uppercase block">Accuracy</span>
                  <span className="text-sm font-black text-green-400 leading-none">{signal.power}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="text-slate-500 font-bold">Duration:</span>
                  <span className="text-white font-black bg-[#171f2e] px-2 py-0.5 rounded border border-[#232f45]">{signal.timeframe}</span>
                </div>
                <div className="flex items-center space-x-3 text-[10px]">
                  <span className="text-slate-500">{signal.traders} copying</span>
                  <span className="text-green-400 font-bold">{signal.success} win</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1b2333] flex items-center justify-between">
                <div className="flex items-center space-x-1 font-black">
                  {signal.type === 'higher' ? (
                    <span className="text-green-400 flex items-center">
                      <ArrowUpRight className="w-4 h-4 mr-0.5" /> CALL
                    </span>
                  ) : (
                    <span className="text-red-400 flex items-center">
                      <ArrowDownRight className="w-4 h-4 mr-0.5" /> PUT
                    </span>
                  )}
                </div>

                <button
                  onClick={() => {
                    placeTrade(signal.type as 'higher' | 'lower');
                    // Show success feedback
                    const btn = document.activeElement as HTMLButtonElement;
                    if (btn) {
                      const original = btn.innerHTML;
                      btn.innerHTML = '✓ COPIED!';
                      btn.classList.add('bg-green-500');
                      setTimeout(() => {
                        btn.innerHTML = original;
                        btn.classList.remove('bg-green-500');
                      }, 1500);
                    }
                  }}
                  className="bg-rose-400 text-black px-4 py-2 rounded-xl text-xs font-black hover:bg-rose-300 transition active:scale-95 shadow-lg shadow-rose-400/10"
                >
                  COPY SIGNAL
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-[#111622] border border-[#1b2333] rounded-2xl flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <span>Signals are algorithmic recommendations and do not guarantee profits. Use proper risk management.</span>
          </div>
        </div>
      </div>
    </div>
  );
};