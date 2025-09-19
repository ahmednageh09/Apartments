'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Apartment } from '@/types/apartment';
import { MapPin, Bed, Bath, Square, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface HeroSectionProps {
  featuredApartments: Apartment[];
}

export default function HeroSection({ featuredApartments }: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying || featuredApartments.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === featuredApartments.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, featuredApartments.length]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === featuredApartments.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? featuredApartments.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (featuredApartments.length === 0) {
    return (
      <div className="relative h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Find Your Dream Home</h1>
          <p className="text-xl mb-8">Discover amazing apartments in the best locations</p>
          <Link href="/" className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Explore Properties
          </Link>
        </div>
      </div>
    );
  }

  const currentApartment = featuredApartments[currentIndex];

  // Additional safety check
  if (!currentApartment) {
    return (
      <div className="relative h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Find Your Dream Home</h1>
          <p className="text-xl mb-8">Discover amazing apartments in the best locations</p>
          <Link href="/" className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Explore Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src={currentApartment.images?.[0] || '/placeholder-apartment.jpg'}
          alt={currentApartment.unitName || 'Apartment'}
          fill
          className="object-cover transition-all duration-1000"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Find Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Dream Home
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
              Discover premium apartments in the most desirable locations with our comprehensive search and expert guidance.
            </p>

            {/* Property Info Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/20">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {currentApartment.unitName || 'Apartment'}
                  </h2>
                  <div className="flex items-center text-gray-200 mb-2">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span>{currentApartment.project || 'Location'}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">
                    {formatPrice(currentApartment.price || 0)}
                  </div>
                  <div className="text-sm text-gray-300">
                    Unit {currentApartment.unitNumber || 'N/A'}
                  </div>
                </div>
              </div>

              {/* Property Specs */}
              <div className="flex items-center space-x-6 text-white">
                <div className="flex items-center">
                  <Bed className="w-5 h-5 mr-2" />
                  <span>{currentApartment.bedrooms || 0} bed{(currentApartment.bedrooms || 0) !== 1 ? 's' : ''}</span>
                </div>
                <div className="flex items-center">
                  <Bath className="w-5 h-5 mr-2" />
                  <span>{currentApartment.bathrooms || 0} bath{(currentApartment.bathrooms || 0) !== 1 ? 's' : ''}</span>
                </div>
                <div className="flex items-center">
                  <Square className="w-5 h-5 mr-2" />
                  <span>{Math.round(currentApartment.area || 0)} sq ft</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={currentApartment.id ? `/apartments/${currentApartment.id}` : '/'}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 text-center"
              >
                View This Property
              </Link>
              <button
                onClick={() => {
                  const searchSection = document.getElementById('search-section');
                  if (searchSection) {
                    searchSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30 text-center"
              >
                Browse All Properties
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      {featuredApartments.length > 1 && (
        <>
          {/* Dots Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
            {featuredApartments.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-white scale-125'
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Property Counter */}
          <div className="absolute bottom-8 right-4 z-20 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm">
            {currentIndex + 1} / {featuredApartments.length}
          </div>
        </>
      )}

      {/* Scroll Indicator */}
      <button
        onClick={() => {
          const searchSection = document.getElementById('search-section');
          if (searchSection) {
            searchSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce cursor-pointer hover:scale-110 transition-transform duration-300"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </button>
    </div>
  );
}
