import { SubscriptionForm } from '@/components/subscription-form';

export function Cta() {
  return (
    <section id="cta" className="section">
      <div className="container">
        <div className="bg-primary/90 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-3">
          <div className="lg:col-span-2 p-8 sm:p-12 md:p-16 text-primary-foreground">
            <h2 className="heading-secondary !text-left !mb-8 text-primary-foreground/90">Get your first meal for free!</h2>
            <p className="text-lg mb-8 leading-relaxed">
              Healthy, tasty and hassle-free meals are waiting for you. Start eating well today. You can cancel or pause anytime. And the first meal is on us!
            </p>
            <SubscriptionForm />
          </div>
          <div
            className="hidden lg:block bg-cover bg-center"
            style={{ backgroundImage: "url('https://picsum.photos/seed/cta-image/800/1200')" }}
            role="img"
            aria-label="Woman enjoying food"
            data-ai-hint="woman eating"
          ></div>
        </div>
      </div>
    </section>
  );
}
