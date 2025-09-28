import { Header } from '@/components/header';
import { Hero } from '@/components/sections/hero';
import { FeaturedIn } from '@/components/sections/featured';
import { HowItWorks } from '@/components/sections/how-it-works';
import { Meals } from '@/components/sections/meals';
import { Testimonials } from '@/components/sections/testimonials';
import { Pricing } from '@/components/sections/pricing';
import { Cta } from '@/components/sections/cta';
import { AiSuggestion } from '@/components/sections/ai-suggestion';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedIn />
        <HowItWorks />
        <Meals />
        <Testimonials />
        <Pricing />
        <AiSuggestion />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
