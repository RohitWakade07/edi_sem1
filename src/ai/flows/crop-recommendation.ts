'use server';
/**
 * @fileOverview Recommends crops based on weather, soil conditions, and NPK values.
 *
 * - cropRecommendation - A function that recommends crops.
 * - CropRecommendationInput - The input type for the cropRecommendation function.
 * - CropRecommendationOutput - The return type for the cropRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropRecommendationInputSchema = z.object({
  weather: z.string().describe('Current weather forecast (e.g., Sunny, Cloudy, Rainy).'),
  rainfall: z.string().describe('Rainfall parameter (e.g., 100mm, Low, High).'),
  soilType: z.string().describe('Type of soil (e.g., Loamy, Sandy, Clay).'),
  nitrogen: z.number().describe('Nitrogen (N) value of the soil.'),
  phosphorus: z.number().describe('Phosphorus (P) value of the soil.'),
  potassium: z.number().describe('Potassium (K) value of the soil.'),
});
export type CropRecommendationInput = z.infer<typeof CropRecommendationInputSchema>;

const CropRecommendationOutputSchema = z.object({
  recommendation: z
    .string()
    .describe('Recommended crop(s) and brief reasoning.'),
});
export type CropRecommendationOutput = z.infer<typeof CropRecommendationOutputSchema>;

export async function cropRecommendation(
  input: CropRecommendationInput
): Promise<CropRecommendationOutput> {
  return cropRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cropRecommendationPrompt',
  input: {schema: CropRecommendationInputSchema},
  output: {schema: CropRecommendationOutputSchema},
  prompt: `You are an agricultural expert. Based on the following conditions, recommend the most suitable crop(s) to plant. Provide a brief explanation for your recommendation.

Weather Forecast: {{{weather}}}
Rainfall: {{{rainfall}}}
Soil Type: {{{soilType}}}
Nitrogen (N) value: {{{nitrogen}}}
Phosphorus (P) value: {{{phosphorus}}}
Potassium (K) value: {{{potassium}}}

Recommendation:`,
});

const cropRecommendationFlow = ai.defineFlow(
  {
    name: 'cropRecommendationFlow',
    inputSchema: CropRecommendationInputSchema,
    outputSchema: CropRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
