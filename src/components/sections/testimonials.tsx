import Image from 'next/image';
import { PlaceHolderImages, testimonials } from '@/lib/data';

export function Testimonials() {
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));
  
  return (
    <section id="testimonials" className="section bg-primary/10 grid grid-cols-1 lg:grid-cols-2">
      <div className="py-12 px-8 md:p-16">
        <span className="subheading">Testimonials</span>
        <h2 className="heading-secondary !text-left">Once you try it, you can't go back</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 mt-12">
          {testimonials.map(testimonial => {
            const image = PlaceHolderImages.find(img => img.id === testimonial.imageId);
            return (
              <figure key={testimonial.name}>
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={`Photo of customer ${testimonial.name}`}
                    width={64}
                    height={64}
                    className="rounded-full mb-3"
                    data-ai-hint={image.imageHint}
                  />
                )}
                <blockquote className="text-lg leading-relaxed mb-4">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <p className="text-foreground/70">&mdash; {testimonial.name}</p>
              </figure>
            );
          })}
        </div>
      </div>
      
      <div className="hidden lg:grid grid-cols-3 gap-4 p-4">
        {galleryImages.map(image => (
          <figure key={image.id} className="overflow-hidden">
            <Image
              src={image.imageUrl}
              alt={image.description}
              width={300}
              height={300}
              className="block w-full transition-transform duration-500 hover:scale-110"
              data-ai-hint={image.imageHint}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
