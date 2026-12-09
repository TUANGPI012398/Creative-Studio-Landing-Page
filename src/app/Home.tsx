import { Hero } from './components/Hero';
import { FeaturedCaseStudy } from './components/FeaturedCaseStudy';
import { TrustStrip } from './components/TrustStrip';
import { ServicesGrid } from './components/ServicesGrid';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { ContactForm } from './components/ContactForm';

export function Home() {
  return (
    <>
      <Hero />
      <FeaturedCaseStudy />
      <TrustStrip />
      <ServicesGrid />
      <Testimonials />
      <Pricing />
      <ContactForm />
    </>
  );
}