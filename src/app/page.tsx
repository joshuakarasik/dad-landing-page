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

      {/* Footer */}
      <footer className="bg-navy text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Contact Info */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-serif font-bold mb-4">Contact Bruce</h3>
              <div className="space-y-2">
                <p className="flex items-center justify-center md:justify-start">
                  <span className="text-gold mr-2">📱</span>
                  Cell: (805) 657-0654
                </p>
                <p className="flex items-center justify-center md:justify-start">
                  <span className="text-gold mr-2">✉️</span>
                  Bruce@TheKarasikTeam.com
                </p>
              </div>
            </div>

            {/* Office Address */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-serif font-bold mb-4">Office</h3>
              <div className="space-y-1">
                <p>RE/MAX ONE</p>
                <p>30699 Russell Ranch Rd., Suite 100</p>
                <p>Westlake Village, CA 91361</p>
              </div>
            </div>

            {/* Tagline */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-serif font-bold mb-4">The Karasik Team</h3>
              <p className="text-gold italic">&ldquo;Your Real Estate Consultants for Life&rdquo;</p>
            </div>
          </div>

          <div className="border-t border-gray-600 pt-8 text-center">
            <p className="mb-2">
              © 2025 The Karasik Team at RE/MAX. All rights reserved.
            </p>
            <p className="text-gold">
              Bruce Karasik, ABR, SRES • Licensed Real Estate Broker • DRE #12345678
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
