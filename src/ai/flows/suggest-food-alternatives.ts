'use server';

/**
 * @fileOverview Suggests alternative foods with higher protein content.
 *
 * - suggestFoodAlternatives - A function that suggests food alternatives.
 * - SuggestFoodAlternativesInput - The input type for the suggestFoodAlternatives function.
 * - SuggestFoodAlternativesOutput - The return type for the suggestFoodAlternatives function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFoodAlternativesInputSchema = z.object({
  foodItem: z.string().describe('The name of the food item.'),
  reason: z.string().optional().describe('The reason for seeking an alternative (e.g., low protein, not recognized).'),
});
export type SuggestFoodAlternativesInput = z.infer<typeof SuggestFoodAlternativesInputSchema>;

const SuggestFoodAlternativesOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      food: z.string().describe('The suggested food alternative.'),
      proteinPerServing: z.string().describe('Estimated protein content per serving (e.g., "25g").'),
      reason: z.string().describe('Reason why this food is a good alternative.'),
    })
  ).describe('A list of suggested food alternatives.'),
});
export type SuggestFoodAlternativesOutput = z.infer<typeof SuggestFoodAlternativesOutputSchema>;

export async function suggestFoodAlternatives(input: SuggestFoodAlternativesInput): Promise<SuggestFoodAlternativesOutput> {
  return suggestFoodAlternativesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFoodAlternativesPrompt',
  input: {schema: SuggestFoodAlternativesInputSchema},
  output: {schema: SuggestFoodAlternativesOutputSchema},
  prompt: `Suggest three alternative foods with higher protein content than "{{{foodItem}}}".
  The reason the user is looking for an alternative is: {{{reason}}}
  Return the suggestions as a JSON array.

  Each suggestion should include the food name, estimated protein content per serving, and a short explanation of why it's a good alternative.
  {
    "suggestions": [
      {
        "food": "",
        "proteinPerServing": "",
        "reason": ""
      }
    ]
  }`,
});

const suggestFoodAlternativesFlow = ai.defineFlow(
  {
    name: 'suggestFoodAlternativesFlow',
    inputSchema: SuggestFoodAlternativesInputSchema,
    outputSchema: SuggestFoodAlternativesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
