import React from 'react';
import { BarChart2, Users, Radio, GraduationCap, Trophy, Award, Gift, Sliders } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSettings: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onOpenSettings }) => {
  const menuItems = [
    { id: 'trade', label: 'Trade', icon: BarChart2 },
    { id: 'social', label: 'Social Trade', icon: Users },
    { id: 'signals', label: 'Signals', icon: Radio },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'tournaments', label: 'Contests', icon: Trophy },
    { id: 'achievements', label: 'Badges', icon: Award },
    { id: 'promo', label: 'Promo', icon: Gift },
  ];

  return (
    <div className="w-20 bg-[#111622] border-r border-[#1b2333] flex flex-col items-center py-4 select-none z-40">
      <div className="flex-1 w-full space-y-2 px-2">
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex flex-col items-center justify-center py-3 rounded-xl transition-all relative group ${isActive ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:text-white hover:bg-[#171f2e]'}`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'scale-110' : 'group-hover:scale-110'} transition-transform duration-200`} />
              <span className="text-[10px] font-semibold mt-1.5 tracking-wide text-center">
                {item.label}
              </span>

              {isActive && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-cyan-400 rounded-r" />
              )}
            </button>
          );
        })}
      </div>

      <div className="w-full px-2">
        <button onClick={onOpenSettings} className="w-full flex flex-col items-center justify-center py-3 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-[#171f2e] transition">
          <Sliders className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-1 tracking-wide">Settings</span>
        </button>
      </div>
    </div>
  );
};