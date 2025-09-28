'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { submitSubscription } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Controller } from 'react-hook-form';

const subscriptionSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  plan: z.string().min(1, 'Please select a plan'),
});

type SubscriptionFormValues = z.infer<typeof subscriptionSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Submitting...' : 'Sign up now'}
    </Button>
  );
}

export function SubscriptionForm() {
  const [state, formAction] = useActionState(submitSubscription, { message: '', errors: {} });
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const { control, register, formState: { errors }, reset } = useForm<SubscriptionFormValues>({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      fullName: '',
      email: '',
      plan: '',
    }
  });

  useEffect(() => {
    if (state.message) {
      if (Object.keys(state.errors).length > 0 && state.message !== 'Validation failed.') {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      } else if (Object.keys(state.errors).length === 0) {
        toast({
          title: 'Success!',
          description: state.message,
        });
        if (state.reset) {
            formRef.current?.reset();
            reset();
        }
      }
    }
  }, [state, toast, reset]);
  
  return (
    <form ref={formRef} action={formAction} className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
      <div>
        <Label htmlFor="fullName">Full Name</Label>
        <Input 
            id="fullName" 
            type="text" 
            {...register('fullName')}
            aria-invalid={errors.fullName ? "true" : "false"}
            placeholder="John Smith" 
        />
        {errors.fullName && <p className="text-destructive text-sm mt-1">{errors.fullName.message}</p>}
        {state?.errors?.fullName && <p className="text-destructive text-sm mt-1">{state.errors.fullName}</p>}
      </div>
      <div>
        <Label htmlFor="email">Email address</Label>
        <Input 
            id="email" 
            type="email" 
            {...register('email')}
            aria-invalid={errors.email ? "true" : "false"}
            placeholder="me@example.com" 
        />
        {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
        {state?.errors?.email && <p className="text-destructive text-sm mt-1">{state.errors.email}</p>}
      </div>
      <div>
        <Label htmlFor="plan">Where did you hear from us?</Label>
        <Controller
            name="plan"
            control={control}
            render={({ field }) => (
                <Select name={field.name} onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger id="plan" aria-invalid={errors.plan ? "true" : "false"}>
                        <SelectValue placeholder="Please choose one option" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="friends">Friends and family</SelectItem>
                        <SelectItem value="youtube">YouTube video</SelectItem>
                        <SelectItem value="podcast">Podcast</SelectItem>
                        <SelectItem value="ad">Facebook ad</SelectItem>
                        <SelectItem value="others">Others</SelectItem>
                    </SelectContent>
                </Select>
            )}
        />

        {errors.plan && <p className="text-destructive text-sm mt-1">{errors.plan.message}</p>}
        {state?.errors?.plan && <p className="text-destructive text-sm mt-1">{state.errors.plan}</p>}
      </div>
      <div className="sm:self-end">
        <SubmitButton />
      </div>
    </form>
  );
}
