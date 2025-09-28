import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/data';

export function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Tell us what you like (and what not)',
      description: 'Never again waste time thinking about what to eat! Omnifood AI will create a 100% personalized weekly meal plan just for you. It makes sure you get all the nutrients and vitamins you need, no matter what diet you follow!',
      imageId: 'app-screen-1'
    },
    {
      step: '02',
      title: 'Approve your weekly meal plan',
      description: 'Once per week, approve the meal plan generated for you by Omnifood AI. You can change ingredients, swap entire meals, or even add your own recipes.',
      imageId: 'app-screen-2'
    },
    {
      step: '03',
      title: 'Receive meals at convenient time',
      description: 'Best chefs in town will cook your selected meal every day, and we will deliver it to your door whenever works best for you. You can change delivery schedule and address daily!',
      imageId: 'app-screen-1' 
    },
  ];

  return (
    <section id="how" className="section">
      <div className="container">
        <span className="subheading">How it works</span>
        <h2 className="heading-secondary">Your daily dose of health in 3 simple steps</h2>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-2 gap-y-16 md:gap-x-12 lg:gap-x-24 items-center">
        {steps.map((item, index) => {
          const image = PlaceHolderImages.find(img => img.id === item.imageId);
          const isEven = (index + 1) % 2 === 0;

          return (
            <React.Fragment key={item.step}>
              <div className={isEven ? 'md:order-last' : ''}>
                <p className="text-7xl lg:text-8xl font-bold text-gray-300 mb-3">{item.step}</p>
                <h3 className="heading-tertiary">{item.title}</h3>
                <p className="text-lg leading-relaxed">{item.description}</p>
              </div>
              <div className="flex items-center justify-center">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={340}
                    height={680}
                    className="w-2/5 z-10"
                    data-ai-hint={image.imageHint}
                  />
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
