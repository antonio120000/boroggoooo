import HeroSection from '../components/HeroSection';
import HouseSection from '../components/HouseSection';
import ExperiencesSection from '../components/ExperiencesSection';
import LocationSection from '../components/LocationSection';
import NatureSection from '../components/NatureSection';
import TestimonialsSection from '../components/TestimonialsSection';
import type { Page } from '../types';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <HeroSection onNavigate={onNavigate} />
      <HouseSection />
      <ExperiencesSection />
      <LocationSection />
      <NatureSection />
      <TestimonialsSection />
    </>
  );
}
