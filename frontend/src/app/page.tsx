import HeroSlider from '@/components/ui/HeroSlider';
import ValueProposition from '@/components/ui/ValueProposition';
import Services from '@/components/ui/Services';
import SuccessCases from '@/components/ui/SuccessCases';
import SocialProof from '@/components/ui/SocialProof';
import BlogSection from '@/components/ui/BlogSection';
import Contact from '@/components/ui/Contact';

export default function Home() {
  return (
    <>
      <HeroSlider />
      <ValueProposition />
      <Services />
      <SuccessCases />
      <SocialProof />
      <BlogSection />
      <Contact />
    </>
  );
}
