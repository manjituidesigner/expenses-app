import AsyncStorage from '@react-native-async-storage/async-storage';
import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'expense_dates_v1';

type ExpenseState = {
  dates: Set<string>;
  addDate: (date: string) => void;
};

const ExpenseContext = createContext<ExpenseState | null>(null);

export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [dates, setDates] = useState<Set<string>>(new Set());

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as string[];
        setDates(new Set(parsed));
      } catch {
        setDates(new Set());
      }
    };
    load();
  }, []);

  const addDate = (date: string) => {
    setDates((prev) => {
      const next = new Set(prev);
      next.add(date);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const value = useMemo(() => ({ dates, addDate }), [dates]);

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenseDates() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) {
    throw new Error('useExpenseDates must be used within ExpenseProvider');
  }
  return ctx;
}

export function formatDateKey(year: number, month: number, day: number) {
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

export function todayKey() {
  const now = new Date();
  return formatDateKey(now.getFullYear(), now.getMonth() + 1, now.getDate());
}
