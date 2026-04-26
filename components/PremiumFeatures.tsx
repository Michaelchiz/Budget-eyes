'use client';

import { Sparkles, CalendarDays, TrendingUp, BellRing, Lock, Check } from 'lucide-react';
import { useAppContext } from '@/lib/context';
import { cn } from '@/lib/utils';
import * as motion from 'motion/react-client';

export function PremiumFeatures() {
  const { state, togglePremium } = useAppContext();
  const { isPremium } = state;

  const proFeatures = [
    { icon: CalendarDays, title: "Survival Calendar", desc: "Plan exactly when you will run out of basics" },
    { icon: TrendingUp, title: "Advanced Insights", desc: "Deep analytics on spending vs eating habits" },
    { icon: BellRing, title: "Smart Alerts", desc: "Get notified before you run out of essential food" },
  ];

  if (isPremium) {
    return (
      <div className="space-y-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500 px-6 pt-6">
        <header className="text-center py-8">
          <div className="w-20 h-20 bg-[#CBFF00] rounded-lg flex items-center justify-center mx-auto mb-6">
            <Sparkles size={32} className="text-[#0F1115] fill-[#0F1115]" />
          </div>
          <h1 className="text-[11px] uppercase tracking-[0.2em] text-[#CBFF00] mb-2 font-bold">You are Pro</h1>
          <p className="text-white/40">All advanced features are unlocked.</p>
        </header>

        <div className="space-y-4">
          <button 
            className="w-full bg-[#15171C] text-white p-4 rounded-lg border border-white/5 font-medium hover:border-[#CBFF00]/50 transition-colors flex items-center justify-between"
            onClick={() => alert('Opening Survival Calendar...')}
          >
            <div className="flex items-center gap-3">
              <CalendarDays className="text-[#CBFF00]" />
              <span>Survival Calendar</span>
            </div>
            <span className="text-[9px] uppercase tracking-widest bg-white/5 border border-white/10 px-2 py-1 rounded text-white/40">Beta</span>
          </button>
          
          <button 
            className="w-full bg-[#15171C] text-white p-4 rounded-lg border border-white/5 font-medium hover:border-[#CBFF00]/50 transition-colors flex items-center gap-3"
            onClick={() => alert('Opening Insights...')}
          >
            <TrendingUp className="text-[#CBFF00]" />
            <span>Advanced Insights</span>
          </button>

          <button 
            onClick={togglePremium}
            className="w-full mt-8 text-[10px] uppercase tracking-widest font-bold text-white/20 hover:text-white/40 py-4"
          >
            Disable Pro (Debug)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[#15171C] border-b border-white/5 pt-12 pb-12 px-6 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-[#CBFF00]/5 rounded-full blur-3xl mix-blend-screen pointer-events-none" />
        
        <div className="relative z-10 text-center">
          <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center mx-auto mb-6 transform rotate-3">
            <Sparkles size={28} className="text-[#CBFF00]" />
          </div>
          <h1 className="text-2xl font-medium tracking-tight mb-3">Upgrade to Pro</h1>
          <p className="text-white/40 text-sm px-4">Stop guessing. Know exactly how to survive the month with advanced planning.</p>
        </div>
      </div>

      <div className="px-6 mt-6 z-20">
        <div>
          <ul className="space-y-6">
            {proFeatures.map((feature, i) => (
              <li key={i} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded bg-[#CBFF00]/10 border border-[#CBFF00]/20 flex items-center justify-center shrink-0 text-[#CBFF00]">
                  <feature.icon size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-white mb-1">{feature.title}</h3>
                  <p className="text-sm text-white/40 leading-snug">{feature.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 pt-6 border-t border-white/5">
            <button 
              onClick={togglePremium}
              className="w-full bg-[#CBFF00] text-[#0F1115] rounded py-4 text-[11px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#b8e600] active:scale-95 transition-all"
            >
              Get Pro for $2.99/mo
            </button>
            <p className="text-center text-[9px] text-white/20 mt-4 uppercase tracking-widest font-bold">Cancel anytime</p>
          </div>
        </div>
      </div>
    </div>
  );
}
