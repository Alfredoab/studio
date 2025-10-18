"use client";

import { useState, useMemo } from 'react';
import type { LogEntry, Food, AnalyzedFoodItem } from '@/lib/types';
import { Header } from '@/components/header';
import { DailySummary } from '@/components/daily-summary';
import { FoodLog } from '@/components/food-log';
import { AddEntry } from '@/components/add-entry';
import { foods as foodDatabase } from '@/lib/db';

const DAILY_PROTEIN_GOAL = 150; // in grams

export default function Home() {
  const [logEntries, setLogEntries] = useState<LogEntry[]>([]);

  const totalProtein = useMemo(() => {
    return logEntries.reduce((sum, entry) => sum + entry.totalProtein, 0);
  }, [logEntries]);

  const addLogEntry = (
    item: Food | AnalyzedFoodItem,
    quantity: number,
  ) => {
    const isAnalyzed = 'weightEstimate' in item;
    const food: Food = isAnalyzed
      ? { name: item.name, protein: (item.proteinContent / item.weightEstimate) * 100 }
      : item;

    const newEntry: LogEntry = {
      id: crypto.randomUUID(),
      food,
      quantity,
      totalProtein: isAnalyzed ? item.proteinContent : (food.protein / 100) * quantity,
      timestamp: new Date(),
    };
    setLogEntries(prevEntries => [newEntry, ...prevEntries]);
  };

  const addAnalyzedItemAsLogEntry = (item: AnalyzedFoodItem) => {
     addLogEntry(item, item.weightEstimate);
  };
  
  const addManualFoodAsLogEntry = (food: Food, quantity: number) => {
    addLogEntry(food, quantity);
  };

  const deleteLogEntry = (id: string) => {
    setLogEntries(prevEntries => prevEntries.filter(entry => entry.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-1 flex flex-col gap-8">
            <DailySummary
              totalProtein={totalProtein}
              dailyGoal={DAILY_PROTEIN_GOAL}
            />
          </div>
          <div className="md:col-span-2">
            <AddEntry 
              addManualEntry={addManualFoodAsLogEntry}
              addAnalyzedEntry={addAnalyzedItemAsLogEntry} 
              foodDatabase={foodDatabase} 
            />
          </div>
        </div>
        <div className="mt-8">
          <FoodLog logEntries={logEntries} deleteLogEntry={deleteLogEntry} />
        </div>
      </main>
    </div>
  );
}
