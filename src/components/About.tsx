import React from 'react';
import Image from 'next/image';

const About = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-navy mb-8">
            About Bruce Karasik
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div className="flex justify-center lg:justify-start w-full">
            <div className="relative w-full max-w-sm aspect-[3/4] rounded-lg overflow-hidden shadow-md">
              <Image
                src="/bruce-photo.png"
                alt="Bruce Karasik, ABR, SRES"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 384px"
                priority
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-navy text-white p-6 rounded-lg">
              <h3 className="text-xl font-serif font-bold mb-4">Trusted Real Estate Expertise with 25 Years of Proven Success</h3>
              <p className="text-base leading-relaxed">
                Bruce Karasik, a highly award-winning Realtor and California Licensed Real Estate Broker,
                has assisted hundreds of families, individuals and business owners realize the American dream of home ownership.
              </p>
            </div>

            <p className="text-base text-gray-700 leading-relaxed">
              With over 25 years of Real Estate expertise, Bruce offers unmatched local knowledge, insights and
              personalized strategies that maximize your investment and secure your financial future.
            </p>

            <p className="text-base text-gray-700 leading-relaxed">
              Bruce has over 40 years experience in business. Prior to becoming a Residential Real Estate Broker,
              Bruce was a controller for a large commercial Real Estate and Property Management firm in Beverly Hills.
            </p>
          </div>
        </div>

        <div className="bg-gold/10 p-8 rounded-lg mb-12 text-center">
          <blockquote className="text-lg italic text-gray-700 mb-4">
            &ldquo;Bruce was always there for us and we appreciate all of his professionalism and hard work and we recommend him highly.&rdquo;
          </blockquote>
          <cite className="text-navy font-semibold">— Joan Howard & Jim Ostovani</cite>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-xl font-serif font-bold text-navy mb-6">Professional Organizations</h3>
            <ul className="space-y-3 text-base text-gray-700">
              <li className="flex items-start">
                <span className="text-gold mr-3 mt-1">•</span>
                <span>Conejo-Simi-Moorpark Association of REALTORS</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3 mt-1">•</span>
                <span>California Association of REALTORS</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3 mt-1">•</span>
                <span>National Association of REALTORS</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-serif font-bold text-navy mb-6">Education & Certifications</h3>
            <ul className="space-y-3 text-base text-gray-700">
              <li className="flex items-start">
                <span className="text-gold mr-3 mt-1">•</span>
                <span>Business Administration Degree, California State University, Northridge</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3 mt-1">•</span>
                <span>ABR (Accredited Buyer Representative)</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3 mt-1">•</span>
                <span>SRES (Senior Real Estate Specialist)</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3 mt-1">•</span>
                <span>World renowned Dale Carnegie Course Certification</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3 mt-1">•</span>
                <span>Re/Max Hall of Fame Award Recipient</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center bg-gray-50 p-8 rounded-lg">
          <h3 className="text-xl font-serif font-bold text-navy mb-4">The Karasik Team</h3>
          <p className="text-base text-gray-700 mb-4">
            Bruce resides in Thousand Oaks with his wife Judy who also works with Bruce to provide excellent service to his clients.
          </p>
          <p className="text-lg font-semibold text-gold">&ldquo;Your Real Estate Consultants for Life&rdquo;</p>
        </div>
      </div>
    </section>
  );
};

export default About;
