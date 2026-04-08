import React, { useState } from 'react';
import { GraduationCap, BookOpen, Video, FileText, CheckCircle, HelpCircle } from 'lucide-react';

export const Education: React.FC = () => {
  const [activeLesson] = useState<number | null>(0);

  const LESSONS = [
    {
      title: 'Introduction to Quick Trading',
      category: 'Basics',
      duration: '5 mins',
      desc: 'Learn the core mechanics of binary options trading: strike prices, payout yields, and expiration countdowns.',
      icon: BookOpen
    },
    {
      title: 'The "MACD + RSI" Momentum Strategy',
      category: 'Technical Analysis',
      duration: '12 mins',
      desc: 'Combine the Moving Average Convergence Divergence with the Relative Strength Index to identify trend reversals.',
      icon: Video
    },
    {
      title: 'Mastering Support and Resistance',
      category: 'Chart Patterns',
      duration: '8 mins',
      desc: 'Understand how historical price floor and ceiling zones can predict future short-term asset movements.',
      icon: FileText
    }
  ];

  return (
    <div className="flex-1 bg-[#0b0e14] overflow-y-auto p-6 text-slate-300">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center space-x-2">
            <GraduationCap className="text-cyan-400 w-7 h-7" />
            <span>Educational Academy</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Free high-fidelity courses and strategies provided by institutional analysts to help you trade profitably.
          </p>
        </div>

        {/* Video Banner */}
        <div className="bg-gradient-to-r from-indigo-950 to-[#111622] border border-[#232f45] rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-lg">
            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-1 rounded font-bold uppercase tracking-wider">
              Featured Lesson
            </span>
            <h2 className="text-xl font-extrabold text-white">How to Trade Using Candlestick Formations</h2>
            <p className="text-xs text-slate-400">
              In this video crash course, you'll learn how to read Doji, Hammer, and Engulfing candlestick patterns to predict asset direction with over 84% simulated accuracy.
            </p>
            <button className="bg-cyan-400 text-black px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-cyan-300 transition shadow-lg shadow-cyan-400/10 active:scale-95">
              Watch Masterclass
            </button>
          </div>
          <div className="w-full md:w-60 h-36 bg-slate-800 rounded-2xl flex items-center justify-center border border-[#1b2333] relative overflow-hidden group cursor-pointer shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 to-cyan-500 opacity-20 group-hover:opacity-30 transition" />
            <Video className="w-12 h-12 text-cyan-400 z-10 animate-pulse" />
          </div>
        </div>

        {/* Course List */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-2">
            <BookOpen className="text-cyan-400 w-5 h-5" />
            <span>Interactive Strategy Guides</span>
          </h2>

          <div className="space-y-2">
            {LESSONS.map((lesson, idx) => {
              const Icon = lesson.icon;
              const isActive = activeLesson === idx;

              return (
                <div key={idx} className={`bg-[#111622] border border-[#1b2333] rounded-2xl p-4 transition ${isActive ? 'border-cyan-400/30 ring-1 ring-cyan-400/10' : ''}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex space-x-3">
                      <div className="p-3 bg-[#171f2e] rounded-xl text-cyan-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-indigo-400">{lesson.category}</div>
                        <h3 className="text-base font-bold text-white mt-0.5">{lesson.title}</h3>
                        <p className="text-xs text-slate-400 mt-1 max-w-xl">{lesson.desc}</p>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-slate-500">{lesson.duration}</span>
                  </div>

                  {isActive && (
                    <div className="mt-4 pt-4 border-t border-[#1b2333] flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2 text-green-400 font-bold">
                        <CheckCircle className="w-4 h-4" />
                        <span>Interactive simulator ready</span>
                      </div>
                      <button className="bg-[#171f2e] hover:bg-[#1f2d45] border border-[#232f45] px-4 py-1.5 rounded-lg text-slate-300 font-bold transition">
                        Start Lesson
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="p-4 bg-[#111622] border border-[#1b2333] rounded-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <HelpCircle className="text-purple-400 w-6 h-6" />
            <div className="text-xs">
              <div className="font-bold text-white">Got questions about deposits or payouts?</div>
              <p className="text-slate-400 mt-0.5">Read our full FAQ database to understand our legal rules.</p>
            </div>
          </div>
          <button className="text-xs font-bold text-cyan-400 hover:underline">Open Helpdesk</button>
        </div>
      </div>
    </div>
  );
};