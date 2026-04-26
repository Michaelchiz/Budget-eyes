'use client';

import { DollarSign, Wallet, AlertCircle, ShoppingCart } from 'lucide-react';
import { useAppContext } from '@/lib/context';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Dashboard() {
  const { state, updateBudget } = useAppContext();
  const { budget, groceryList, inventory } = state;
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [editAmount, setEditAmount] = useState(budget.totalMonthly.toString());

  // Calculate actual spending from shopping list + already logged spending
  // For the sake of this app's simplicity, groceries checked off are considered "spent"
  const shoppingSpent = groceryList
    .filter(item => item.isChecked)
    .reduce((sum, item) => sum + (item.actualPrice || item.estimatedPrice), 0);
  
  const totalSpent = budget.spent + shoppingSpent;
  const remaining = budget.totalMonthly - totalSpent;
  const spentPercent = Math.min((totalSpent / budget.totalMonthly) * 100, 100);

  // Quick stats for inventory
  const lowStockItems = inventory.filter(item => {
    const daysLeft = item.quantity / item.dailyConsumptionRate;
    return daysLeft <= 3;
  });

  const handleSaveBudget = () => {
    const val = parseFloat(editAmount);
    if (!isNaN(val) && val > 0) {
      updateBudget({ ...budget, totalMonthly: val });
    }
    setIsEditingBudget(false);
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="pt-6 px-6 flex flex-col justify-between items-start mb-6">
        <h1 className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-1">Budget Overview</h1>
        <p className="text-2xl font-medium text-white">Track your monthly survival</p>
      </header>

      <section className="px-6 mb-8">
        <div className="bg-[#15171C] text-white rounded-lg p-6 border border-white/5">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-1">Remaining Monthly</p>
              <div className="text-5xl font-light tracking-tighter">
                ${remaining.toFixed(2)}
              </div>
            </div>
            <div className="bg-white/5 p-2.5 rounded border border-white/10">
              <Wallet size={20} className="text-[#CBFF00]" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest">
              <span className="text-white/40">Total Budget</span>
              {isEditingBudget ? (
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={editAmount}
                    onChange={(e) => setEditAmount(e.target.value)}
                    className="w-20 bg-black/50 text-[#CBFF00] font-mono text-xs rounded px-2 py-1 text-right outline-none border border-white/10"
                    autoFocus
                  />
                  <button onClick={handleSaveBudget} className="text-[#0F1115] px-2 py-1 bg-[#CBFF00] rounded">Save</button>
                </div>
              ) : (
                <button 
                  onClick={() => setIsEditingBudget(true)}
                  className="font-mono text-[#CBFF00] flex items-center space-x-1 hover:text-[#b8e600] transition-colors text-xs"
                >
                  <span>${budget.totalMonthly.toFixed(2)}</span>
                </button>
              )}
            </div>
            
            {/* Progress Bar */}
            <div>
              <div className="h-1 mt-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all duration-1000 ease-out",
                    spentPercent > 90 ? "bg-red-500" : spentPercent > 70 ? "bg-orange-500" : "bg-[#CBFF00]"
                  )}
                  style={{ width: `${spentPercent}%` }}
                />
              </div>
              
              <div className="flex justify-between text-[10px] font-mono mt-2 text-white/40">
                <span>${totalSpent.toFixed(2)} spent</span>
                <span>{spentPercent.toFixed(0)}% used</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 space-y-4">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 mb-4">System Insights</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#15171C] rounded-lg p-4 border border-white/5 flex flex-col justify-between">
            <div className="text-white/40 mb-2">
              <ShoppingCart size={18} />
            </div>
            <div>
              <p className="text-2xl font-medium text-white">{groceryList.filter(i => !i.isChecked).length}</p>
              <p className="text-[10px] uppercase tracking-wider text-[#CBFF00] font-bold mt-1">Items to buy</p>
            </div>
          </div>

          <div className={cn(
            "rounded-lg p-4 border flex flex-col justify-between transition-colors",
            lowStockItems.length > 0 ? "bg-[#15171C] border-orange-500/30" : "bg-[#15171C] border-white/5"
          )}>
            <div className={cn(
              "mb-2",
              lowStockItems.length > 0 ? "text-orange-500" : "text-white/40"
            )}>
              <AlertCircle size={18} />
            </div>
            <div>
              <p className="text-2xl font-medium text-white">
                {lowStockItems.length > 0 ? lowStockItems.length : 'All good'}
              </p>
              <p className={cn(
                "text-[10px] uppercase tracking-wider mt-1 font-bold",
                lowStockItems.length > 0 ? "text-orange-400" : "text-[#CBFF00]"
              )}>
                {lowStockItems.length > 0 ? 'Items running low' : 'Healthy stock'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
