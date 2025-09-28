'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting meal recipes based on user dietary requirements and preferences.
 *
 * @exports aiRecipeSuggestion - A function that triggers the AI recipe suggestion flow.
 * @exports AIRecipeSuggestionInput - The input type for the aiRecipeSuggestion function.
 * @exports AIRecipeSuggestionOutput - The output type for the aiRecipeSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIRecipeSuggestionInputSchema = z.object({
  dietaryRequirements: z
    .string()
    .describe(
      'A comma-separated list of dietary requirements, such as vegetarian, vegan, gluten-free, etc.'
    ),
  mealPreferences: z
    .string()
    .describe(
      'A comma-separated list of meal preferences, such as Italian, Mexican, spicy, etc.'
    ),
});
export type AIRecipeSuggestionInput = z.infer<typeof AIRecipeSuggestionInputSchema>;

const AIRecipeSuggestionOutputSchema = z.object({
  suggestedMeals: z
    .string()
    .describe(
      'A comma-separated list of suggested meal options based on the provided dietary requirements and meal preferences.'
    ),
});
export type AIRecipeSuggestionOutput = z.infer<typeof AIRecipeSuggestionOutputSchema>;

export async function aiRecipeSuggestion(
  input: AIRecipeSuggestionInput
): Promise<AIRecipeSuggestionOutput> {
  return aiRecipeSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiRecipeSuggestionPrompt',
  input: {schema: AIRecipeSuggestionInputSchema},
  output: {schema: AIRecipeSuggestionOutputSchema},
  prompt: `You are a meal suggestion expert. Given the user's dietary requirements and meal preferences, suggest some meals that would be appropriate.

Dietary Requirements: {{{dietaryRequirements}}}
Meal Preferences: {{{mealPreferences}}}

Suggested Meals:`,
});

const aiRecipeSuggestionFlow = ai.defineFlow(
  {
    name: 'aiRecipeSuggestionFlow',
    inputSchema: AIRecipeSuggestionInputSchema,
    outputSchema: AIRecipeSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
