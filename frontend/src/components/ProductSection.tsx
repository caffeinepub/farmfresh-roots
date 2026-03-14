interface ProductSectionProps {
  title: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  reverse?: boolean;
}

export default function ProductSection({
  title,
  description,
  imagePath,
  imageAlt,
  reverse = false,
}: ProductSectionProps) {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div
          className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-16`}
        >
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img
                src={imagePath}
                alt={imageAlt}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              {title}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              {description}
            </p>
            <div className="pt-4">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full border-2 border-primary/20">
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                  Farm Fresh Quality
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
