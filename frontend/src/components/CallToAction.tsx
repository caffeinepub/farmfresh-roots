import { Button } from '@/components/ui/button';
import { Phone, Mail } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-block">
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                Simple. Fresh. Reliable.
              </h3>
              <div className="h-1 bg-primary rounded-full" />
            </div>
            <p className="text-xl md:text-2xl text-foreground font-medium leading-relaxed">
              Order your daily essentials today and enjoy farm-quality potatoes and onions at the best prices.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <Phone className="w-5 h-5 mr-2" />
              Call to Order
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Mail className="w-5 h-5 mr-2" />
              Email Us
            </Button>
          </div>

          <div className="pt-8 space-y-2">
            <p className="text-sm text-muted-foreground">
              Available for wholesale and retail orders
            </p>
            <p className="text-sm text-muted-foreground">
              Serving fresh produce to homes and businesses
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
