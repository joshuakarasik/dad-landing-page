'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

// Hero background images - placed in /public/hero-images/ folder
const heroImages = [
  '/hero-images/house1.jpg',
  '/hero-images/house2.jpg',
  '/hero-images/house3.jpg',
  '/hero-images/house4.jpg',
  '/hero-images/house5.jpg',
  '/hero-images/house6.jpg',
  '/hero-images/house7.jpg',
  '/hero-images/house8.jpg',
  '/hero-images/house9.jpg',
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center bg-gray-900">
      {/* Rotating Background Images */}
      {heroImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={image}
            alt={`Luxury home ${index + 1}`}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Lighter overlay for better image visibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-gray-900/50"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6">
          Bruce Karasik, ABR, SRES
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-4 font-light">
          Your Trusted Real Estate Expert in Southern California
        </p>
        <p className="text-lg md:text-xl text-gold font-medium">
          Serving Thousand Oaks, Westlake Village, Calabasas, Malibu, and beyond
        </p>
      </div>
    </section>
  );
};

export default Hero;
