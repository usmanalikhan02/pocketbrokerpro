import React, { useState } from 'react';
import { useTrading, Asset, AssetType } from '../context/TradingContext';
import { Search, Globe, Coins, ShieldCheck, Landmark, X } from 'lucide-react';

interface AssetsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_ASSETS: Asset[] = [
  { id: 'EUR_USD', name: 'EUR/USD (OTC)', category: 'forex', payout: 92, price: 1.0845, change: 0.12 },
  { id: 'GBP_USD', name: 'GBP/USD (OTC)', category: 'forex', payout: 88, price: 1.2632, change: -0.05 },
  { id: 'AUD_CAD', name: 'AUD/CAD', category: 'forex', payout: 85, price: 0.9081, change: 0.23 },
  { id: 'BTC_USDT', name: 'BTC/USD', category: 'crypto', payout: 90, price: 67340, change: 1.45 },
  { id: 'ETH_USDT', name: 'ETH/USD', category: 'crypto', payout: 87, price: 3450, change: -0.82 },
  { id: 'XAU_USD', name: 'Gold', category: 'commodities', payout: 82, price: 2155.3, change: 0.45 },
  { id: 'XAG_USD', name: 'Silver', category: 'commodities', payout: 80, price: 24.85, change: -0.15 },
  { id: 'AAPL', name: 'Apple Inc.', category: 'stocks', payout: 85, price: 172.5, change: 0.52 },
  { id: 'NVDA', name: 'NVIDIA Corp.', category: 'stocks', payout: 89, price: 875.2, change: 4.12 },
  { id: 'MSFT', name: 'Microsoft', category: 'stocks', payout: 80, price: 416.4, change: -0.11 }
];

export const AssetsModal: React.FC<AssetsModalProps> = ({ isOpen, onClose }) => {
  const { currentAsset, setCurrentAsset } = useTrading();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<AssetType | 'all'>('all');

  if (!isOpen) return null;

  const filteredAssets = INITIAL_ASSETS.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || asset.category === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#111622] border border-[#232f45] rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 border-b border-[#1b2333] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Landmark className="text-cyan-400 w-6 h-6" />
            <h2 className="text-xl font-black text-white">Select Asset</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#1a2538] rounded-xl text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories and Search */}
        <div className="p-6 bg-[#0b0e14]/50 border-b border-[#1b2333] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex space-x-1 bg-[#111622] p-1 border border-[#1b2333] rounded-xl overflow-x-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition ${activeTab === 'all' ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white hover:bg-[#1a2538]'}`}
            >
              All Assets
            </button>
            <button
              onClick={() => setActiveTab('forex')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition ${activeTab === 'forex' ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white hover:bg-[#1a2538]'}`}
            >
              Forex
            </button>
            <button
              onClick={() => setActiveTab('crypto')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition ${activeTab === 'crypto' ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white hover:bg-[#1a2538]'}`}
            >
              Crypto
            </button>
            <button
              onClick={() => setActiveTab('commodities')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition ${activeTab === 'commodities' ? 'bg-cyan-400 text-black' : 'text-slate-400 hover:text-white hover:bg-[#1a2538]'}`}
            >
              Commodities
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-[#111622] border border-[#232f45] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 w-full md:w-56"
            />
          </div>
        </div>

        {/* Asset List */}
        <div className="max-h-96 overflow-y-auto p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {filteredAssets.map(asset => {
              const isSelected = currentAsset.id === asset.id;
              return (
                <button
                  key={asset.id}
                  onClick={() => {
                    setCurrentAsset(asset);
                    onClose();
                  }}
                  className={`flex items-center justify-between p-4 rounded-2xl transition-all text-left ${isSelected ? 'bg-cyan-500/10 border border-cyan-400/50' : 'bg-[#171f2e]/40 hover:bg-[#171f2e] border border-[#1b2333] hover:border-[#232f45]'}`}
                >
                  <div>
                    <div className="text-xs text-slate-400 flex items-center">
                      <span className="font-extrabold text-white text-sm mr-1.5">{asset.name}</span>
                      {asset.category === 'crypto' && <Coins className="w-3.5 h-3.5 text-amber-400" />}
                      {asset.category === 'forex' && <Globe className="w-3.5 h-3.5 text-blue-400" />}
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium mt-1">Live streaming quotes</div>
                  </div>

                  <div className="text-right">
                    <div className="text-base font-black text-green-400">+{asset.payout}%</div>
                    <div className={`text-[10px] font-bold ${asset.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {asset.change >= 0 ? '+' : ''}{asset.change}%
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="p-4 bg-[#111622] border-t border-[#1b2333] text-center text-xs text-slate-400 flex items-center justify-center space-x-1">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>Regulated streaming rates provided by global liquidity providers.</span>
        </div>
      </div>
    </div>
  );
};