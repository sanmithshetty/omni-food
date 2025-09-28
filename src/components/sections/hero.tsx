import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/data';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');
  const customerImages = PlaceHolderImages.filter(img => img.id.startsWith('customer-'));
  
  return (
    <section className="section bg-background pt-12 pb-24">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16 items-center">
        <div>
          <h1 className="heading-primary">
            A healthy meal delivered to your door, every single day
          </h1>
          <p className="text-xl lg:text-2xl leading-relaxed my-8">
            The smart 365-days-per-year food subscription that will make you
            eat healthy again. Tailored to your personal tastes and
            nutritional needs.
          </p>
          <div className="flex items-center gap-4">
            <Button asChild size="lg">
                <Link href="#cta">Start eating well</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
                <Link href="#how">Learn more &darr;</Link>
            </Button>
          </div>
          <div className="flex items-center gap-4 mt-12">
            <div className="flex -space-x-4">
              {customerImages.map(image => (
                <Image
                  key={image.id}
                  src={image.imageUrl}
                  alt={image.description}
                  width={48}
                  height={48}
                  className="rounded-full border-2 border-background"
                  data-ai-hint={image.imageHint}
                />
              ))}
            </div>
            <p className="font-semibold">
              <span className="text-primary">250,000+</span> meals delivered last year!
            </p>
          </div>
        </div>
        <div>
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={1000}
              height={1000}
              className="w-full"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}
