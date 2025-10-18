import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-food-image-with-gemini.ts';
import '@/ai/flows/suggest-food-alternatives.ts';
import '@/ai/flows/get-food-info.ts';
