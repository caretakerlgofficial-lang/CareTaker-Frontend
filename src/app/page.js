import HeroSection from '@/components/landing/HeroSection';
import HowItWorks from '@/components/landing/HowItWorks';
import PricingSection from '@/components/landing/PricingSection';
import SecuritySection from '@/components/landing/SecuritySection';
import TrackingSection from '@/components/landing/TrackingSection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import FAQSection from '@/components/landing/FAQSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <PricingSection />
      <SecuritySection />
      <TrackingSection />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}
