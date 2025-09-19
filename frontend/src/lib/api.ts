import axios from 'axios';
import { Apartment, ApartmentQuery, ApartmentResponse } from '@/types/apartment';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apartmentApi = {
  // Get all apartments with optional filtering
  getApartments: async (query: ApartmentQuery = {}): Promise<ApartmentResponse> => {
    const params = new URLSearchParams();
    
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const response = await api.get(`/apartments?${params.toString()}`);
    return response.data;
  },

  // Get apartment by ID
  getApartment: async (id: string): Promise<Apartment> => {
    const response = await api.get(`/apartments/${id}`);
    return response.data;
  },

  // Create new apartment
  createApartment: async (apartment: Omit<Apartment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Apartment> => {
    const response = await api.post('/apartments', apartment);
    return response.data;
  },

  // Update apartment
  updateApartment: async (id: string, apartment: Partial<Apartment>): Promise<Apartment> => {
    const response = await api.patch(`/apartments/${id}`, apartment);
    return response.data;
  },

  // Delete apartment
  deleteApartment: async (id: string): Promise<void> => {
    await api.delete(`/apartments/${id}`);
  },
};

export default api;
