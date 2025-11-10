import React from 'react';
import Image from 'next/image';
import { Area } from '@/types';

const areas: Area[] = [
  {
    name: 'Thousand Oaks',
    description: 'Discover luxury homes and family-friendly neighborhoods in this vibrant community.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop&crop=center'
  },
  {
    name: 'Westlake Village',
    description: 'Experience resort-style living with world-class amenities and stunning lake views.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=400&fit=crop&crop=center'
  },
  {
    name: 'Calabasas',
    description: 'Find your sanctuary in this exclusive enclave known for celebrity estates and natural beauty.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&crop=center'
  },
  {
    name: 'Malibu',
    description: 'Indulge in coastal luxury with breathtaking ocean views and celebrity lifestyle.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop&crop=center'
  },
  {
    name: 'Los Angeles',
    description: 'Explore diverse neighborhoods from Hollywood Hills to Beverly Hills estates.',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&h=400&fit=crop&crop=center'
  }
];

const FeaturedAreas = () => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy text-center mb-16">
          Featured Areas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area) => (
            <div
              key={area.name}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Area image */}
              <div className="h-48 bg-gray-300 relative overflow-hidden">
                <Image
                  src={area.image}
                  alt={`Luxury home in ${area.name}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-serif font-semibold text-navy mb-3 group-hover:text-gold transition-colors duration-200">
                  {area.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedAreas;
