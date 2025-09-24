'use server';
/**
 * @fileOverview Recommends bio-pesticides based on crop and observed pests/diseases.
 *
 * - bioPesticideRecommendation - A function that recommends bio-pesticides.
 * - BioPesticideRecommendationInput - The input type for the bioPesticideRecommendation function.
 * - BioPesticideRecommendationOutput - The return type for the bioPesticideRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BioPesticideRecommendationInputSchema = z.object({
  crop: z.string().describe('The crop for which bio-pesticide is needed.'),
  pestsOrDiseases: z
    .string()
    .describe('Observed pests or diseases affecting the crop.'),
  region: z.string().describe('The region where the crop is grown.'),
});
export type BioPesticideRecommendationInput = z.infer<
  typeof BioPesticideRecommendationInputSchema
>;

const BioPesticideRecommendationOutputSchema = z.object({
  recommendation: z
    .string()
    .describe('Recommendation for bio-pesticides to use.'),
});
export type BioPesticideRecommendationOutput = z.infer<
  typeof BioPesticideRecommendationOutputSchema
>;

export async function bioPesticideRecommendation(
  input: BioPesticideRecommendationInput
): Promise<BioPesticideRecommendationOutput> {
  return bioPesticideRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'bioPesticideRecommendationPrompt',
  input: {schema: BioPesticideRecommendationInputSchema},
  output: {schema: BioPesticideRecommendationOutputSchema},
  prompt: `You are an expert in recommending bio-pesticides for crops.

  Based on the crop, observed pests/diseases, and the region, recommend appropriate bio-pesticides.

  Crop: {{{crop}}}
Pests/Diseases: {{{pestsOrDiseases}}}
Region: {{{region}}}

  Recommendation:`,
});

const bioPesticideRecommendationFlow = ai.defineFlow(
  {
    name: 'bioPesticideRecommendationFlow',
    inputSchema: BioPesticideRecommendationInputSchema,
    outputSchema: BioPesticideRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
