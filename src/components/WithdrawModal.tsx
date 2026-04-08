import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import { Banknote, ShieldCheck, Check, X, ArrowDownRight, Smartphone, Wallet } from 'lucide-react';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({ isOpen, onClose }) => {
  const { realBalance, demoBalance, currentBalanceType, setRealBalance } = useTrading();
  const [step, setStep] = useState<'amount' | 'method' | 'details' | 'success'>('amount');
  const [amount, setAmount] = useState(50);
  const [method, setMethod] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');

  const whatsappNumber = '+923057943838';
  const balance = currentBalanceType === 'real' ? realBalance : demoBalance;

  if (!isOpen) return null;

  const handleWithdraw = () => {
    if (currentBalanceType === 'real' && balance >= amount) {
      setRealBalance(balance - amount);
    }
    setStep('success');
  };

  const METHODS = [
    { id: 'jazzcash', label: 'JazzCash', icon: Smartphone, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30' },
    { id: 'easypaisa', label: 'Easypaisa', icon: Wallet, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/30' },
    { id: 'sadapay', label: 'SadaPay', icon: Banknote, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30' }
  ];

  const openWhatsApp = () => {
    const msg = encodeURIComponent(`Withdrawal Request\n\nMethod: ${method}\nAmount: $${amount}\nAccount: ${accountNumber}\nName: ${accountName}\n\nPlease process my withdrawal.`);
    window.open(`https://wa.me/${whatsappNumber.replace('+', '')}?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#111622] border border-[#232f45] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-[#1b2333] flex items-center justify-between">
          <h2 className="text-xl font-black text-white flex items-center space-x-2">
            <ArrowDownRight className="w-6 h-6 text-red-400" />
            <span>Withdraw Funds</span>
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-[#1a2538] rounded-xl text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'amount' && (
          <div className="p-6 space-y-4">
            <div className="bg-[#0b0e14] border border-[#1b2333] rounded-xl p-4 text-center">
              <div className="text-xs text-slate-400 uppercase font-semibold">Available Balance</div>
              <div className="text-2xl font-black text-white mt-1">${balance.toFixed(2)}</div>
              <div className="text-[10px] text-slate-500 mt-1">{currentBalanceType === 'real' ? 'Real Account' : 'Demo Account'}</div>
            </div>

            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">WITHDRAWAL AMOUNT</div>
            <div className="grid grid-cols-3 gap-2">
              {[20, 50, 100, 200, 500, 1000].filter(v => v <= balance).map(amt => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt)}
                  className={`py-3 rounded-xl border font-black transition text-sm ${amount === amt ? 'bg-red-500 text-white border-red-500' : 'bg-[#0b0e14] text-slate-300 border-[#1b2333] hover:bg-[#1a2538]'}`}
                >
                  ${amt}
                </button>
              ))}
            </div>

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Math.min(balance, Math.max(1, Number(e.target.value))))}
              className="w-full bg-[#0b0e14] border border-[#1b2333] rounded-xl px-4 py-3 text-white font-bold text-center outline-none focus:border-red-500/50"
              placeholder="Custom amount"
            />

            <button
              onClick={() => setStep('method')}
              disabled={amount > balance || amount < 10}
              className="w-full bg-red-500 hover:bg-red-400 text-white py-3 rounded-xl font-black text-sm shadow-lg transition disabled:opacity-50"
            >
              Continue
            </button>

            {amount < 10 && <p className="text-[11px] text-center text-amber-400">Minimum withdrawal: $10</p>}
          </div>
        )}

        {step === 'method' && (
          <div className="p-6 space-y-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">SELECT METHOD</div>
            <div className="space-y-2">
              {METHODS.map(m => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition ${method === m.id ? m.bg : 'bg-[#0b0e14] border-[#1b2333] hover:bg-[#1a2538]'}`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-5 h-5 ${m.color}`} />
                      <span className="font-bold text-white">{m.label}</span>
                    </div>
                    {method === m.id && <Check className="w-4 h-4 text-white" />}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              <button onClick={() => setStep('amount')} className="flex-1 bg-[#171f2e] py-3 rounded-xl text-xs font-bold text-slate-300 hover:bg-[#1f2d45]">Back</button>
              <button
                disabled={!method}
                onClick={() => setStep('details')}
                className="flex-1 bg-red-500 hover:bg-red-400 disabled:opacity-50 text-white py-3 rounded-xl font-black text-sm"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 'details' && (
          <div className="p-6 space-y-4">
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3">
              <p className="text-[11px] text-amber-300 font-medium">
                Send ${amount} to {whatsappNumber} via {METHODS.find(m => m.id === method)?.label}, then send screenshot on WhatsApp
              </p>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">Account Number / JazzCash ID</label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="03XXXXXXXXX"
                className="w-full bg-[#0b0e14] border border-[#1b2333] rounded-xl px-4 py-3 text-white outline-none focus:border-red-500/50"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">Account Holder Name</label>
              <input
                type="text"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="Your full name"
                className="w-full bg-[#0b0e14] border border-[#1b2333] rounded-xl px-4 py-3 text-white outline-none focus:border-red-500/50"
              />
            </div>

            <div className="bg-[#0b0e14] border border-[#1b2333] rounded-xl p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Withdrawal to:</span>
                <span className="font-mono text-white">{whatsappNumber}</span>
              </div>
              <button
                onClick={openWhatsApp}
                className="w-full mt-2 bg-green-600 hover:bg-green-500 text-white py-2.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-2"
              >
                <span>Send WhatsApp Screenshot</span>
              </button>
            </div>

            <button
              onClick={handleWithdraw}
              disabled={!accountNumber || !accountName}
              className="w-full bg-red-500 hover:bg-red-400 disabled:opacity-50 text-white py-3 rounded-xl font-black text-sm"
            >
              Confirm Withdrawal of ${amount}
            </button>
          </div>
        )}

        {step === 'success' && (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-red-400/10 border border-red-400/30 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-red-400" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Withdrawal Requested!</h3>
              <p className="text-xs text-slate-400 mt-2">
                ${amount} withdrawal via {METHODS.find(m => m.id === method)?.label} is being processed.
              </p>
              <p className="text-[11px] text-amber-300 mt-2">
                Send payment screenshot to WhatsApp {whatsappNumber}
              </p>
            </div>
            <button onClick={onClose} className="w-full bg-[#171f2e] hover:bg-[#1f2d45] py-3 rounded-xl font-bold text-sm text-slate-300">
              Done
            </button>
          </div>
        )}

        <div className="p-4 bg-[#0b0e14]/50 border-t border-[#1b2333] text-center text-[10px] text-slate-500 flex items-center justify-center space-x-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Withdrawals processed within 5-30 minutes</span>
        </div>
      </div>
    </div>
  );
};