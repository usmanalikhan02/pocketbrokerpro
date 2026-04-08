import React, { useState } from 'react';
import { X, User, Shield, Bell, Palette, Globe, Lock, LogOut, Crown, Award, TrendingUp, Eye, EyeOff, Save } from 'lucide-react';
import { useTrading } from '../context/TradingContext';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { realBalance, demoBalance } = useTrading();
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'preferences'>('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Jawad Demo',
    email: 'jawad@pocketbroker.pk',
    phone: '+923057943838',
    country: 'Pakistan',
    language: 'English',
    timezone: 'Asia/Karachi (PKT)',
    notifications: true,
    soundEffects: true,
    twoFactor: false,
  });

  if (!isOpen) return null;

  const totalTrades = 247;
  const winRate = 68.4;
  const totalProfit = realBalance - 1000;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-[#0f1419] border border-[#1e2738] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#111622] to-[#0f1419] border-b border-[#1e2738] p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <span className="text-2xl font-black text-white">JD</span>
            </div>
            <div>
              <h2 className="text-2xl font-black text-white">Account Settings</h2>
              <p className="text-sm text-slate-400">Manage your profile, security and preferences</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#1e2738] rounded-xl text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-100px)]">
          {/* Sidebar Tabs */}
          <div className="w-56 bg-[#0b0e14] border-r border-[#1e2738] p-4">
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition text-left ${
                  activeTab === 'profile' ? 'bg-[#1e2738] text-white' : 'text-slate-400 hover:text-white hover:bg-[#141a24]'
                }`}
              >
                <User className="w-5 h-5" />
                <span className="font-semibold text-sm">Profile</span>
              </button>
              <button
                onClick={() => setActiveTab('security')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition text-left ${
                  activeTab === 'security' ? 'bg-[#1e2738] text-white' : 'text-slate-400 hover:text-white hover:bg-[#141a24]'
                }`}
              >
                <Shield className="w-5 h-5" />
                <span className="font-semibold text-sm">Security</span>
              </button>
              <button
                onClick={() => setActiveTab('preferences')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition text-left ${
                  activeTab === 'preferences' ? 'bg-[#1e2738] text-white' : 'text-slate-400 hover:text-white hover:bg-[#141a24]'
                }`}
              >
                <Palette className="w-5 h-5" />
                <span className="font-semibold text-sm">Preferences</span>
              </button>
            </nav>

            <div className="mt-8 pt-6 border-t border-[#1e2738]">
              <div className="bg-[#141a24] rounded-xl p-4 border border-[#1e2738]">
                <div className="flex items-center space-x-2 mb-2">
                  <Crown className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold text-amber-400 uppercase">Pro Trader</span>
                </div>
                <div className="text-lg font-black text-white">$50,000</div>
                <div className="text-[11px] text-slate-500">Lifetime volume</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4">Personal Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block">Full Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#0b0e14] border border-[#1e2738] rounded-xl px-4 py-2.5 text-white text-sm focus:border-cyan-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#0b0e14] border border-[#1e2738] rounded-xl px-4 py-2.5 text-white text-sm focus:border-cyan-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block">Phone / WhatsApp</label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#0b0e14] border border-[#1e2738] rounded-xl px-4 py-2.5 text-white text-sm focus:border-cyan-500 focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block">Country</label>
                      <select
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full bg-[#0b0e14] border border-[#1e2738] rounded-xl px-4 py-2.5 text-white text-sm focus:border-cyan-500 focus:outline-none"
                      >
                        <option>Pakistan</option>
                        <option>India</option>
                        <option>USA</option>
                        <option>UK</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-[#0b0e14] border border-[#1e2738] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                      <span className="text-[10px] text-slate-500">TOTAL</span>
                    </div>
                    <div className="text-xl font-black text-white">{totalTrades}</div>
                    <div className="text-xs text-slate-400">Trades</div>
                  </div>
                  <div className="bg-[#0b0e14] border border-[#1e2738] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Award className="w-5 h-5 text-cyan-400" />
                      <span className="text-[10px] text-slate-500">WIN RATE</span>
                    </div>
                    <div className="text-xl font-black text-white">{winRate}%</div>
                    <div className="text-xs text-slate-400">Success</div>
                  </div>
                  <div className="bg-[#0b0e14] border border-[#1e2738] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Crown className="w-5 h-5 text-amber-400" />
                      <span className="text-[10px] text-slate-500">PROFIT</span>
                    </div>
                    <div className={`text-xl font-black ${totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {totalProfit >= 0 ? '+' : ''}${Math.abs(totalProfit).toFixed(0)}
                    </div>
                    <div className="text-xs text-slate-400">Real P/L</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-4">Account Balances</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-[#0b0e14] to-[#141a24] border border-[#1e2738] rounded-xl p-5">
                      <div className="text-xs text-slate-400 mb-1">Demo Account</div>
                      <div className="text-2xl font-black text-cyan-400">${demoBalance.toLocaleString()}</div>
                      <div className="text-[11px] text-slate-500 mt-2">Practice with virtual funds</div>
                    </div>
                    <div className="bg-gradient-to-br from-[#0b0e14] to-[#141a24] border border-[#1e2738] rounded-xl p-5">
                      <div className="text-xs text-slate-400 mb-1">Real Account</div>
                      <div className="text-2xl font-black text-green-400">${realBalance.toLocaleString()}</div>
                      <div className="text-[11px] text-slate-500 mt-2">Withdrawable balance</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4">Change Password</h3>
                  <div className="space-y-3 max-w-md">
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block">Current Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          className="w-full bg-[#0b0e14] border border-[#1e2738] rounded-xl px-4 py-2.5 pr-10 text-white text-sm focus:border-cyan-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block">New Password</label>
                      <input
                        type="password"
                        placeholder="Minimum 8 characters"
                        className="w-full bg-[#0b0e14] border border-[#1e2738] rounded-xl px-4 py-2.5 text-white text-sm focus:border-cyan-500 focus:outline-none"
                      />
                    </div>
                    <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition flex items-center space-x-2">
                      <Lock className="w-4 h-4" />
                      <span>Update Password</span>
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#1e2738] pt-6">
                  <h3 className="text-lg font-bold text-white mb-4">Two-Factor Authentication</h3>
                  <div className="bg-[#0b0e14] border border-[#1e2738] rounded-xl p-5 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white mb-1">Secure your account with 2FA</div>
                      <div className="text-xs text-slate-400">Add an extra layer of security using authenticator app</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.twoFactor}
                        onChange={(e) => setFormData({ ...formData, twoFactor: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-[#1e2738] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                    </label>
                  </div>
                </div>

                <div className="border-t border-[#1e2738] pt-6">
                  <h3 className="text-lg font-bold text-white mb-4">Connected WhatsApp</h3>
                  <div className="bg-[#0b0e14] border border-green-500/30 rounded-xl p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                          <span className="text-green-400 font-bold">✓</span>
                        </div>
                        <div>
                          <div className="font-semibold text-white">{formData.phone}</div>
                          <div className="text-xs text-green-400">Verified for deposits & withdrawals</div>
                        </div>
                      </div>
                      <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-1 rounded font-bold">ACTIVE</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4">Appearance</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {['Dark (Default)', 'Midnight', 'AMOLED'].map((theme) => (
                      <button
                        key={theme}
                        className={`p-4 rounded-xl border text-left transition ${
                          theme === 'Dark (Default)'
                            ? 'bg-[#1e2738] border-cyan-500/50'
                            : 'bg-[#0b0e14] border-[#1e2738] hover:border-[#2a3548]'
                        }`}
                      >
                        <div className="w-full h-12 rounded-lg bg-gradient-to-br from-[#0b0e14] to-[#1e2738] mb-2 border border-[#2a3548]"></div>
                        <div className="text-sm font-semibold text-white">{theme}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-4">Localization</h3>
                  <div className="grid grid-cols-2 gap-4 max-w-md">
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block flex items-center space-x-1">
                        <Globe className="w-3.5 h-3.5" />
                        <span>Language</span>
                      </label>
                      <select
                        value={formData.language}
                        onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                        className="w-full bg-[#0b0e14] border border-[#1e2738] rounded-xl px-4 py-2.5 text-white text-sm focus:border-cyan-500 focus:outline-none"
                      >
                        <option>English</option>
                        <option>اردو (Urdu)</option>
                        <option>हिन्दी</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1.5 block">Timezone</label>
                      <select className="w-full bg-[#0b0e14] border border-[#1e2738] rounded-xl px-4 py-2.5 text-white text-sm focus:border-cyan-500 focus:outline-none">
                        <option>Asia/Karachi (PKT)</option>
                        <option>Asia/Dubai (GST)</option>
                        <option>UTC</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-4">Notifications</h3>
                  <div className="space-y-3">
                    {[
                      { key: 'notifications', label: 'Trade alerts & signals', desc: 'Get notified for winning trades and new signals' },
                      { key: 'soundEffects', label: 'Sound effects', desc: 'Play sounds for trade open/close' },
                    ].map((item) => (
                      <div key={item.key} className="bg-[#0b0e14] border border-[#1e2738] rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Bell className="w-5 h-5 text-slate-500" />
                          <div>
                            <div className="font-semibold text-white text-sm">{item.label}</div>
                            <div className="text-xs text-slate-500">{item.desc}</div>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData[item.key as keyof typeof formData] as boolean}
                            onChange={(e) => setFormData({ ...formData, [item.key]: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-[#1e2738] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Save Bar */}
            <div className="sticky bottom-0 mt-8 -mx-6 -mb-6 px-6 py-4 bg-[#0f1419] border-t border-[#1e2738] flex items-center justify-between">
              <button className="flex items-center space-x-2 text-red-400 hover:text-red-300 text-sm font-semibold transition">
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
              <button
                onClick={onClose}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition flex items-center space-x-2 shadow-lg shadow-cyan-600/20"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};