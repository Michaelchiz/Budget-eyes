'use client';

import { useState } from 'react';
import { Plus, Archive, Clock, MoreVertical, Trash2 } from 'lucide-react';
import { useAppContext, InventoryItem } from '@/lib/context';
import { cn } from '@/lib/utils';
import * as motion from 'motion/react-client';

export function Inventory() {
  const { state, addInventoryItem, removeInventoryItem } = useAppContext();
  const { inventory } = state;
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', quantity: '', unit: 'pcs', rate: '' });

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name.trim() || !newItem.quantity || !newItem.rate) return;
    
    addInventoryItem({
      name: newItem.name.trim(),
      quantity: parseFloat(newItem.quantity),
      unit: newItem.unit,
      dailyConsumptionRate: parseFloat(newItem.rate)
    });
    
    setNewItem({ name: '', quantity: '', unit: 'pcs', rate: '' });
    setIsAdding(false);
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="pt-6 px-6">
        <h1 className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-1">Survival Forecast</h1>
        <p className="text-2xl font-medium text-white mb-4">Food Pantry</p>
      </header>

      <section className="px-6">
        {isAdding ? (
          <form onSubmit={handleAddItem} className="bg-[#15171C] p-4 rounded-lg border border-white/5 mb-6 space-y-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Item Name</label>
              <input
                type="text"
                placeholder="e.g. Rice"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                className="w-full mt-1.5 px-4 py-2 bg-black/50 border border-white/5 rounded text-white outline-none focus:border-[#CBFF00]/50 transition-all font-medium text-sm"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Total Qty</label>
                <div className="flex mt-1.5">
                  <input
                    type="number"
                    placeholder="5"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                    className="w-full px-4 py-2 bg-black/50 border border-white/5 rounded-l text-white outline-none focus:border-[#CBFF00]/50 transition-all font-medium border-r-0 text-sm"
                  />
                  <select 
                    value={newItem.unit}
                    onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                    className="bg-white/5 border border-white/5 rounded-r px-2 font-medium text-sm text-white/70 outline-none"
                  >
                    <option value="pcs">pcs</option>
                    <option value="kg">kg</option>
                    <option value="g">g</option>
                    <option value="L">L</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Daily Usage</label>
                <div className="relative mt-1.5">
                  <input
                    type="number"
                    placeholder="0.2"
                    value={newItem.rate}
                    onChange={(e) => setNewItem({ ...newItem, rate: e.target.value })}
                    className="w-full px-4 py-2 bg-black/50 border border-white/5 rounded text-white outline-none focus:border-[#CBFF00]/50 transition-all font-medium pr-12 text-sm"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] uppercase font-bold text-white/20">/{newItem.unit}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button 
                type="button" 
                onClick={() => setIsAdding(false)}
                className="flex-1 py-3 text-[10px] uppercase tracking-widest font-bold bg-transparent text-white/40 border border-white/5 rounded hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="flex-1 py-3 text-[10px] uppercase tracking-widest font-bold bg-[#CBFF00] text-[#0F1115] rounded hover:bg-[#b8e600] transition-colors"
              >
                Save Item
              </button>
            </div>
          </form>
        ) : (
          <button 
            onClick={() => setIsAdding(true)}
            className="w-full mb-6 py-4 border border-dashed border-white/10 rounded text-white/40 text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-white/5 hover:border-white/20 transition-all"
          >
            <Plus size={16} />
            Track New Food
          </button>
        )}

        <div className="space-y-4">
          {inventory.map((item) => {
            const daysLeft = item.quantity / item.dailyConsumptionRate;
            const isWarning = daysLeft <= 3;
            const isDanger = daysLeft <= 1;

            return (
              <motion.div 
                key={item.id}
                layoutId={`inv-${item.id}`}
                className={cn(
                  "bg-[#15171C] rounded border p-4 relative overflow-hidden transition-colors",
                  isDanger ? "border-orange-500" : isWarning ? "border-[#CBFF00]/50" : "border-white/5"
                )}
              >
                <div className="absolute top-0 right-0 p-3">
                  <button 
                    onClick={() => removeInventoryItem(item.id)}
                    className="text-white/20 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="mb-4">
                  <h3 className="font-medium text-base text-white pr-8">{item.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white/40 text-[10px] font-mono">{item.quantity}{item.unit} left</span>
                    <span className="text-white/20 text-xs">•</span>
                    <span className="text-white/40 text-[10px] font-mono">Uses {item.dailyConsumptionRate}{item.unit}/day</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-[9px] uppercase tracking-widest text-white/40 mb-1">
                      Lifespan
                    </p>
                    <p className={cn(
                      "text-xl font-mono",
                      isDanger ? "text-orange-500 animate-pulse" : isWarning ? "text-[#CBFF00]" : "text-white"
                    )}>
                      {daysLeft.toFixed(1)} <span className="text-[10px] font-sans uppercase tracking-widest text-white/20">Days</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {inventory.length === 0 && !isAdding && (
             <div className="text-center py-12 text-white/40">
               <Archive size={48} className="mx-auto mb-4 opacity-20" />
               <p className="font-medium text-white/60">Pantry is empty</p>
               <p className="text-sm mt-1">Track your staple foods here</p>
             </div>
          )}
        </div>
      </section>
    </div>
  );
}
