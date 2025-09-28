import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/data';

export function Logo() {
  const logoImage = PlaceHolderImages.find(img => img.id === 'omnifood-logo');
  if (!logoImage) return null;

  return (
    <Image
      src={logoImage.imageUrl}
      alt="Omnifood logo"
      width={180}
      height={22}
      data-ai-hint={logoImage.imageHint}
      className="h-5 md:h-[22px] w-auto"
    />
  );
}
