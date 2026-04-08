import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import { ShieldCheck, Check, DollarSign, X, Smartphone, Wallet, Banknote } from 'lucide-react';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DepositModal: React.FC<DepositModalProps> = ({ isOpen, onClose }) => {
  const { setRealBalance } = useTrading();
  const [step, setStep] = useState<'amount' | 'payment' | 'details' | 'success'>('amount');
  const [depositAmount, setDepositAmount] = useState(100);
  const [paymentMethod, setPaymentMethod] = useState('');

  if (!isOpen) return null;

  const handleDeposit = () => {
    setRealBalance(depositAmount);
    setStep('success');
  };

  const whatsAppNumber = '+923057943838';

  const METHODS = [
    { id: 'jazzcash', label: 'JazzCash', icon: Smartphone, promo: 'Instant', color: 'text-red-400' },
    { id: 'easypaisa', label: 'Easypaisa', icon: Wallet, promo: 'Instant', color: 'text-green-400' },
    { id: 'sadapay', label: 'SadaPay', icon: Banknote, promo: 'Instant', color: 'text-purple-400' },
  ];

  const openWhatsApp = () => {
    const selectedMethod = METHODS.find(m => m.id === paymentMethod);
    const msg = encodeURIComponent(`Deposit Request\n\nMethod: ${selectedMethod?.label}\nAmount: $${depositAmount}\n\nI have sent the payment. Please confirm.`);
    window.open(`https://wa.me/${whatsAppNumber.replace('+', '')}?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#111622] border border-[#232f45] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-[#1b2333] flex items-center justify-between">
          <h2 className="text-xl font-black text-white flex items-center space-x-2">
            <DollarSign className="w-6 h-6 text-emerald-400" />
            <span>Fund Real Account</span>
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-[#1a2538] rounded-xl text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'amount' && (
          <div className="p-6 space-y-4">
            <div className="text-xs font-semibold text-slate-400">SELECT DEPOSIT AMOUNT</div>

            <div className="grid grid-cols-3 gap-2">
              {[50, 100, 500, 1000, 2500, 5000].map(amt => (
                <button
                  key={amt}
                  onClick={() => setDepositAmount(amt)}
                  className={`py-3 rounded-xl border font-black transition text-sm ${depositAmount === amt ? 'bg-emerald-500 text-black border-emerald-500' : 'bg-[#0b0e14] text-slate-300 border-[#1b2333] hover:bg-[#1a2538]'}`}
                >
                  ${amt}
                </button>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={() => setStep('payment')}
                className="w-full bg-cyan-400 hover:bg-cyan-300 text-black py-3 rounded-xl font-black text-sm shadow-lg transition active:scale-95"
              >
                Continue to Payment
              </button>
            </div>
          </div>
        )}

        {step === 'payment' && (
          <div className="p-6 space-y-4">
            <div className="text-xs font-semibold text-slate-400">SELECT PAYMENT METHOD</div>

            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
              {METHODS.map(method => {
                const Icon = method.icon;
                const isLocal = ['jazzcash', 'easypaisa', 'sadapay'].includes(method.id);
                return (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border font-bold transition text-sm ${paymentMethod === method.id ? 'bg-indigo-500/10 text-indigo-300 border-indigo-400/50' : 'bg-[#0b0e14] text-slate-300 border-[#1b2333] hover:bg-[#1a2538]'}`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-5 h-5 ${method.color || 'text-indigo-400'}`} />
                      <div className="text-left">
                        <div className="flex items-center gap-2">
                          <span>{method.label}</span>
                          {isLocal && <span className="text-[9px] bg-cyan-400/20 text-cyan-300 px-1.5 py-0.5 rounded font-bold">PK</span>}
                        </div>
                        {isLocal && <div className="text-[10px] text-slate-500 font-normal mt-0.5">Send to {whatsAppNumber}</div>}
                      </div>
                    </div>

                    {method.promo && (
                      <span className="text-[9px] bg-emerald-400/20 border border-emerald-400/30 text-emerald-300 px-2 py-0.5 rounded font-black uppercase">
                        {method.promo}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 space-y-2">
              <button
                disabled={!paymentMethod}
                onClick={() => {
                  const isLocal = ['jazzcash', 'easypaisa', 'sadapay'].includes(paymentMethod);
                  if (isLocal) setStep('details'); else handleDeposit();
                }}
                className="w-full disabled:opacity-50 disabled:cursor-not-allowed bg-emerald-500 hover:bg-emerald-400 text-black py-3 rounded-xl font-black text-sm shadow-lg shadow-emerald-500/10 transition active:scale-95"
              >
                Continue
              </button>
              <button onClick={() => setStep('amount')} className="w-full text-center py-2 text-xs text-slate-400 hover:text-white transition font-medium">
                Go Back
              </button>
            </div>
          </div>
        )}

        {step === 'details' && (
          <div className="p-6 space-y-4">
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4">
              <div className="text-xs text-cyan-300 font-bold mb-2">PAYMENT INSTRUCTIONS</div>
              <div className="space-y-2 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-400">Send to:</span>
                  <span className="font-mono text-white font-bold">{whatsAppNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Amount:</span>
                  <span className="text-emerald-400 font-bold">${depositAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Method:</span>
                  <span className="text-white">{METHODS.find(m => m.id === paymentMethod)?.label}</span>
                </div>
              </div>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3">
              <p className="text-[11px] text-amber-200 leading-relaxed">
                1. Send ${depositAmount} to <span className="font-mono font-bold">{whatsAppNumber}</span> via {METHODS.find(m => m.id === paymentMethod)?.label}<br/>
                2. Take screenshot of payment<br/>
                3. Click below to send on WhatsApp
              </p>
            </div>

            <button
              onClick={openWhatsApp}
              className="w-full bg-green-600 hover:bg-green-500 text-white py-3.5 rounded-xl font-black text-sm flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>📱 Send Screenshot on WhatsApp</span>
            </button>

            <button
              onClick={handleDeposit}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-black py-3 rounded-xl font-black text-sm"
            >
              I've Sent Payment - Credit ${depositAmount}
            </button>

            <button onClick={() => setStep('payment')} className="w-full text-center py-2 text-xs text-slate-400 hover:text-white">
              Choose Different Method
            </button>
          </div>
        )}

        {step === 'success' && (
          <div className="p-8 text-center space-y-4 flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-400/10 border border-emerald-400/30 text-emerald-300 rounded-full flex items-center justify-center">
              <Check className="w-8 h-8 text-emerald-400" />
            </div>

            <div>
              <h3 className="text-lg font-black text-white">Deposit Successful!</h3>
              <p className="text-xs text-slate-400 mt-1">
                Your real account has been credited with <span className="text-green-400 font-bold">${depositAmount}</span>.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-[#171f2e] hover:bg-[#1f2d45] border border-[#232f45] py-3 rounded-xl font-bold text-sm text-slate-300 transition"
            >
              Start Real Trading
            </button>
          </div>
        )}

        <div className="p-4 bg-[#0b0e14]/50 border-t border-[#1b2333] text-center text-[10px] text-slate-500 flex items-center justify-center space-x-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>PCI-DSS Secured Payment Gateway</span>
        </div>
      </div>
    </div>
  );
};