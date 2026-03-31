import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';
import Slider from '../components/Slider';
import TopPicksSlider from '../components/TopPicksSlider';
import ProminentProjects from '../components/ProminentProjects';
import TopHighlightedProjects from '../components/TopHighlightedProjects';
import FeaturedDevelopers from '../components/FeaturedDevelopers';
import RecommendedSellers from '../components/RecommendedSellers';
import NewlyAddedProperties from '../components/NewlyAddedProperties';
import UserPropertyTools from '../components/UserPropertyTools';
import NewsAndArticles from '../components/NewsAndArticles';
import SellPropertyBanner from '../components/SellPropertyBanner';
import ResearchAndInsights from '../components/ResearchAndInsights';
import TrustedDevelopers from '../components/TrustedDevelopers';

export default function Home() {
  return (
    <>
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Housing's Top Picks Slider */}
        <TopPicksSlider />

        {/* Prominent Projects to explore */}
        <ProminentProjects />

        {/* Top Highlighted Projects Section */}
        <TopHighlightedProjects />

        {/* Featured Developers Section */}
        <FeaturedDevelopers />

        {/* Trusted Developers */}
        <TrustedDevelopers />

        {/* Research And Insights */}
        <ResearchAndInsights />

        {/* Recommended Sellers */}
        <RecommendedSellers />

        {/* Newly Added Properties */}
        <NewlyAddedProperties />

        {/* User Property Research Tools */}
        <UserPropertyTools />


        {/* Have a property to sell? */}
        <SellPropertyBanner />

        {/* News and Articles */}
        <NewsAndArticles />

      </div>
    </>
  );
}
