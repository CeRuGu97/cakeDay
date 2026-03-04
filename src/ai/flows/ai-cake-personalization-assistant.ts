'use server';
/**
 * @fileOverview An AI assistant that generates personalized cake design concepts and flavor combinations.
 *
 * - personalizeCake - A function that handles the cake personalization process.
 * - AICakePersonalizationInput - The input type for the personalizeCake function.
 * - AICakePersonalizationOutput - The return type for the personalizeCake function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICakePersonalizationInputSchema = z.object({
  occasion: z.string().describe('The occasion for the cake (e.g., birthday, wedding, anniversary).'),
  preferredFlavors: z.array(z.string()).describe('A list of preferred cake flavors.'),
  dietaryRestrictions: z.array(z.string()).describe('Any dietary restrictions to consider (e.g., gluten-free, vegan, nut-free).'),
});
export type AICakePersonalizationInput = z.infer<typeof AICakePersonalizationInputSchema>;

const AICakePersonalizationOutputSchema = z.object({
  designConcepts: z.array(z.string()).describe('A list of personalized cake design concepts.'),
  flavorCombinations: z.array(z.string()).describe('A list of unique and suggested cake flavor combinations.'),
});
export type AICakePersonalizationOutput = z.infer<typeof AICakePersonalizationOutputSchema>;

export async function personalizeCake(input: AICakePersonalizationInput): Promise<AICakePersonalizationOutput> {
  return aiCakePersonalizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCakePersonalizationPrompt',
  input: {schema: AICakePersonalizationInputSchema},
  output: {schema: AICakePersonalizationOutputSchema},
  prompt: `You are an expert cake designer and flavor alchemist, specializing in creating unique and personalized cake concepts.

Based on the user's preferences, generate creative cake design concepts and innovative flavor combinations.

Occasion: {{{occasion}}}
Preferred Flavors: {{#each preferredFlavors}}- {{{this}}}{{/each}}
Dietary Restrictions: {{#each dietaryRestrictions}}- {{{this}}}{{/each}}

Generate at least 3 distinct design concepts and 3 unique flavor combinations.`,
});

const aiCakePersonalizationFlow = ai.defineFlow(
  {
    name: 'aiCakePersonalizationFlow',
    inputSchema: AICakePersonalizationInputSchema,
    outputSchema: AICakePersonalizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
