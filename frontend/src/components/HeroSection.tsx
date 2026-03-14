import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.png"
          alt="Farm fresh background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg leading-tight">
            Welcome to FarmFresh Roots 🥔🧅
          </h1>
          <p className="text-xl md:text-2xl text-white/95 drop-shadow-md max-w-3xl mx-auto leading-relaxed">
            Your trusted source for premium quality potatoes and onions – fresh, affordable, and delivered straight to your doorstep.
          </p>
          <div className="pt-4">
            <Button
              size="lg"
              onClick={scrollToProducts}
              className="text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Explore Our Products
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
