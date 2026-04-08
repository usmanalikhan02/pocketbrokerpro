import React, { useEffect, useRef, useState } from 'react';
import { useTrading } from '../context/TradingContext';
import { BarChart2, Activity, Eye, Settings } from 'lucide-react';

interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export const ChartArea: React.FC = () => {
  const {
    currentAsset,
    chartType,
    setChartType,
    indicators,
    toggleIndicator,
    activeTrades
  } = useTrading();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [candles, setCandles] = useState<Candle[]>([]);

  // Generate initial candle history on asset change
  useEffect(() => {
    let price = currentAsset.price;
    const history: Candle[] = [];
    const now = Date.now();

    for (let i = 40; i >= 0; i--) {
      const open = price + (Math.random() - 0.5) * (price * 0.005);
      const close = price + (Math.random() - 0.5) * (price * 0.005);
      const high = Math.max(open, close) + Math.random() * (price * 0.002);
      const low = Math.min(open, close) - Math.random() * (price * 0.002);

      history.push({
        time: now - i * 3000,
        open,
        high,
        low,
        close
      });
      price = close;
    }
    setCandles(history);
  }, [currentAsset.id]);

  // Update last candle in real time with the current price
  useEffect(() => {
    setCandles(prev => {
      if (prev.length === 0) return prev;
      const updated = [...prev];
      const last = { ...updated[updated.length - 1] };
      last.close = currentAsset.price;
      last.high = Math.max(last.high, currentAsset.price);
      last.low = Math.min(last.low, currentAsset.price);
      updated[updated.length - 1] = last;
      return updated;
    });
  }, [currentAsset.price]);

  // Push new candles over time
  useEffect(() => {
    const interval = setInterval(() => {
      setCandles(prev => {
        if (prev.length === 0) return prev;
        const last = prev[prev.length - 1];
        const newCandle: Candle = {
          time: Date.now(),
          open: last.close,
          high: last.close,
          low: last.close,
          close: last.close
        };
        // Keep history size manageable
        const trimmed = prev.length > 60 ? prev.slice(1) : prev;
        return [...trimmed, newCandle];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Draw on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const container = containerRef.current;
    if (container) {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    }

    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    if (candles.length < 5) return;

    // Find min and max price for scaling
    const prices = candles.flatMap(c => [c.high, c.low]);
    const minPrice = Math.min(...prices) * 0.999;
    const maxPrice = Math.max(...prices) * 1.001;
    const priceRange = maxPrice - minPrice;

    const scaleY = (price: number) => {
      return h - ((price - minPrice) / priceRange) * (h - 100) - 50;
    };

    const scaleX = (index: number) => {
      return (index / (candles.length - 1)) * (w - 100) + 20;
    };

    // Draw Grid
    ctx.strokeStyle = '#1d2739';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 1; i < 6; i++) {
      const y = (h / 6) * i;
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    for (let i = 1; i < 10; i++) {
      const x = (w / 10) * i;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    ctx.stroke();

    // Draw Moving Average if enabled
    if (indicators.ma) {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const maPeriod = 7;
      for (let i = maPeriod; i < candles.length; i++) {
        const slice = candles.slice(i - maPeriod, i);
        const avg = slice.reduce((sum, c) => sum + c.close, 0) / maPeriod;
        const x = scaleX(i);
        const y = scaleY(avg);
        if (i === maPeriod) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Draw Bollinger Bands if enabled
    if (indicators.bollinger) {
      ctx.strokeStyle = '#a855f7';
      ctx.fillStyle = 'rgba(168, 85, 247, 0.05)';
      ctx.lineWidth = 1;

      const period = 10;
      const bands: { x: number; upper: number; lower: number }[] = [];

      for (let i = period; i < candles.length; i++) {
        const slice = candles.slice(i - period, i);
        const avg = slice.reduce((sum, c) => sum + c.close, 0) / period;
        const variance = slice.reduce((sum, c) => sum + Math.pow(c.close - avg, 2), 0) / period;
        const stdDev = Math.sqrt(variance);

        bands.push({
          x: scaleX(i),
          upper: scaleY(avg + stdDev * 2),
          lower: scaleY(avg - stdDev * 2)
        });
      }

      ctx.beginPath();
      bands.forEach((b, i) => {
        if (i === 0) ctx.moveTo(b.x, b.upper);
        else ctx.lineTo(b.x, b.upper);
      });
      for (let i = bands.length - 1; i >= 0; i--) {
        ctx.lineTo(bands[i].x, bands[i].lower);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Area Chart or Line Chart fill
    if (chartType === 'area' || chartType === 'line') {
      ctx.beginPath();
      ctx.moveTo(scaleX(0), scaleY(candles[0].close));
      for (let i = 1; i < candles.length; i++) {
        ctx.lineTo(scaleX(i), scaleY(candles[i].close));
      }

      if (chartType === 'area') {
        ctx.lineTo(scaleX(candles.length - 1), h);
        ctx.lineTo(scaleX(0), h);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, 'rgba(6, 182, 212, 0.3)');
        gradient.addColorStop(1, 'rgba(6, 182, 212, 0.0)');
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Candlesticks or Heiken Ashi
    if (chartType === 'candles' || chartType === 'heiken-ashi') {
      candles.forEach((c, i) => {
        const x = scaleX(i);
        const openY = scaleY(c.open);
        const closeY = scaleY(c.close);
        const highY = scaleY(c.high);
        const lowY = scaleY(c.low);

        const isGreen = c.close >= c.open;
        const color = isGreen ? '#10b981' : '#ef4444';

        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 1.5;

        // Wick
        ctx.beginPath();
        ctx.moveTo(x, highY);
        ctx.lineTo(x, lowY);
        ctx.stroke();

        // Body
        const bodyWidth = 8;
        ctx.fillRect(x - bodyWidth / 2, Math.min(openY, closeY), bodyWidth, Math.max(0.5, Math.abs(closeY - openY)));
      });
    }

    // Draw Current Price Line and Glow
    const lastCandle = candles[candles.length - 1];
    const lastY = scaleY(lastCandle.close);

    ctx.strokeStyle = '#10b981';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, lastY);
    ctx.lineTo(w, lastY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Price label right tag
    ctx.fillStyle = '#10b981';
    ctx.fillRect(w - 75, lastY - 12, 75, 24);
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(currentAsset.price.toString(), w - 70, lastY + 4);

    // Active Trades lines
    activeTrades.forEach(trade => {
      const tradeY = scaleY(trade.strikePrice);
      ctx.strokeStyle = trade.type === 'higher' ? '#10b981' : '#ef4444';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.moveTo(0, tradeY);
      ctx.lineTo(w, tradeY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Badge
      ctx.fillStyle = trade.type === 'higher' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)';
      ctx.fillRect(20, tradeY - 10, 100, 20);
      ctx.fillStyle = '#ffffff';
      ctx.font = '10px sans-serif';
      ctx.fillText(`${trade.type === 'higher' ? '▲ BUY' : '▼ SELL'} @ ${trade.strikePrice}`, 25, tradeY + 4);
    });

  }, [candles, chartType, indicators, currentAsset, activeTrades]);

  return (
    <div className="flex-1 bg-[#0b0e14] flex flex-col relative select-none">
      {/* Chart Toolbar */}
      <div className="h-10 md:h-12 border-b border-[#1b2333] flex items-center justify-between px-2 md:px-4 bg-[#111622]/60 backdrop-blur-sm z-30 overflow-x-auto">
        <div className="flex items-center space-x-2 md:space-x-4 shrink-0">
          <div className="flex items-center space-x-1 border-r border-[#1b2333] pr-2 md:pr-4">
            <button
              onClick={() => setChartType('area')}
              className={`p-1 md:p-1.5 rounded-lg text-[10px] md:text-xs font-semibold flex items-center space-x-1 ${chartType === 'area' ? 'bg-[#1a2538] text-cyan-400 border border-cyan-400/20' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Activity className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span className="hidden sm:inline">Area</span>
            </button>
            <button
              onClick={() => setChartType('candles')}
              className={`p-1 md:p-1.5 rounded-lg text-[10px] md:text-xs font-semibold flex items-center space-x-1 ${chartType === 'candles' ? 'bg-[#1a2538] text-cyan-400 border border-cyan-400/20' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <BarChart2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span className="hidden sm:inline">Candles</span>
            </button>
          </div>

          <div className="flex items-center space-x-1">
            <span className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider mr-1 md:mr-2 hidden md:flex items-center">
              <Eye className="w-3.5 h-3.5 mr-1 text-indigo-400" /> Indicators:
            </span>
            <button
              onClick={() => toggleIndicator('ma')}
              className={`px-2 md:px-2.5 py-0.5 md:py-1 rounded-lg text-[10px] md:text-xs font-medium border transition ${indicators.ma ? 'bg-amber-400/10 text-amber-300 border-amber-400/30' : 'bg-slate-800/50 border-[#232f45] text-slate-400 hover:bg-[#1f293a]'}`}
            >
              MA
            </button>
            <button
              onClick={() => toggleIndicator('bollinger')}
              className={`px-2 md:px-2.5 py-0.5 md:py-1 rounded-lg text-[10px] md:text-xs font-medium border transition hidden sm:block ${indicators.bollinger ? 'bg-purple-400/10 text-purple-300 border-purple-400/30' : 'bg-slate-800/50 border-[#232f45] text-slate-400 hover:bg-[#1f293a]'}`}
            >
              BB
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs text-slate-400 shrink-0">
          <Settings className="w-3.5 h-3.5 md:w-4 md:h-4 cursor-pointer hover:text-white transition" />
        </div>
      </div>

      {/* Actual Graph Canvas */}
      <div ref={containerRef} className="flex-1 relative overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0" />

        {/* Floating background branding logo watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <div className="text-9xl font-black tracking-widest text-white select-none uppercase">POCKET</div>
        </div>
      </div>
    </div>
  );
};