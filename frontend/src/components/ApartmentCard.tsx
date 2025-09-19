'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Apartment } from '@/types/apartment';
import { MapPin, Bed, Bath, Square, ArrowRight, Heart } from 'lucide-react';

interface ApartmentCardProps {
  apartment: Apartment;
}

export default function ApartmentCard({ apartment }: ApartmentCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link 
      href={`/apartments/${apartment.id}`}
      className="group block bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200"
    >
      {/* Image Section */}
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={apartment.images[0] || '/placeholder-apartment.jpg'}
          alt={apartment.unitName}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        
        {/* Availability Badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm ${
            apartment.isAvailable 
              ? 'bg-green-500/90 text-white' 
              : 'bg-red-500/90 text-white'
          }`}>
            {apartment.isAvailable ? 'Available' : 'Unavailable'}
          </span>
        </div>
        
        {/* Heart Icon */}
        <div className="absolute top-4 right-4">
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // Handle favorite functionality
            }}
            className="p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors duration-200"
          >
            <Heart className="w-4 h-4 text-gray-600 hover:text-red-500 transition-colors duration-200" />
          </button>
        </div>

        {/* Image Counter */}
        {apartment.images.length > 1 && (
          <div className="absolute bottom-4 right-4">
            <span className="px-2 py-1 bg-black/50 text-white text-xs rounded-md backdrop-blur-sm">
              {apartment.images.length} photos
            </span>
          </div>
        )}
      </div>
      
      {/* Content Section */}
      <div className="p-5 space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 line-clamp-1">
            {apartment.unitName}
          </h3>
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            <span className="text-sm font-medium line-clamp-1">{apartment.project}</span>
          </div>
        </div>
        
        {/* Price */}
        <div className="text-xl font-bold text-gray-900">
          {formatPrice(apartment.price)}
        </div>
        
        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
          {apartment.description || 'No description available'}
        </p>
        
        {/* Specifications */}
        <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Bed className="w-4 h-4 text-gray-400" />
            <span className="font-medium">{apartment.bedrooms} bed{apartment.bedrooms !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Bath className="w-4 h-4 text-gray-400" />
            <span className="font-medium">{apartment.bathrooms} bath{apartment.bathrooms !== 1 ? 's' : ''}</span>
          </div>
              <div className="flex items-center space-x-1">
                <Square className="w-4 h-4 text-gray-400" />
                <span className="font-medium">{Math.round(apartment.area)} sq ft</span>
              </div>
        </div>

        {/* Unit Info */}
        <div className="text-sm text-gray-500">
          Unit {apartment.unitNumber}
          {apartment.floor && ` • Floor ${apartment.floor}`}
        </div>
        
        {/* Amenities */}
        <div className="flex flex-wrap gap-1">
          {apartment.amenities.slice(0, 2).map((amenity, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
            >
              {amenity}
            </span>
          ))}
          {apartment.amenities.length > 2 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
              +{apartment.amenities.length - 2} more
            </span>
          )}
        </div>
        
        {/* View Details Button */}
        <div className="flex items-center justify-center text-blue-600 font-semibold text-sm group-hover:text-blue-700 transition-colors duration-200 pt-2 border-t border-gray-100">
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-200" />
        </div>
      </div>
    </Link>
  );
}
