import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: 399,
      description: 'per month. That\'s just $13 per meal!',
      features: [
        { text: '1 meal per day', included: true },
        { text: 'Order from 11am to 9pm', included: true },
        { text: 'Delivery is free', included: true },
        { text: 'Get access to latest recipes', included: false },
      ],
      isPrimary: false,
    },
    {
      name: 'Complete',
      price: 649,
      description: 'per month. That\'s just $11 per meal!',
      features: [
        { text: '2 meals per day', included: true },
        { text: 'Order 24/7', included: true },
        { text: 'Delivery is free', included: true },
        { text: 'Get access to latest recipes', included: true },
      ],
      isPrimary: true,
    },
  ];

  const asideFeatures = [
    'Prices include all applicable taxes.',
    'You can cancel at any time.',
    'Both plans include the following:',
  ];

  return (
    <section id="pricing" className="section">
      <div className="container">
        <span className="subheading">Pricing</span>
        <h2 className="heading-secondary">Eating well without breaking the bank</h2>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {plans.map((plan) => (
          <div key={plan.name} className={`rounded-lg p-8 border ${plan.isPrimary ? 'bg-background' : 'bg-card border-2'} ${plan.isPrimary ? 'relative overflow-hidden shadow-lg' : ''}`}>
            {plan.isPrimary && (
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground font-bold uppercase text-sm px-8 py-2 transform rotate-45 translate-x-1/4 translate-y-6">Best value</div>
            )}
            <div className="text-center">
              <p className="text-xl font-semibold text-accent uppercase tracking-wider">{plan.name}</p>
              <p className="text-6xl font-bold my-4">
                <span className="text-3xl font-semibold mr-1">$</span>{plan.price}
              </p>
              <p className="text-foreground/70">{plan.description}</p>
            </div>
            <ul className="my-8 flex flex-col gap-4">
              {plan.features.map(feature => (
                <li key={feature.text} className="flex items-center gap-4 text-lg">
                  {feature.included ? <Check className="w-6 h-6 text-primary" /> : <X className="w-6 h-6 text-destructive" />}
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
            <div className="text-center">
              <Button asChild size="lg" className="w-3/4" variant={plan.isPrimary ? 'default' : 'secondary'}>
                  <Link href="#cta">Start eating well</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="container mt-12">
        <aside className="text-center text-sm text-foreground/70">
            {asideFeatures.map((text, i) => <p key={i} className="mb-2">{text}</p>)}
        </aside>
      </div>
    </section>
  );
}
