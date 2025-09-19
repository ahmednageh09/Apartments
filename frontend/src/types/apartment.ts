export interface Apartment {
  id: string;
  unitName: string;
  unitNumber: string;
  project: string;
  description?: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  floor?: number;
  images: string[];
  amenities: string[];
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ApartmentQuery {
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  isAvailable?: boolean;
  page?: number;
  limit?: number;
}

export interface ApartmentResponse {
  data: Apartment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
