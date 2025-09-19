import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateApartmentDto } from './dto/create-apartment.dto';
import { UpdateApartmentDto } from './dto/update-apartment.dto';
import { ApartmentQueryDto } from './dto/apartment-query.dto';
import { Apartment } from './entities/apartment.entity';

@Injectable()
export class ApartmentsService {
  constructor(
    @InjectRepository(Apartment)
    private apartmentRepository: Repository<Apartment>,
  ) {}

  async create(createApartmentDto: CreateApartmentDto) {
    const apartment = this.apartmentRepository.create(createApartmentDto);
    return this.apartmentRepository.save(apartment);
  }

  async findAll(query: ApartmentQueryDto) {
    const {
      search,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      isAvailable,
      page = 1,
      limit = 10,
    } = query;

    const skip = (page - 1) * limit;
    const queryBuilder = this.apartmentRepository.createQueryBuilder('apartment');

    // Search functionality
    if (search) {
      queryBuilder.andWhere(
        '(apartment.unitName ILIKE :search OR apartment.unitNumber ILIKE :search OR apartment.project ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    // Price filtering
    if (minPrice !== undefined && maxPrice !== undefined) {
      queryBuilder.andWhere('apartment.price BETWEEN :minPrice AND :maxPrice', {
        minPrice,
        maxPrice,
      });
    } else if (minPrice !== undefined) {
      queryBuilder.andWhere('apartment.price >= :minPrice', { minPrice });
    } else if (maxPrice !== undefined) {
      queryBuilder.andWhere('apartment.price <= :maxPrice', { maxPrice });
    }

    // Bedrooms filtering
    if (bedrooms !== undefined) {
      queryBuilder.andWhere('apartment.bedrooms >= :bedrooms', { bedrooms });
    }

    // Bathrooms filtering
    if (bathrooms !== undefined) {
      queryBuilder.andWhere('apartment.bathrooms >= :bathrooms', { bathrooms });
    }

    // Availability filtering
    if (isAvailable !== undefined) {
      queryBuilder.andWhere('apartment.isAvailable = :isAvailable', { isAvailable });
    }

    // Ordering and pagination
    queryBuilder
      .orderBy('apartment.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    const [apartments, total] = await queryBuilder.getManyAndCount();

    return {
      data: apartments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const apartment = await this.apartmentRepository.findOne({
      where: { id },
    });

    if (!apartment) {
      throw new NotFoundException(`Apartment with ID ${id} not found`);
    }

    return apartment;
  }

  async update(id: string, updateApartmentDto: UpdateApartmentDto) {
    const apartment = await this.findOne(id);
    
    Object.assign(apartment, updateApartmentDto);
    return this.apartmentRepository.save(apartment);
  }

  async remove(id: string) {
    const apartment = await this.findOne(id);
    
    return this.apartmentRepository.remove(apartment);
  }
}
