'use server';
/**
 * @fileOverview This file defines a Genkit flow that retrieves nutritional information for a given food item.
 *
 * - getFoodInfo - A function that takes a food name and returns its protein content per 100g and its Spanish name.
 * - GetFoodInfoInput - The input type for the getFoodInfo function.
 * - GetFoodInfoOutput - The return type for the getFoodInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetFoodInfoInputSchema = z.object({
  foodName: z.string().describe('The name of the food item to look up.'),
});
export type GetFoodInfoInput = z.infer<typeof GetFoodInfoInputSchema>;

const GetFoodInfoOutputSchema = z.object({
  name: z.string().describe('The standardized name of the food item.'),
  name_es: z.string().describe('The Spanish name for the food item.'),
  protein: z.number().describe('The protein content in grams per 100g of the food item.'),
});
export type GetFoodInfoOutput = z.infer<typeof GetFoodInfoOutputSchema>;

export async function getFoodInfo(input: GetFoodInfoInput): Promise<GetFoodInfoOutput> {
  return getFoodInfoFlow(input);
}

const getFoodInfoPrompt = ai.definePrompt({
  name: 'getFoodInfoPrompt',
  input: {schema: GetFoodInfoInputSchema},
  output: {schema: GetFoodInfoOutputSchema},
  prompt: `You are a nutritional information AI. For the given food item, provide the estimated protein content in grams per 100g, and its name in Spanish.
  
  The name should be the most common, title-cased English name for the food.
  The name_es should be the most common, title-cased Spanish name for the food.
  If you cannot determine the food item, or it has no protein, return a protein value of 0.
  Use the most common form of the food unless specified otherwise. For example, for "chicken", assume "cooked chicken breast".

  Food Item: {{{foodName}}}
  `,
});

const getFoodInfoFlow = ai.defineFlow(
  {
    name: 'getFoodInfoFlow',
    inputSchema: GetFoodInfoInputSchema,
    outputSchema: GetFoodInfoOutputSchema,
  },
  async input => {
    const {output} = await getFoodInfoPrompt(input);
    return output!;
  }
);
