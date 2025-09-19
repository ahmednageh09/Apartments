import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { Apartment } from '../apartments/entities/apartment.entity';

// Load environment variables
config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT ?? '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_DATABASE || 'apartments_db',
  entities: [Apartment],
  synchronize: true,
  logging: false,
});

const sampleApartments = [
  {
    unitName: 'Luxury Penthouse',
    unitNumber: 'PH-01',
    project: 'Downtown Residences',
    description: 'Stunning penthouse with panoramic city views, featuring floor-to-ceiling windows and a private rooftop terrace.',
    price: 2500000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2500,
    floor: 25,
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800',
    ],
    amenities: ['Swimming Pool', 'Gym', 'Concierge', 'Parking', 'Rooftop Terrace'],
    isAvailable: true,
  },
  {
    unitName: 'Modern Studio',
    unitNumber: 'A-101',
    project: 'Urban Lofts',
    description: 'Contemporary studio apartment with open-plan living and modern finishes.',
    price: 450000,
    bedrooms: 1,
    bathrooms: 1,
    area: 650,
    floor: 3,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800',
    ],
    amenities: ['Gym', 'Laundry Room', 'Bike Storage'],
    isAvailable: true,
  },
  {
    unitName: 'Family Townhouse',
    unitNumber: 'TH-15',
    project: 'Garden Estates',
    description: 'Spacious townhouse perfect for families, featuring a private garden and multiple levels.',
    price: 1200000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    floor: 1,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800',
    ],
    amenities: ['Private Garden', 'Parking', 'Playground', 'Community Center'],
    isAvailable: true,
  },
  {
    unitName: 'Executive Suite',
    unitNumber: 'B-205',
    project: 'Business District Towers',
    description: 'Executive suite with premium finishes and city views, ideal for professionals.',
    price: 850000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    floor: 20,
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    ],
    amenities: ['Concierge', 'Gym', 'Business Center', 'Parking', 'Rooftop Lounge'],
    isAvailable: true,
  },
  {
    unitName: 'Cozy Apartment',
    unitNumber: 'C-302',
    project: 'Riverside Gardens',
    description: 'Charming apartment with river views and modern amenities.',
    price: 650000,
    bedrooms: 2,
    bathrooms: 1,
    area: 950,
    floor: 8,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800',
    ],
    amenities: ['River View', 'Gym', 'Laundry Room', 'Bike Storage'],
    isAvailable: false,
  },
  {
    unitName: 'Luxury Villa',
    unitNumber: 'V-01',
    project: 'Exclusive Estates',
    description: 'Exclusive villa with private pool and extensive outdoor space.',
    price: 3500000,
    bedrooms: 5,
    bathrooms: 4,
    area: 4000,
    floor: 1,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800',
    ],
    amenities: ['Private Pool', 'Garden', 'Parking', 'Security', 'Maid Service'],
    isAvailable: true,
  },
  {
    unitName: 'Compact Living',
    unitNumber: 'D-150',
    project: 'City Center Apartments',
    description: 'Efficiently designed compact apartment in the heart of the city.',
    price: 380000,
    bedrooms: 1,
    bathrooms: 1,
    area: 500,
    floor: 5,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
    ],
    amenities: ['City Center Location', 'Gym', 'Laundry Room'],
    isAvailable: true,
  },
  {
    unitName: 'Spacious Family Home',
    unitNumber: 'E-88',
    project: 'Suburban Heights',
    description: 'Large family home with multiple bedrooms and spacious living areas.',
    price: 1800000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2200,
    floor: 1,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    ],
    amenities: ['Garden', 'Parking', 'Playground', 'Community Pool', 'School District'],
    isAvailable: true,
  },
];

async function seed() {
  try {
    await AppDataSource.initialize();
    const apartmentRepository = AppDataSource.getRepository(Apartment);

    // Clear existing data
    await apartmentRepository.clear();

    // Insert sample data
    for (const apartmentData of sampleApartments) {
      const apartment = apartmentRepository.create(apartmentData);
      await apartmentRepository.save(apartment);
    }
  } catch (error) {
    throw new Error(`Database seeding failed: ${error.message}`);
  } finally {
    await AppDataSource.destroy();
  }
}

seed();