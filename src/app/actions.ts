
'use server';

import { z } from 'zod';
import { aiRecipeSuggestion } from '@/ai/flows/ai-recipe-suggestion';

const subscriptionSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  plan: z.string().min(1, { message: 'Please select a plan.' }),
});

export async function submitSubscription(prevState: any, formData: FormData) {
  const validatedFields = subscriptionSchema.safeParse({
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    plan: formData.get('plan'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
    };
  }

  // Simulate database submission
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('New Subscription:', validatedFields.data);

  return {
    message: 'Thank you! Your submission has been received!',
    errors: {},
    reset: true,
  };
}


const aiSuggestionSchema = z.object({
    dietaryRequirements: z.string().min(1, { message: 'Please enter at least one dietary requirement.' }),
    mealPreferences: z.string().min(1, { message: 'Please enter at least one meal preference.' }),
});

export async function getAiSuggestion(prevState: any, formData: FormData) {
    const validatedFields = aiSuggestionSchema.safeParse({
        dietaryRequirements: formData.get('dietaryRequirements'),
        mealPreferences: formData.get('mealPreferences'),
    });

    if (!validatedFields.success) {
        return {
            ...prevState,
            suggestions: null,
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const result = await aiRecipeSuggestion(validatedFields.data);
        const suggestions = result.suggestedMeals.split(',').map(s => s.trim()).filter(Boolean);
        return {
            ...prevState,
            suggestions: suggestions,
            errors: {},
        }
    } catch (error) {
        console.error(error);
        return {
            ...prevState,
            suggestions: null,
            errors: { _form: ['An error occurred while fetching suggestions. Please try again.'] },
        };
    }
}
