import { BusinessInsiderLogo, ForbesLogo, NYTLogo, TechCrunchLogo, USATodayLogo } from '@/components/icons';

export function FeaturedIn() {
  const logos = [
    { component: TechCrunchLogo, name: 'TechCrunch' },
    { component: BusinessInsiderLogo, name: 'Business Insider' },
    { component: NYTLogo, name: 'The New York Times' },
    { component: ForbesLogo, name: 'Forbes' },
    { component: USATodayLogo, name: 'USA Today' },
  ];

  return (
    <section className="py-8 md:py-12">
      <div className="container">
        <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-foreground/60 mb-6">
          As featured in
        </h2>
        <div className="flex justify-around items-center gap-4 md:gap-8 flex-wrap">
          {logos.map(({ component: LogoComponent, name }) => (
            <LogoComponent key={name} className="h-6 md:h-8 w-auto text-foreground/50" />
          ))}
        </div>
      </div>
    </section>
  );
}
