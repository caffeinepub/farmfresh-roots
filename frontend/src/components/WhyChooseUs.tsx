import { Check } from 'lucide-react';

const benefits = [
  'Fresh stock sourced directly from farmers',
  'Competitive wholesale & retail prices',
  'Bulk orders available',
  'Fast and reliable delivery',
  'Clean, quality-checked packaging',
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Why Choose Us?
            </h2>
            <p className="text-lg text-muted-foreground">
              We're committed to bringing you the best quality produce with exceptional service
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-card rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-border"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Check className="w-5 h-5 text-primary" strokeWidth={3} />
                </div>
                <p className="text-lg font-medium text-foreground pt-0.5">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
