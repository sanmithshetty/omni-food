import Image from 'next/image';
import { Flame, UtensilsCrossed, Star, Check } from 'lucide-react';
import { meals, diets, PlaceHolderImages } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export function Meals() {
  return (
    <section id="meals" className="section">
      <div className="container text-center">
        <span className="subheading">Meals</span>
        <h2 className="heading-secondary">
          Omnifood AI chooses from 5,000+ recipes
        </h2>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
        {meals.map((meal) => {
          const image = PlaceHolderImages.find(img => img.id === meal.imageId);
          return (
            <div key={meal.name} className="shadow-lg rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 bg-card">
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={meal.name}
                  width={600}
                  height={400}
                  className="w-full"
                  data-ai-hint={image.imageHint}
                />
              )}
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  {meal.tags.map(tag => (
                    <Badge key={tag} variant={tag.toLowerCase() === 'vegetarian' ? 'default' : 'secondary'} className="uppercase font-semibold">{tag}</Badge>
                  ))}
                </div>
                <p className="text-2xl font-semibold text-foreground mb-4">{meal.name}</p>
                <ul className="flex flex-col gap-3 text-lg">
                  <li className="flex items-center gap-4">
                    <Flame className="w-6 h-6 text-primary" />
                    <span><strong>{meal.calories}</strong> calories</span>
                  </li>
                  <li className="flex items-center gap-4">
                    <UtensilsCrossed className="w-6 h-6 text-primary" />
                    <span>NutriScore &reg; <strong>{meal.nutriscore}</strong></span>
                  </li>
                  <li className="flex items-center gap-4">
                    <Star className="w-6 h-6 text-primary" />
                    <span><strong>{meal.rating}</strong> rating ({meal.reviews})</span>
                  </li>
                </ul>
              </div>
            </div>
          );
        })}

        <div className="lg:col-span-1">
          <h3 className="heading-tertiary">Works with any diet:</h3>
          <ul className="flex flex-col gap-4 text-lg">
            {diets.map(diet => (
              <li key={diet} className="flex items-center gap-4">
                <Check className="w-6 h-6 text-primary" />
                <span>{diet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container text-center mt-12">
        <Link href="#" className="text-primary text-lg hover:underline">
          See all recipes &rarr;
        </Link>
      </div>
    </section>
  );
}
