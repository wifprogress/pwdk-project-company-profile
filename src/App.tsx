import NavBar from "./components/navbar";
import BadgeSection from "./components/sections/Badge";
import CallToAction from "./components/sections/CTA";
import FooterSection from "./components/sections/footer";
import HeroSection from "./components/sections/HeroSection";
import TestimonialsSection from "./components/sections/testimonials";

export default function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <BadgeSection />
      <TestimonialsSection />
      <CallToAction />
      <FooterSection />
    </>
  );
}
