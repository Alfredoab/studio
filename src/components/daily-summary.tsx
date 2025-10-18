"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface DailySummaryProps {
  totalProtein: number;
  dailyGoal: number;
}

export function DailySummary({ totalProtein, dailyGoal }: DailySummaryProps) {
  const progressPercentage = Math.min((totalProtein / dailyGoal) * 100, 100);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Daily Summary</CardTitle>
        <CardDescription>Your progress for today</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Total Protein</p>
            <p className="text-4xl font-bold font-headline text-primary">
              {totalProtein.toFixed(1)}
              <span className="text-lg font-body text-muted-foreground"> / {dailyGoal}g</span>
            </p>
          </div>
          <div className="w-full">
            <Progress value={progressPercentage} className="h-3" aria-label={`Protein intake progress: ${progressPercentage.toFixed(0)}%`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
