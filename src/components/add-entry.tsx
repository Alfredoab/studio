"use client";

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Utensils, Mic, Camera } from 'lucide-react';
import { ManualEntry } from './manual-entry';
import { VoiceEntry } from './voice-entry';
import { ImageEntry } from './image-entry';
import type { Food, AnalyzedFoodItem } from '@/lib/types';

interface AddEntryProps {
  addManualEntry: (food: Food, quantity: number) => void;
  addAnalyzedEntry: (item: AnalyzedFoodItem) => void;
  foodDatabase: Food[];
  addFoodToDatabase: (food: Food) => void;
}

export function AddEntry({ addManualEntry, addAnalyzedEntry, foodDatabase, addFoodToDatabase }: AddEntryProps) {
  const [activeTab, setActiveTab] = useState("manual");

  const handleVoiceEntry = () => {
    const salmon = foodDatabase.find(f => f.name.toLowerCase() === 'salmon');
    if (salmon) {
      addManualEntry(salmon, 150);
    }
  };

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="manual">
          <Utensils className="mr-2 h-4 w-4" />
          Manual
        </TabsTrigger>
        <TabsTrigger value="voice">
          <Mic className="mr-2 h-4 w-4" />
          Voice
        </TabsTrigger>
        <TabsTrigger value="image">
          <Camera className="mr-2 h-4 w-4" />
          Image
        </TabsTrigger>
      </TabsList>
      <TabsContent value="manual">
        <ManualEntry onAddEntry={addManualEntry} foodDatabase={foodDatabase} onAiFoodAdd={addFoodToDatabase} />
      </TabsContent>
      <TabsContent value="voice">
        <VoiceEntry onVoiceEntry={handleVoiceEntry} />
      </TabsContent>
      <TabsContent value="image">
        <ImageEntry onAddEntry={addAnalyzedEntry} />
      </TabsContent>
    </Tabs>
  );
}
