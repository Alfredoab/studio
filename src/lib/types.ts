export interface Food {
  name: string;
  name_es?: string;
  protein: number; // protein per 100g
}

export interface LogEntry {
  id: string;
  food: Food;
  quantity: number; // in grams
  totalProtein: number;
  timestamp: Date;
}

export interface AnalyzedFoodItem {
  name: string;
  weightEstimate: number;
  proteinContent: number;
}
