'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { apartmentApi } from '@/lib/api';
import { Apartment } from '@/types/apartment';
import { 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Building, 
  Calendar,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Heart,
  Share2,
  Phone
} from 'lucide-react';
import { Loader2 } from 'lucide-react';
import ImageGallery from '@/components/ImageGallery';

export default function ApartmentDetailsPage() {
  const params = useParams();
  const [apartment, setApartment] = useState<Apartment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchApartment = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apartmentApi.getApartment(params.id as string);
        setApartment(data);
      } catch (err) {
        setError('Apartment not found or failed to load details.');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchApartment();
    }
  }, [params.id]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
        <span className="ml-2 text-gray-600">Loading apartment details...</span>
      </div>
    );
  }

  if (error || !apartment) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">{error}</div>
        <Link href="/" className="btn btn-primary">
          Back to Apartments
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Back Button */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Apartments
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <ImageGallery images={apartment.images} alt={apartment.unitName} />
        </div>

        {/* Details */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {apartment.unitName}
                </h1>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span className="text-lg">{apartment.project}</span>
                </div>
                <div className="text-sm text-gray-500">
                  Unit {apartment.unitNumber}
                  {apartment.floor && ` • Floor ${apartment.floor}`}
                </div>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-primary-600">
                  {formatPrice(apartment.price)}
                </span>
                <div className="flex items-center gap-2 mt-2">
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                    <Heart className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Availability Status */}
            <div className="flex items-center gap-4 mb-4">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                apartment.isAvailable 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {apartment.isAvailable ? (
                  <CheckCircle className="w-4 h-4 mr-1" />
                ) : (
                  <XCircle className="w-4 h-4 mr-1" />
                )}
                {apartment.isAvailable ? 'Available' : 'Unavailable'}
              </span>
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-3 gap-4 text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center">
                <Bed className="w-5 h-5 mr-2 text-gray-400" />
                <span className="font-medium">{apartment.bedrooms} bed{apartment.bedrooms !== 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center">
                <Bath className="w-5 h-5 mr-2 text-gray-400" />
                <span className="font-medium">{apartment.bathrooms} bath{apartment.bathrooms !== 1 ? 's' : ''}</span>
              </div>
                      <div className="flex items-center">
                        <Square className="w-5 h-5 mr-2 text-gray-400" />
                        <span className="font-medium">{Math.round(apartment.area)} sq ft</span>
                      </div>
            </div>
          </div>


          {/* Description */}
          {apartment.description && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-600 leading-relaxed">
                {apartment.description}
              </p>
            </div>
          )}

          {/* Amenities */}
          {apartment.amenities.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Amenities</h2>
              <div className="grid grid-cols-2 gap-2">
                {apartment.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Property Details */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Property Details</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center">
                <Building className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-gray-600">Unit {apartment.unitNumber}</span>
              </div>
              {apartment.floor && (
                <div className="flex items-center">
                  <Building className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-gray-600">Floor {apartment.floor}</span>
                </div>
              )}
              <div className="flex items-center">
                <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-gray-600">Listed {formatDate(apartment.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Interested in this property?</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center">
                <Phone className="w-4 h-4 mr-2" />
                Contact Agent
              </button>
              <button className="flex-1 bg-white text-primary-600 py-3 px-6 rounded-lg font-semibold border border-primary-600 hover:bg-primary-50 transition-colors flex items-center justify-center">
                <Heart className="w-4 h-4 mr-2" />
                Save Property
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
