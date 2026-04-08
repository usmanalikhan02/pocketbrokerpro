import React, { useState } from 'react';
import { X, Settings, Volume2, Bell, Moon, Sun, Monitor, Zap, TrendingUp, Shield, Globe, Keyboard, Palette } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [settings, setSettings] = useState({
    theme: 'dark',
    soundEnabled: true,
    notifications: true,
    tradeConfirm: true,
    oneClickTrade: false,
    showBalance: true,
    chartAnimations: true,
    autoScroll: true,
    language: 'en',
  });

  if (!isOpen) return null;

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-[#0f1419] border border-[#1e2738] rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#111622] to-[#0f1419] border-b border-[#1e2738] p-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#1e2738] rounded-xl flex items-center justify-center">
              <Settings className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">Settings</h2>
              <p className="text-xs text-slate-400">Customize your trading experience</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#1e2738] rounded-xl text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(85vh-80px)] p-6 space-y-6">
          {/* Appearance */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
              <Palette className="w-4 h-4 text-cyan-400" />
              <span>Appearance</span>
            </h3>
            <div className="bg-[#0b0e14] border border-[#1e2738] rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm font-semibold text-white">Theme</div>
                  <div className="text-xs text-slate-500">Choose your preferred color scheme</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'dark', label: 'Dark', icon: Moon },
                  { id: 'light', label: 'Light', icon: Sun },
                  { id: 'auto', label: 'Auto', icon: Monitor },
                ].map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setSettings({ ...settings, theme: theme.id })}
                    className={`p-3 rounded-lg border transition ${
                      settings.theme === theme.id
                        ? 'bg-[#1e2738] border-cyan-500/50 text-white'
                        : 'bg-[#141a24] border-[#1e2738] text-slate-400 hover:text-white hover:border-[#2a3548]'
                    }`}
                  >
                    <theme.icon className="w-5 h-5 mx-auto mb-1.5" />
                    <div className="text-xs font-semibold">{theme.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Trading */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Trading</span>
            </h3>
            <div className="bg-[#0b0e14] border border-[#1e2738] rounded-xl divide-y divide-[#1e2738]">
              {[
                { key: 'tradeConfirm', label: 'Trade confirmation', desc: 'Show confirmation before placing trades', icon: Shield },
                { key: 'oneClickTrade', label: 'One-click trading', desc: 'Execute trades instantly without confirmation', icon: Zap, warning: true },
                { key: 'showBalance', label: 'Show balance in header', desc: 'Display account balance at all times', icon: TrendingUp },
                { key: 'chartAnimations', label: 'Chart animations', desc: 'Enable smooth price animations', icon: Monitor },
                { key: 'autoScroll', label: 'Auto-scroll chart', desc: 'Keep latest candle in view', icon: Monitor },
              ].map((item) => (
                <div key={item.key} className="p-4 flex items-center justify-between">
                  <div className="flex items-start space-x-3">
                    <item.icon className={`w-5 h-5 mt-0.5 ${item.warning ? 'text-amber-400' : 'text-slate-500'}`} />
                    <div>
                      <div className="text-sm font-semibold text-white flex items-center space-x-2">
                        <span>{item.label}</span>
                        {item.warning && <span className="text-[9px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded font-bold">RISKY</span>}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings[item.key as keyof typeof settings] as boolean}
                      onChange={() => toggleSetting(item.key as keyof typeof settings)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-[#1e2738] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Sound & Notifications */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-green-400" />
              <span>Sound & Notifications</span>
            </h3>
            <div className="bg-[#0b0e14] border border-[#1e2738] rounded-xl divide-y divide-[#1e2738]">
              {[
                { key: 'soundEnabled', label: 'Trade sounds', desc: 'Play sound on trade open/close', icon: Volume2 },
                { key: 'notifications', label: 'Push notifications', desc: 'Desktop alerts for trade results', icon: Bell },
              ].map((item) => (
                <div key={item.key} className="p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <item.icon className="w-5 h-5 text-slate-500" />
                    <div>
                      <div className="text-sm font-semibold text-white">{item.label}</div>
                      <div className="text-xs text-slate-500">{item.desc}</div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings[item.key as keyof typeof settings] as boolean}
                      onChange={() => toggleSetting(item.key as keyof typeof settings)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-[#1e2738] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Language & Region */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
              <Globe className="w-4 h-4 text-indigo-400" />
              <span>Language & Region</span>
            </h3>
            <div className="bg-[#0b0e14] border border-[#1e2738] rounded-xl p-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Language</label>
                  <select className="w-full bg-[#141a24] border border-[#1e2738] rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 focus:outline-none">
                    <option>English</option>
                    <option>اردو (Urdu)</option>
                    <option>हिन्दी (Hindi)</option>
                    <option>العربية</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">Currency Display</label>
                  <select className="w-full bg-[#141a24] border border-[#1e2738] rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 focus:outline-none">
                    <option>USD ($)</option>
                    <option>PKR (₨)</option>
                    <option>EUR (€)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
              <Keyboard className="w-4 h-4 text-purple-400" />
              <span>Keyboard Shortcuts</span>
            </h3>
            <div className="bg-[#0b0e14] border border-[#1e2738] rounded-xl p-4">
              <div className="space-y-2.5 text-xs">
                {[
                  { keys: ['H'], action: 'Buy HIGHER' },
                  { keys: ['L'], action: 'Buy LOWER' },
                  { keys: ['↑'], action: 'Increase amount' },
                  { keys: ['↓'], action: 'Decrease amount' },
                  { keys: ['1-5'], action: 'Quick amount select' },
                ].map((shortcut, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-slate-400">{shortcut.action}</span>
                    <div className="flex items-center space-x-1">
                      {shortcut.keys.map((k, idx) => (
                        <kbd key={idx} className="px-2 py-1 bg-[#1e2738] border border-[#2a3548] rounded text-[10px] font-mono text-white">
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#1e2738] p-4 flex items-center justify-between bg-[#0b0e14]">
          <div className="text-[11px] text-slate-500">
            Pocket Broker v3.5 • Settings auto-save
          </div>
          <button
            onClick={onClose}
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2 rounded-lg text-sm font-bold transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};