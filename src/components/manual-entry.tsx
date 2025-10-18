"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Plus, Sparkles, Loader2 } from 'lucide-react';
import type { Food } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";
import { getFoodInfo } from '@/ai/flows/get-food-info';

interface ManualEntryProps {
  onAddEntry: (food: Food, quantity: number) => void;
  foodDatabase: Food[];
  onAiFoodAdd: (food: Food) => void;
}

export function ManualEntry({ onAddEntry, foodDatabase, onAiFoodAdd }: ManualEntryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const filteredFoods = useMemo(() => {
    if (!searchTerm) return [];
    return foodDatabase.filter(food =>
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.name_es?.toLowerCase().includes(searchTerm.toLowerCase())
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
        resetForm();
      }
    }
  };
  
  const resetForm = () => {
    setSearchTerm('');
    setSelectedFood(null);
    setQuantity('');
    setIsSearching(false);
  }

  const handleAiSearch = async () => {
    if (!searchTerm || isSearching) return;

    setIsSearching(true);
    try {
      const result = await getFoodInfo({ foodName: searchTerm });
      if (result && result.protein > 0) {
        const newFood: Food = {
          name: result.name,
          name_es: result.name_es,
          protein: result.protein,
        };
        onAiFoodAdd(newFood);
        setSelectedFood(newFood);
        setSearchTerm(newFood.name);
      } else {
         toast({
          variant: "destructive",
          title: "Food not found",
          description: `Could not find nutritional information for "${searchTerm}".`,
        });
      }
    } catch (error) {
      console.error("AI search failed", error);
      toast({
        variant: "destructive",
        title: "AI Search Failed",
        description: "An error occurred while searching with AI.",
      });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for a food in English or Spanish..."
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
                      {food.name} {food.name_es ? <span className="text-muted-foreground">({food.name_es})</span> : null}
                    </li>
                  ))}
                </ul>
              </div>
            )}
             {filteredFoods.length === 0 && searchTerm && !selectedFood && !isSearching && (
              <div className="absolute z-10 w-full mt-1 bg-card border rounded-md shadow-lg p-2 text-center">
                 <p className="text-sm text-muted-foreground mb-2">Not in our database? Let AI find it.</p>
                 <Button onClick={handleAiSearch} size="sm">
                   <Sparkles className="mr-2 h-4 w-4" />
                   Search with AI for &quot;{searchTerm}&quot;
                 </Button>
               </div>
            )}
            {isSearching && (
               <div className="absolute z-10 w-full mt-1 bg-card border rounded-md shadow-lg p-4 text-center">
                <div className="flex items-center justify-center">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  <span className="text-sm text-muted-foreground">AI is searching for &quot;{searchTerm}&quot;...</span>
                </div>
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
                <Button onClick={handleAdd} disabled={!quantity || isSearching}>
                    {isSearching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                    Add Meal
                </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
