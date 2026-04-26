'use client';

import { useState } from 'react';
import { AppProvider } from '@/lib/context';
import { BottomNav } from '@/components/BottomNav';
import { Dashboard } from '@/components/Dashboard';
import { ShoppingList } from '@/components/ShoppingList';
import { Inventory } from '@/components/Inventory';
import { PremiumFeatures } from '@/components/PremiumFeatures';

function AppContent() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'shopping' | 'inventory' | 'premium'>('dashboard');

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F3F4F6] font-sans selection:bg-[#CBFF00]/20 selection:text-[#CBFF00] overflow-hidden relative">
      <div className="max-w-md mx-auto bg-[#0F1115] min-h-screen relative flex flex-col border-x border-white/5">
        <main className="flex-1 overflow-y-auto w-full">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'shopping' && <ShoppingList />}
          {activeTab === 'inventory' && <Inventory />}
          {activeTab === 'premium' && <PremiumFeatures />}
        </main>
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
