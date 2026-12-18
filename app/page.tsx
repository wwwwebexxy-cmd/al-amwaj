import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import StickyFeatures from "../components/StickyFeatures";
import WhyChooseUs from "../components/WhyChooseUs";
import Contact from "../components/Contact";
import ScrollMarquee from "../components/ScrollMarquee";

export default function Home() {
  return (
    <main>
      <Hero />
      <ScrollMarquee />
      <About />
      <Services />
      <StickyFeatures />
      <WhyChooseUs />
      <Contact />
    </main>
  );
}
