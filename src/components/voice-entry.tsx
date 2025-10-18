"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface VoiceEntryProps {
  onVoiceEntry: () => void;
}

export function VoiceEntry({ onVoiceEntry }: VoiceEntryProps) {
  const { toast } = useToast();

  const handleVoiceClick = () => {
    onVoiceEntry();
    toast({
      title: "Meal Added",
      description: "150g of Salmon has been added via voice simulation.",
    });
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col items-center text-center gap-4">
          <h3 className="font-semibold font-headline">Record by Voice</h3>
          <p className="text-sm text-muted-foreground">
            Click the button to simulate adding a meal with your voice. For this demo, it will automatically add "150g of salmon".
          </p>
          <Button size="lg" onClick={handleVoiceClick}>
            <Mic className="mr-2 h-5 w-5" />
            Add "150g of salmon"
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
