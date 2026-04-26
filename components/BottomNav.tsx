'use client';

import { DollarSign, ShoppingCart, Archive, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

type BottomNavProps = {
  activeTab: string;
  setActiveTab: (tab: 'dashboard' | 'shopping' | 'inventory' | 'premium') => void;
};

export function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const navItems = [
    { id: 'dashboard', label: 'Budget', icon: DollarSign },
    { id: 'shopping', label: 'Shop', icon: ShoppingCart },
    { id: 'inventory', label: 'Pantry', icon: Archive },
    { id: 'premium', label: 'Pro', icon: Sparkles },
  ] as const;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0a0c0f] border-t border-white/5 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-md mx-auto flex justify-between items-center px-6 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex flex-col items-center justify-center space-y-1 w-16 transition-colors",
                isActive ? "text-[#CBFF00]" : "text-white/40 hover:text-white/70"
              )}
            >
              <div className={cn(
                "p-1.5 rounded-full transition-all duration-200",
                isActive ? "bg-[#CBFF00]/10" : "bg-transparent"
              )}>
                <Icon size={22} className={isActive ? "stroke-2" : "stroke-[1.5]"} />
              </div>
              <span className={cn(
                "text-[10px] font-medium transition-all duration-200",
                isActive ? "font-bold" : ""
              )}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
