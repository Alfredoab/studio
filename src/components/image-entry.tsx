"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Camera, Image as ImageIcon, Loader2, Plus, AlertTriangle } from "lucide-react";
import { analyzeFoodImage, type AnalyzeFoodImageOutput } from "@/ai/flows/analyze-food-image-with-gemini";
import Image from "next/image";
import type { AnalyzedFoodItem } from "@/lib/types";

interface ImageEntryProps {
  onAddEntry: (item: AnalyzedFoodItem) => void;
}

const toDataURL = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
});

export function ImageEntry({ onAddEntry }: ImageEntryProps) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeFoodImageOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setAnalysisResult(null);
      setError(null);
      await handleImageAnalysis(file);
    }
  };

  const handleImageAnalysis = async (file: File) => {
    setIsLoading(true);
    try {
      const dataUri = await toDataURL(file);
      const result = await analyzeFoodImage({ photoDataUri: dataUri });
      if (result.foodItems && result.foodItems.length > 0) {
        setAnalysisResult(result);
      } else {
        setError("Could not identify any food items in the image. Please try another photo.");
      }
    } catch (e) {
      console.error(e);
      setError("An error occurred during image analysis. Please try again.");
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "The image analysis could not be completed.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleAddClick = (item: AnalyzedFoodItem) => {
    onAddEntry(item);
    toast({
      title: "Meal Added",
      description: `${item.name} has been added to your log.`,
    });
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col items-center gap-4">
          <Input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageChange}
          />
          <Button
            size="lg"
            className="w-full"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
          >
            <Camera className="mr-2 h-5 w-5" />
            {previewUrl ? "Choose Another Image" : "Analyze Meal from Image"}
          </Button>

          {isLoading && (
            <div className="flex flex-col items-center gap-2 text-muted-foreground p-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p>Analyzing your meal...</p>
              <p className="text-sm">This may take a few moments.</p>
            </div>
          )}

          {error && !isLoading && (
            <div className="flex flex-col items-center gap-2 text-destructive p-8 bg-destructive/10 rounded-lg w-full">
              <AlertTriangle className="h-8 w-8" />
              <p className="font-semibold text-center">{error}</p>
            </div>
          )}

          {previewUrl && !isLoading && !analysisResult && !error && (
             <div className="w-full aspect-video relative rounded-lg overflow-hidden border">
                <Image src={previewUrl} alt="Selected meal" layout="fill" objectFit="cover" />
             </div>
          )}

          {analysisResult && !isLoading && (
            <div className="w-full space-y-4">
              <h3 className="font-semibold font-headline text-lg">Identified Food:</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {analysisResult.foodItems.map((item, index) => (
                  <Card key={index} className="bg-background">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-bold capitalize">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.weightEstimate}g &bull; {item.proteinContent.toFixed(1)}g protein</p>
                      </div>
                      <Button size="icon" variant="ghost" onClick={() => handleAddClick(item)} aria-label={`Add ${item.name}`}>
                        <Plus className="h-5 w-5 text-primary" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
          
          {!previewUrl && !isLoading && (
            <div className="flex flex-col items-center gap-2 text-muted-foreground p-8 border-2 border-dashed rounded-lg w-full">
                <ImageIcon className="h-10 w-10" />
                <p>Upload a picture of your meal</p>
                <p className="text-sm">Our AI will identify the food for you!</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
