'use client';

import { useState, useEffect } from 'react';
import { apartmentApi } from '@/lib/api';
import { Apartment, ApartmentQuery, ApartmentResponse } from '@/types/apartment';
import ApartmentCard from '@/components/ApartmentCard';
import SearchFilters from '@/components/SearchFilters';
import HeroSection from '@/components/HeroSection';
import FeaturedProperties from '@/components/FeaturedProperties';
import StatsSection from '@/components/StatsSection';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchApartments = async (query: ApartmentQuery = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response: ApartmentResponse = await apartmentApi.getApartments({
        ...query,
        page: query.page || 1,
        limit: query.limit || 12,
      });
      setApartments(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError('Failed to fetch apartments. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApartments();
  }, []);

  const handleSearch = (query: ApartmentQuery) => {
    fetchApartments({ ...query, page: 1 });
  };

  const handlePageChange = (page: number) => {
    fetchApartments({ page });
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">{error}</div>
        <button
          onClick={() => fetchApartments()}
          className="btn btn-primary"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Get featured apartments (first 6 for hero and featured sections)
  const featuredApartments = apartments.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <HeroSection featuredApartments={featuredApartments} />

      {/* Stats Section */}
      <StatsSection />

      {/* Featured Properties */}
      <FeaturedProperties apartments={featuredApartments} />

      {/* Search and Filters */}
      <section id="search-section" className="py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Find Your Perfect Home
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Use our advanced search filters to find the apartment that matches your exact needs
            </p>
          </div>

          <SearchFilters onSearch={handleSearch} loading={loading} />
        </div>
      </section>

      {/* All Properties */}
      <section className="py-20 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
              <span className="ml-2 text-gray-600">Loading apartments...</span>
            </div>
          ) : apartments.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 mb-4">No apartments found matching your criteria.</div>
              <button
                onClick={() => fetchApartments()}
                className="btn btn-primary"
              >
                View All Apartments
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <p className="text-gray-600">
                  Showing {apartments.length} of {pagination.total} apartments
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {apartments.map((apartment) => (
                  <ApartmentCard key={apartment.id} apartment={apartment} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <nav className="flex items-center space-x-2">
                    <button
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 1}
                      className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    
                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                      .filter(page => 
                        page === 1 || 
                        page === pagination.totalPages || 
                        Math.abs(page - pagination.page) <= 2
                      )
                      .map((page, index, array) => (
                        <div key={page} className="flex items-center">
                          {index > 0 && array[index - 1] !== page - 1 && (
                            <span className="px-3 py-2 text-sm text-gray-500">...</span>
                          )}
                          <button
                            onClick={() => handlePageChange(page)}
                            className={`px-3 py-2 text-sm font-medium rounded-md ${
                              page === pagination.page
                                ? 'bg-primary-600 text-white'
                                : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {page}
                          </button>
                        </div>
                      ))}
                    
                    <button
                      onClick={() => handlePageChange(pagination.page + 1)}
                      disabled={pagination.page === pagination.totalPages}
                      className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </nav>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
