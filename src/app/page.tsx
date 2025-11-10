import Hero from '@/components/Hero';
import About from '@/components/About';
import FeaturedAreas from '@/components/FeaturedAreas';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <FeaturedAreas />
      <Contact />
    </main>
  );
}
