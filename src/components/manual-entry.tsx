"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Plus } from 'lucide-react';
import type { Food } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

interface ManualEntryProps {
  onAddEntry: (food: Food, quantity: number) => void;
  foodDatabase: Food[];
}

export function ManualEntry({ onAddEntry, foodDatabase }: ManualEntryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState('');
  const { toast } = useToast();

  const filteredFoods = useMemo(() => {
    if (!searchTerm) return [];
    return foodDatabase.filter(food =>
      food.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 5);
  }, [searchTerm, foodDatabase]);

  const handleSelectFood = (food: Food) => {
    setSelectedFood(food);
    setSearchTerm(food.name);
  };

  const handleAdd = () => {
    if (selectedFood && quantity) {
      const numQuantity = parseInt(quantity, 10);
      if (numQuantity > 0) {
        onAddEntry(selectedFood, numQuantity);
        toast({
          title: "Meal Added",
          description: `${selectedFood.name} has been added to your log.`,
        });
        // Reset form
        setSearchTerm('');
        setSelectedFood(null);
        setQuantity('');
      }
    }
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for a food..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (selectedFood) setSelectedFood(null);
              }}
            />
            {filteredFoods.length > 0 && !selectedFood && (
              <div className="absolute z-10 w-full mt-1 bg-card border rounded-md shadow-lg">
                <ul className="py-1">
                  {filteredFoods.map(food => (
                    <li
                      key={food.name}
                      className="px-3 py-2 text-sm hover:bg-accent cursor-pointer"
                      onClick={() => handleSelectFood(food)}
                    >
                      {food.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {selectedFood && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                    <Input
                        type="number"
                        placeholder="Quantity (in grams)"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        min="1"
                    />
                </div>
                <Button onClick={handleAdd} disabled={!quantity}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Meal
                </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
