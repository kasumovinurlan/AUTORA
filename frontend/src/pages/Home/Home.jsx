import AboutUs from "./components/AboutUs";
import BrowseCategories from "./components/BrowseCategories";
import CTA from "./components/CTA";
import Featured from "./components/Featured";
import Hero from "./components/Hero";
import LatestArrivals from "./components/LatestArrivals";
import PerformanceExperience from "./components/PerformanceExperience";
import PremiumBrands from "./components/PremiumBrands";
import WhyChooseUs from "./components/WhyChooseUs";
function Home() {
  return (
    <>
    <Hero/>
    <Featured/>
    <AboutUs/>
    <BrowseCategories/>
    <LatestArrivals/>
    <PerformanceExperience/>
    <WhyChooseUs/>
    <PremiumBrands/>
    <CTA/>
    </>
  );
}

export default Home;