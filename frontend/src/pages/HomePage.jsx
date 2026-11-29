import Hero from '@/components/home/Hero';
import AboutPreview from '@/components/home/AboutPreview';
import ServicesOverview from '@/components/home/ServicesOverview';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import HowItWorks from '@/components/home/HowItWorks';
import FeaturedGallery from '@/components/home/FeaturedGallery';
import FeaturedPackages from '@/components/home/FeaturedPackages';
import Testimonials from '@/components/home/Testimonials';
import FaqSection from '@/components/home/FaqSection';
import FinalCta from '@/components/home/FinalCta';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function HomePage() {
  usePageMeta({
    title: '',
    description:
      'SHUBHARAMBH Events — premium, end-to-end event management for poojas, family ceremonies, weddings, college, cultural and corporate events. All your services at one place.',
  });

  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesOverview />
      <WhyChooseUs />
      <HowItWorks />
      <FeaturedGallery />
      <FeaturedPackages />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  );
}
