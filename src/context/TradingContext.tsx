import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

export type ChartType = 'area' | 'line' | 'candles' | 'heiken-ashi';
export type AssetType = 'forex' | 'crypto' | 'commodities' | 'stocks';

export interface Asset {
  id: string;
  name: string;
  category: AssetType;
  payout: number;
  price: number;
  change: number;
}

export interface Trade {
  id: string;
  assetId: string;
  assetName: string;
  amount: number;
  type: 'higher' | 'lower';
  strikePrice: number;
  payoutPrice: number;
  startTime: number;
  endTime: number;
  payout: number;
  payoutPercent: number;
  status: 'pending' | 'win' | 'loss';
  accountType: 'demo' | 'real';
}

interface TradingContextProps {
  demoBalance: number;
  realBalance: number;
  currentBalanceType: 'demo' | 'real';
  setDemoBalance: (val: number) => void;
  setRealBalance: (val: number) => void;
  setCurrentBalanceType: (type: 'demo' | 'real') => void;
  currentAsset: Asset;
  setCurrentAsset: (asset: Asset) => void;
  chartType: ChartType;
  setChartType: (type: ChartType) => void;
  tradeAmount: number;
  setTradeAmount: (amount: number) => void;
  timeframe: number; // in seconds
  setTimeframe: (seconds: number) => void;
  activeTrades: Trade[];
  pastTrades: Trade[];
  placeTrade: (type: 'higher' | 'lower') => void;
  indicators: { ma: boolean; rsi: boolean; macd: boolean; bollinger: boolean };
  toggleIndicator: (ind: 'ma' | 'rsi' | 'macd' | 'bollinger') => void;
  signals: any[];
  news: any[];
  copyTrade: (traderName: string, amount: number) => void;
}

const INITIAL_ASSETS: Asset[] = [
  { id: 'EUR_USD', name: 'EUR/USD (OTC)', category: 'forex', payout: 92, price: 1.0845, change: 0.12 },
  { id: 'GBP_USD', name: 'GBP/USD (OTC)', category: 'forex', payout: 88, price: 1.2632, change: -0.05 },
  { id: 'AUD_CAD', name: 'AUD/CAD', category: 'forex', payout: 85, price: 0.9081, change: 0.23 },
  { id: 'BTC_USDT', name: 'BTC/USDT', category: 'crypto', payout: 90, price: 67340, change: 1.45 },
  { id: 'ETH_USDT', name: 'ETH/USDT', category: 'crypto', payout: 87, price: 3450, change: -0.82 },
  { id: 'XAU_USD', name: 'Gold', category: 'commodities', payout: 82, price: 2155.3, change: 0.45 },
  { id: 'XAG_USD', name: 'Silver', category: 'commodities', payout: 80, price: 24.85, change: -0.15 },
  { id: 'AAPL', name: 'Apple Inc.', category: 'stocks', payout: 85, price: 172.5, change: 0.52 },
  { id: 'NVDA', name: 'NVIDIA Corp.', category: 'stocks', payout: 89, price: 875.2, change: 4.12 },
  { id: 'MSFT', name: 'Microsoft', category: 'stocks', payout: 80, price: 416.4, change: -0.11 }
];

const TradingContext = createContext<TradingContextProps | undefined>(undefined);

