'use server';
/**
 * @fileOverview This file defines a Genkit flow that analyzes a food image using Gemini Pro Vision to identify food items and estimate their protein content.
 *
 * - analyzeFoodImage - A function that takes an image data URI and returns a JSON object with the identified food items, their estimated weight, and protein content.
 * - AnalyzeFoodImageInput - The input type for the analyzeFoodImage function.
 * - AnalyzeFoodImageOutput - The return type for the analyzeFoodImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFoodImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a meal, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeFoodImageInput = z.infer<typeof AnalyzeFoodImageInputSchema>;

const AnalyzeFoodImageOutputSchema = z.object({
  foodItems: z.array(
    z.object({
      name: z.string().describe('The name of the food item.'),
      weightEstimate: z.number().describe('The estimated weight of the food item in grams.'),
      proteinContent: z.number().describe('The protein content of the food item in grams.'),
    })
  ).describe('A list of food items identified in the image.'),
});
export type AnalyzeFoodImageOutput = z.infer<typeof AnalyzeFoodImageOutputSchema>;

export async function analyzeFoodImage(input: AnalyzeFoodImageInput): Promise<AnalyzeFoodImageOutput> {
  return analyzeFoodImageFlow(input);
}

const analyzeFoodImagePrompt = ai.definePrompt({
  name: 'analyzeFoodImagePrompt',
  input: {schema: AnalyzeFoodImageInputSchema},
  output: {schema: AnalyzeFoodImageOutputSchema},
  prompt: `You are an AI that analyzes images of food and identifies the food items present, estimates their weight in grams, and estimates their protein content in grams.

  The response should be in JSON format.

  Analyze the following image and return the food items, their estimated weight, and estimated protein content:

  {{media url=photoDataUri}}
  `,
});

const analyzeFoodImageFlow = ai.defineFlow(
  {
    name: 'analyzeFoodImageFlow',
    inputSchema: AnalyzeFoodImageInputSchema,
    outputSchema: AnalyzeFoodImageOutputSchema,
  },
  async input => {
    const {output} = await analyzeFoodImagePrompt(input);
    return output!;
  }
);
