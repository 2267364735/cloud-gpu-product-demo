import Navbar from './sections/Navbar';
import HeroSection from './sections/HeroSection';
import AdvantagesSection from './sections/AdvantagesSection';
import RelatedProductsSection from './sections/RelatedProductsSection';
import CasesSection from './sections/CasesSection';
import ScenariosSection from './sections/ScenariosSection';
import SolutionsSection from './sections/SolutionsSection';
import PricingSection from './sections/PricingSection';
import EnterpriseSection from './sections/EnterpriseSection';
import MarketplaceSection from './sections/MarketplaceSection';
import DevelopersSection from './sections/DevelopersSection';
import SupportSection from './sections/SupportSection';
import EcosystemSection from './sections/EcosystemSection';
import AboutUsSection from './sections/AboutUsSection';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AdvantagesSection />
        <SolutionsSection />
        <PricingSection />
        <EnterpriseSection />
        <MarketplaceSection />
        <DevelopersSection />
        <SupportSection />
        <EcosystemSection />
        <AboutUsSection />
        <RelatedProductsSection />
        <CasesSection />
        <ScenariosSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
