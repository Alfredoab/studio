"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UtensilsCrossed, Salad, Beef, Fish, Trash2 } from 'lucide-react';
import type { LogEntry } from "@/lib/types";
import { formatDistanceToNow } from 'date-fns';
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";

interface FoodLogProps {
  logEntries: LogEntry[];
  deleteLogEntry: (id: string) => void;
}

const getFoodIcon = (foodName: string) => {
  const name = foodName.toLowerCase();
  if (name.includes('chicken') || name.includes('beef') || name.includes('pork')) {
    return <Beef className="h-6 w-6 text-primary" />;
  }
  if (name.includes('salad') || name.includes('tofu') || name.includes('lentils')) {
    return <Salad className="h-6 w-6 text-primary" />;
  }
  if (name.includes('salmon') || name.includes('fish') || name.includes('tuna')) {
    return <Fish className="h-6 w-6 text-primary" />;
  }
  return <UtensilsCrossed className="h-6 w-6 text-primary" />;
}

export function FoodLog({ logEntries, deleteLogEntry }: FoodLogProps) {
  const { toast } = useToast();
  
  const handleDelete = (entry: LogEntry) => {
    deleteLogEntry(entry.id);
    toast({
      title: "Entry Removed",
      description: `${entry.food.name} has been removed from your log.`,
    });
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Today's Log</CardTitle>
      </CardHeader>
      <CardContent>
        {logEntries.length === 0 ? (
          <div className="text-center text-muted-foreground py-10">
            <p>No meals logged yet.</p>
            <p className="text-sm">Use the options above to add your first meal.</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
            {logEntries.map((entry) => (
              <Card key={entry.id} className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        {getFoodIcon(entry.food.name)}
                      </div>
                      <div>
                        <p className="font-bold capitalize">{entry.food.name}</p>
                        <p className="text-sm text-muted-foreground">{entry.quantity}g</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-bold text-lg text-primary">{entry.totalProtein.toFixed(1)}g</p>
                       <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(entry.timestamp, { addSuffix: true })}
                      </p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(entry)} aria-label="Delete entry">
                        <Trash2 className="h-5 w-5 text-muted-foreground hover:text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