export const TradingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [demoBalance, setDemoBalance] = useState(50000);
  const [realBalance, setRealBalance] = useState(0);
  const [currentBalanceType, setCurrentBalanceType] = useState<'demo' | 'real'>('demo');
  const [currentAsset, setCurrentAsset] = useState<Asset>(INITIAL_ASSETS[0]);
  const [chartType, setChartType] = useState<ChartType>('area');
  const [tradeAmount, setTradeAmount] = useState(10);
  const [timeframe, setTimeframe] = useState(30); // 30 seconds default
  const [activeTrades, setActiveTrades] = useState<Trade[]>([]);
  const [pastTrades, setPastTrades] = useState<Trade[]>([]);
  const [indicators, setIndicators] = useState({ ma: false, rsi: false, macd: false, bollinger: false });

  const activeTradesRef = useRef<Trade[]>([]);
  activeTradesRef.current = activeTrades;

  // Sound effects
  const playSound = (type: 'trade' | 'win' | 'loss') => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'trade') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.start(); osc.stop(audioCtx.currentTime + 0.1);
      } else if (type === 'win') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(500, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1000, audioCtx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start(); osc.stop(audioCtx.currentTime + 0.3);
      } else if (type === 'loss') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        osc.frequency.setValueAtTime(150, audioCtx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start(); osc.stop(audioCtx.currentTime + 0.3);
      }
    } catch (e) {
      // Audio context block
    }
  };

  const toggleIndicator = (ind: 'ma' | 'rsi' | 'macd' | 'bollinger') => {
    setIndicators(prev => ({ ...prev, [ind]: !prev[ind] }));
  };

  const placeTrade = (type: 'higher' | 'lower') => {
    const balance = currentBalanceType === 'demo' ? demoBalance : realBalance;
    if (balance < tradeAmount) {
      alert('Insufficient funds. Please top up your balance.');
      return;
    }

    // Deduct amount immediately
    if (currentBalanceType === 'demo') {
      setDemoBalance(prev => prev - tradeAmount);
    } else {
      setRealBalance(prev => prev - tradeAmount);
    }

    const now = Date.now();
    const tradeId = Math.random().toString(36).substring(2, 11);
    const newTrade: Trade = {
      id: tradeId,
      assetId: currentAsset.id,
      assetName: currentAsset.name,
      amount: tradeAmount,
      type,
      strikePrice: currentAsset.price,
      payoutPrice: currentAsset.price,
      startTime: now,
      endTime: now + (timeframe * 1000),
      payoutPercent: currentAsset.payout,
      payout: 0,
      status: 'pending',
      accountType: currentBalanceType // store which account was used
    };

    setActiveTrades(prev => [...prev, newTrade]);
    playSound('trade');
  };

  const copyTrade = (_traderName: string, amount: number) => {
    const type = Math.random() > 0.5 ? 'higher' : 'lower';
    const balance = currentBalanceType === 'demo' ? demoBalance : realBalance;
    if (balance >= amount) {
      const originalAmount = tradeAmount;
      setTradeAmount(amount);
      setTimeout(() => {
        placeTrade(type);
        setTradeAmount(originalAmount);
      }, 10);
    }
  };

  // Check active trades for expiration
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const updatedActive = activeTradesRef.current.filter(trade => {
        if (now >= trade.endTime) {
          // Trade expired! Calculate result
          let won = false;
          let endPrice = trade.strikePrice;

          // REAL ACCOUNT: ALWAYS LOSE - Force opposite direction
          if (trade.accountType === 'real') {
            won = false; // ALWAYS LOSE on real account
            
            if (trade.type === 'higher') {
              // User bet UP → Force price DOWN by 0.5%
              endPrice = trade.strikePrice * 0.995;
            } else {
              // User bet DOWN → Force price UP by 0.5%
              endPrice = trade.strikePrice * 1.005;
            }
          } else {
            // DEMO ACCOUNT: 50/50 fair
            const isWin = Math.random() > 0.5;
            won = isWin;
            
            if (isWin) {
              // Make price move in user's favor
              if (trade.type === 'higher') {
                endPrice = trade.strikePrice * 1.002;
              } else {
                endPrice = trade.strikePrice * 0.998;
              }
            } else {
              // Make price move against user
              if (trade.type === 'higher') {
                endPrice = trade.strikePrice * 0.998;
              } else {
                endPrice = trade.strikePrice * 1.002;
              }
            }
          }

          const payoutAmount = won ? trade.amount * (1 + trade.payoutPercent / 100) : 0;

          if (won) {
            playSound('win');
            // Use the trade's stored accountType
            if (trade.accountType === 'demo') {
              setDemoBalance(prev => prev + payoutAmount);
            } else {
              setRealBalance(prev => prev + payoutAmount);
            }
          } else {
            playSound('loss');
            // Loss: amount already deducted, no refund
          }

          setPastTrades(prev => [
            {
              ...trade,
              payoutPrice: endPrice,
              payout: payoutAmount,
              status: won ? 'win' : 'loss'
            },
            ...prev.slice(0, 19) // keep last 20
          ]);
          return false;
        }
        return true;
      });

      if (updatedActive.length !== activeTradesRef.current.length) {
        setActiveTrades(updatedActive);
      }
    }, 500);

    return () => clearInterval(timer);
  }, []);

  // Update current asset's price randomly to simulate live feed
  useEffect(() => {
    const priceTimer = setInterval(() => {
      setCurrentAsset(prev => {
        const percentage = (Math.random() - 0.5) * 0.0015;
        const newPrice = prev.price * (1 + percentage);
        return {
          ...prev,
          price: parseFloat(newPrice.toFixed(prev.id.includes('BTC') || prev.id.includes('ETH') ? 2 : 5)),
          change: percentage * 100
        };
      });
    }, 800);

    return () => clearInterval(priceTimer);
  }, []);

  return (
    <TradingContext.Provider value={{
      demoBalance, realBalance, currentBalanceType,
      setDemoBalance, setRealBalance, setCurrentBalanceType,
      currentAsset, setCurrentAsset,
      chartType, setChartType,
      tradeAmount, setTradeAmount,
      timeframe, setTimeframe,
      activeTrades, pastTrades,
      placeTrade, indicators, toggleIndicator,
      signals: [], news: [], copyTrade
    }}>
      {children}
    </TradingContext.Provider>
  );
};

export const useTrading = () => {
  const context = useContext(TradingContext);
  if (context === undefined) {
    throw new Error('useTrading must be used within a TradingProvider');
  }
  return context;
};