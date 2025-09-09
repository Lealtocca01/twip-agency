import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import Pain from '@/components/sections/Pain';
import HowItWorks from '@/components/sections/HowItWorks';
import Bonuses from '@/components/sections/Bonuses';
import Pricing from '@/components/sections/Pricing';
import Comparison from '@/components/sections/Comparison';
import Testimonials from '@/components/sections/Testimonials';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header with navigation */}
      <Header />
      
      {/* Hero section - Main landing area */}
      <Hero />
      
      {/* Pain points section - Problems we solve */}
      <Pain />
      
      {/* How it works section - Our process */}
      <HowItWorks />
      
      {/* Bonuses section - Value-added extras */}
      <Bonuses />
      
      {/* Pricing section - Plans and CTA */}
      <Pricing />
      
      {/* Comparison section - Us vs competitors */}
      <Comparison />
      
      {/* Testimonials section - Social proof */}
      <Testimonials />
      
      {/* Footer with links and contact info */}
      <Footer />
    </main>
  );
}