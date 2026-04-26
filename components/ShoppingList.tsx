'use client';

import { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Circle, ShoppingCart } from 'lucide-react';
import { useAppContext, GroceryItem } from '@/lib/context';
import { cn } from '@/lib/utils';
import * as motion from 'motion/react-client';

export function ShoppingList() {
  const { state, addGroceryItem, updateGroceryItem, removeGroceryItem, updateBudget } = useAppContext();
  const { groceryList, budget } = state;
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState(budget.totalMonthly.toString());

  const handleSaveBudget = () => {
    const val = parseFloat(budgetInput);
    if (!isNaN(val) && val > 0) {
      updateBudget({ ...budget, totalMonthly: val });
    }
    setIsEditingBudget(false);
  };
  
  const shoppingSpent = groceryList
    .filter(item => item.isChecked)
    .reduce((sum, item) => sum + (item.actualPrice || item.estimatedPrice), 0);
    
  const projectedTotal = groceryList.reduce((sum, item) => sum + (item.isChecked ? (item.actualPrice || item.estimatedPrice) : item.estimatedPrice), 0);

  const totalSpent = budget.spent + shoppingSpent;
  const remainingRealTime = budget.totalMonthly - totalSpent;

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    
    addGroceryItem({
      name: newItemName.trim(),
      estimatedPrice: parseFloat(newItemPrice) || 0,
      actualPrice: 0,
      isChecked: false
    });
    setNewItemName('');
    setNewItemPrice('');
  };

  const sortedList = [...groceryList].sort((a, b) => {
    if (a.isChecked === b.isChecked) return 0;
    return a.isChecked ? 1 : -1;
  });

  return (
    <div className="space-y-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="pt-6 px-6 sticky top-0 bg-[#0F1115]/80 backdrop-blur-xl z-10 pb-4 border-b border-white/5">
        <h1 className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-1">Active Market Session</h1>
        <div className="flex flex-col mb-4">
          <div className="flex justify-between items-start">
            <p className="text-2xl font-medium text-white">Weekly Groceries</p>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Monthly Budget</span>
              {isEditingBudget ? (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={budgetInput}
                    onChange={(e) => setBudgetInput(e.target.value)}
                    className="w-16 bg-black/50 text-[#CBFF00] font-mono text-sm rounded px-1 py-0.5 text-right outline-none border border-white/10"
                    autoFocus
                  />
                  <button onClick={handleSaveBudget} className="text-[9px] text-[#0F1115] px-2 py-1 bg-[#CBFF00] rounded font-bold uppercase tracking-widest hover:bg-[#b8e600] transition-colors">Save</button>
                </div>
              ) : (
                <button 
                  onClick={() => setIsEditingBudget(true)}
                  className="font-mono text-white hover:text-[#CBFF00] transition-colors"
                >
                  ${budget.totalMonthly.toFixed(2)}
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 bg-[#15171C] p-3 rounded-lg border border-white/5">
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Live Remaining</p>
            <p className={cn(
              "text-xl font-mono",
              remainingRealTime < 0 ? "text-red-500" : "text-[#CBFF00]"
            )}>
              ${remainingRealTime.toFixed(2)}
            </p>
          </div>
          <div className="flex-1 bg-[#15171C] p-3 rounded-lg border border-white/5">
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Est. Total</p>
            <p className="text-xl font-mono text-white">${projectedTotal.toFixed(2)}</p>
          </div>
        </div>
      </header>

      <section className="px-6">
        <form onSubmit={handleAddItem} className="mb-6 flex gap-2">
          <div className="flex-1 bg-[#15171C] rounded text-white border border-white/5 overflow-hidden flex items-center px-4 focus-within:border-[#CBFF00]/50 transition-all">
            <input
              type="text"
              placeholder="Add item..."
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              className="w-full py-3 bg-transparent outline-none text-sm font-medium placeholder:text-white/20"
            />
          </div>
          <div className="w-24 bg-[#15171C] rounded text-white border border-white/5 overflow-hidden flex items-center px-3 focus-within:border-[#CBFF00]/50 transition-all">
            <span className="text-white/40 text-sm">$</span>
            <input
              type="number"
              placeholder="Est."
              value={newItemPrice}
              onChange={(e) => setNewItemPrice(e.target.value)}
              className="w-full py-3 bg-transparent outline-none text-sm font-medium placeholder:text-white/20 pl-1"
            />
          </div>
          <button 
            type="submit"
            className="w-12 h-12 bg-[#CBFF00] text-[#0F1115] rounded flex items-center justify-center shrink-0 active:scale-95 transition-transform"
          >
            <Plus size={20} />
          </button>
        </form>

        <div className="space-y-3">
          {groceryList.length === 0 ? (
            <div className="text-center py-12 text-white/40">
              <ShoppingCart size={48} className="mx-auto mb-4 opacity-20" />
              <p className="font-medium text-white/60">Your list is empty</p>
              <p className="text-sm mt-1">Add items to start shopping</p>
            </div>
          ) : (
            sortedList.map((item) => (
              <motion.div 
                key={item.id}
                layoutId={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={cn(
                  "p-4 border-b border-white/5 transition-colors flex items-center gap-4",
                  item.isChecked ? "bg-white/[0.02]" : "bg-transparent"
                )}
              >
                <button 
                  onClick={() => updateGroceryItem(item.id, { isChecked: !item.isChecked })}
                  className={cn(
                    "shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-colors",
                    item.isChecked ? "border-[#CBFF00] bg-[#CBFF00]/10" : "border-white/20 hover:border-white/40"
                  )}
                >
                  {item.isChecked && <div className="w-2 h-2 bg-[#CBFF00] rounded-sm" />}
                </button>
                
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "font-medium truncate transition-all text-sm",
                    item.isChecked ? "text-white/40 line-through" : "text-white"
                  )}>
                    {item.name}
                  </p>
                  
                  {item.isChecked ? (
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] uppercase tracking-wider text-white/40 border border-white/10 px-1 py-0.5 rounded">Actual</span>
                      <input
                        type="number"
                        value={item.actualPrice || item.estimatedPrice || ''}
                        onChange={(e) => updateGroceryItem(item.id, { actualPrice: parseFloat(e.target.value) || 0 })}
                        className="text-xs font-mono text-[#CBFF00] bg-transparent outline-none border-b border-white/10 w-16"
                        placeholder="0.00"
                      />
                    </div>
                  ) : (
                    <p className="text-[10px] font-mono text-white/40 mt-1">Est. ${item.estimatedPrice.toFixed(2)}</p>
                  )}
                </div>

                <button 
                  onClick={() => removeGroceryItem(item.id)}
                  className="w-8 h-8 flex items-center justify-center shrink-0 text-white/20 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
