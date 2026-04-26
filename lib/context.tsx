'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type GroceryItem = {
  id: string;
  name: string;
  estimatedPrice: number;
  actualPrice: number;
  isChecked: boolean;
};

export type InventoryItem = {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  dailyConsumptionRate: number;
};

export type BudgetState = {
  totalMonthly: number;
  spent: number;
};

type AppState = {
  budget: BudgetState;
  groceryList: GroceryItem[];
  inventory: InventoryItem[];
  isPremium: boolean;
};

type AppContextType = {
  state: AppState;
  updateBudget: (budget: BudgetState) => void;
  addGroceryItem: (item: Omit<GroceryItem, 'id'>) => void;
  updateGroceryItem: (id: string, updates: Partial<GroceryItem>) => void;
  removeGroceryItem: (id: string) => void;
  addInventoryItem: (item: Omit<InventoryItem, 'id'>) => void;
  updateInventoryItem: (id: string, updates: Partial<InventoryItem>) => void;
  removeInventoryItem: (id: string) => void;
  togglePremium: () => void;
};

const defaultState: AppState = {
  budget: { totalMonthly: 500, spent: 0 },
  groceryList: [
    { id: '1', name: 'Rice (5kg)', estimatedPrice: 15, actualPrice: 0, isChecked: false },
    { id: '2', name: 'Chicken (2kg)', estimatedPrice: 20, actualPrice: 0, isChecked: false },
  ],
  inventory: [
    { id: '1', name: 'Rice', quantity: 5000, unit: 'g', dailyConsumptionRate: 200 }, // 25 days
    { id: '2', name: 'Eggs', quantity: 12, unit: 'pcs', dailyConsumptionRate: 2 }, // 6 days
  ],
  isPremium: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('budgetEyesState');
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse state', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('budgetEyesState', JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const updateBudget = (budget: BudgetState) => setState((s) => ({ ...s, budget }));
  
  const addGroceryItem = (item: Omit<GroceryItem, 'id'>) => {
    const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) };
    setState((s) => ({ ...s, groceryList: [...s.groceryList, newItem] }));
  };

  const updateGroceryItem = (id: string, updates: Partial<GroceryItem>) => {
    setState((s) => ({
      ...s,
      groceryList: s.groceryList.map((i) => (i.id === id ? { ...i, ...updates } : i)),
    }));
  };

  const removeGroceryItem = (id: string) => {
    setState((s) => ({
      ...s,
      groceryList: s.groceryList.filter((i) => i.id !== id),
    }));
  };

  const addInventoryItem = (item: Omit<InventoryItem, 'id'>) => {
    const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) };
    setState((s) => ({ ...s, inventory: [...s.inventory, newItem] }));
  };

  const updateInventoryItem = (id: string, updates: Partial<InventoryItem>) => {
    setState((s) => ({
      ...s,
      inventory: s.inventory.map((i) => (i.id === id ? { ...i, ...updates } : i)),
    }));
  };

  const removeInventoryItem = (id: string) => {
    setState((s) => ({
      ...s,
      inventory: s.inventory.filter((i) => i.id !== id),
    }));
  };

  const togglePremium = () => setState((s) => ({ ...s, isPremium: !s.isPremium }));

  if (!isLoaded) return null; // Or a loading spinner

  return (
    <AppContext.Provider
      value={{
        state,
        updateBudget,
        addGroceryItem,
        updateGroceryItem,
        removeGroceryItem,
        addInventoryItem,
        updateInventoryItem,
        removeInventoryItem,
        togglePremium,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
