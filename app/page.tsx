import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Brands from '@/components/Brands';
import Features from '@/components/Features';
import Statistics from '@/components/Statistics';
import MoreFeatures from '@/components/MoreFeatures';
import Testimonial from '@/components/Testimonial';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen mx-auto ">
      <Navbar />
      <Hero />
<Brands />
<Features />
<Statistics />
<MoreFeatures />
<Testimonial />
<FAQ />
<CTA />
<Footer />
    </main>
  );
}