import HeroSection from "../components/HeroSection"
import Holdings from "../components/Holdings"
import CheapestFears from "./CheapestFears"
import StatsSection from "../components/StatsSection"
import CitiesServedSection from "../components/CitiesServedSection"
import TestimonialsSection from "../components/TestimonialsSection"
import FAQSection from "../components/FAQSection"
import ExploreCity from "./ExploreCity"

function HomePage() {
  return (
    <div>
      <HeroSection />
      <Holdings />
      <CheapestFears />
      <ExploreCity />
      <StatsSection />
      <CitiesServedSection />
      <TestimonialsSection />
      <FAQSection />
    </div>
  )
}

export default HomePage