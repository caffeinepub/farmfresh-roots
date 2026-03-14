import HeroSection from './components/HeroSection';
import ProductSection from './components/ProductSection';
import WhyChooseUs from './components/WhyChooseUs';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <main>
        <ProductSection
          title="🥔 Fresh Potatoes"
          description="Handpicked, farm-fresh potatoes perfect for frying, boiling, baking, and curries. Clean, sorted, and packed with care to ensure top quality."
          imagePath="/assets/generated/potatoes.dim_800x600.png"
          imageAlt="Fresh farm potatoes"
          reverse={false}
        />
        <ProductSection
          title="🧅 Quality Onions"
          description="Crisp, flavorful onions ideal for everyday cooking. Carefully selected to give you the best taste and longer shelf life."
          imagePath="/assets/generated/onions.dim_800x600.png"
          imageAlt="Fresh quality onions"
          reverse={true}
        />
        <WhyChooseUs />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

export default App;
