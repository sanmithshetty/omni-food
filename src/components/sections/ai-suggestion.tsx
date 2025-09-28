'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';

import { getAiSuggestion } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '../ui/badge';
import { Lightbulb } from 'lucide-react';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? 'Getting Suggestions...' : 'Get Suggestions'}
        </Button>
    );
}

export function AiSuggestion() {
    const initialState = { suggestions: null, errors: {} };
    const [state, formAction] = useFormState(getAiSuggestion, initialState);
    const formRef = useRef<HTMLFormElement>(null);

    return (
        <section id="ai" className="section">
            <div className="container">
                <div className="text-center">
                    <span className="subheading">AI Powered</span>
                    <h2 className="heading-secondary">Personalized Meal Suggestions</h2>
                </div>
                <Card className="max-w-2xl mx-auto mt-12 bg-card shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           <Lightbulb className="text-primary"/> 
                           Let AI be your chef
                        </CardTitle>
                        <CardDescription>
                            Tell us your dietary needs and taste preferences, and our AI will suggest the perfect meals for you.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form ref={formRef} action={formAction} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="dietaryRequirements">Dietary Requirements</Label>
                                <Input 
                                    id="dietaryRequirements" 
                                    name="dietaryRequirements" 
                                    placeholder="e.g., vegetarian, gluten-free, low-carb" 
                                    required 
                                />
                                {state.errors?.dietaryRequirements && (
                                    <p className="text-sm text-destructive">{state.errors.dietaryRequirements}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="mealPreferences">Meal Preferences</Label>
                                <Input 
                                    id="mealPreferences" 
                                    name="mealPreferences" 
                                    placeholder="e.g., spicy, Italian, quick & easy" 
                                    required
                                />
                                {state.errors?.mealPreferences && (
                                    <p className="text-sm text-destructive">{state.errors.mealPreferences}</p>
                                )}
                            </div>
                            <SubmitButton />
                        </form>
                    </CardContent>
                    {state.suggestions && state.suggestions.length > 0 && (
                        <CardFooter className="flex flex-col items-start gap-4">
                            <h3 className="font-semibold text-lg text-foreground">Our Suggestions For You:</h3>
                            <div className="flex flex-wrap gap-2">
                                {state.suggestions.map((suggestion, index) => (
                                    <Badge key={index} variant="secondary" className="text-base px-3 py-1">
                                        {suggestion}
                                    </Badge>
                                ))}
                            </div>
                        </CardFooter>
                    )}
                    {state.errors?._form && (
                        <CardFooter>
                             <p className="text-sm text-destructive">{state.errors._form}</p>
                        </CardFooter>
                    )}
                </Card>
            </div>
        </section>
    );
}
