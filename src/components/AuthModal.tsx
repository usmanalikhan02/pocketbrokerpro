import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, Eye, EyeOff, LogIn, UserPlus, Smartphone } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: { name: string; email: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!isLogin && !formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!isLogin && !formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Simulate authentication
    const userData = {
      name: isLogin ? formData.email.split('@')[0] : formData.name,
      email: formData.email
    };

    // Save to localStorage
    localStorage.setItem('pocket_broker_user', JSON.stringify(userData));
    localStorage.setItem('pocket_broker_auth', 'true');
    
    onAuthSuccess(userData);
    onClose();
  };

  const handleDemoLogin = () => {
    const demoUser = { name: 'Demo Trader', email: 'demo@pocketbroker.pk' };
    localStorage.setItem('pocket_broker_user', JSON.stringify(demoUser));
    localStorage.setItem('pocket_broker_auth', 'true');
    onAuthSuccess(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-[#0f1419] border border-[#1e293b] rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#1e293b] to-[#0f172a] p-8 border-b border-[#1e293b]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 grid place-items-center transition-colors"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
          
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 grid place-items-center shadow-lg shadow-violet-900/30">
              <span className="text-white font-black text-xl">P</span>
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Pocket Broker</h2>
              <p className="text-xs text-slate-400">Pakistan's #1 Trading Platform</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#1e293b] bg-[#0b0e14]">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 text-sm font-bold transition-all relative ${
              isLogin ? 'text-white' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </div>
            {isLogin && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500" />}
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 text-sm font-bold transition-all relative ${
              !isLogin ? 'text-white' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <div className="flex items-center justify-center space-x-2">
              <UserPlus className="w-4 h-4" />
              <span>Sign Up</span>
            </div>
            {!isLogin && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-500" />}
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          {!isLogin && (
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Muhammad Ali"
                  className={`w-full bg-[#0b0e14] border ${errors.name ? 'border-red-500/50' : 'border-[#1e293b]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all`}
                />
              </div>
              {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@example.com"
                className={`w-full bg-[#0b0e14] border ${errors.email ? 'border-red-500/50' : 'border-[#1e293b]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all`}
              />
            </div>
            {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
          </div>

          {!isLogin && (
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">WhatsApp Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+923057943838"
                  className={`w-full bg-[#0b0e14] border ${errors.phone ? 'border-red-500/50' : 'border-[#1e293b]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all`}
                />
              </div>
              {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
              <p className="text-[10px] text-slate-500 mt-1">For deposits & withdrawals via JazzCash/Easypaisa</p>
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className={`w-full bg-[#0b0e14] border ${errors.password ? 'border-red-500/50' : 'border-[#1e293b]'} rounded-xl pl-10 pr-11 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password}</p>}
          </div>

          {!isLogin && (
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                  className={`w-full bg-[#0b0e14] border ${errors.confirmPassword ? 'border-red-500/50' : 'border-[#1e293b]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all`}
                />
              </div>
              {errors.confirmPassword && <p className="text-xs text-red-400 mt-1">{errors.confirmPassword}</p>}
            </div>
          )}

          {isLogin && (
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-[#1e293b] bg-[#0b0e14] text-violet-600 focus:ring-violet-500/20" />
                <span className="text-xs text-slate-400">Remember me</span>
              </label>
              <button type="button" className="text-xs text-violet-400 hover:text-violet-300 font-medium">
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 rounded-xl font-bold text-white shadow-lg shadow-violet-900/25 transition-all hover:shadow-violet-900/40 hover:scale-[1.01] active:scale-[0.99]"
          >
            {isLogin ? 'Login to Trade' : 'Create Account'}
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#1e293b]"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-[#0f1419] text-[11px] text-slate-500 uppercase tracking-wider">or</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full py-3 bg-[#0b0e14] border border-[#1e293b] hover:border-[#2a3441] rounded-xl font-bold text-slate-300 hover:text-white transition-all flex items-center justify-center space-x-2"
          >
            <Smartphone className="w-4 h-4" />
            <span>Continue as Demo</span>
          </button>
        </form>

        {/* Footer */}
        <div className="px-8 pb-6">
          <p className="text-[11px] text-center text-slate-600">
            By continuing, you agree to our{' '}
            <a href="#" className="text-slate-500 hover:text-slate-400 underline">Terms</a>
            {' '}and{' '}
            <a href="#" className="text-slate-500 hover:text-slate-400 underline">Privacy Policy</a>
          </p>
          <div className="mt-4 flex items-center justify-center space-x-4 text-[10px] text-slate-600">
            <span className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span>SSL Secured</span>
            </span>
            <span>•</span>
            <span>24/7 Support</span>
            <span>•</span>
            <span>WhatsApp: +923057943838</span>
          </div>
        </div>
      </div>
    </div>
  );
};