import { IsString, IsNumber, IsBoolean, IsOptional, IsArray, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateApartmentDto {
  @ApiProperty({ description: 'Name of the apartment unit', example: 'Luxury Penthouse' })
  @IsString()
  unitName: string;

  @ApiProperty({ description: 'Unit number', example: 'A-101' })
  @IsString()
  unitNumber: string;

  @ApiProperty({ description: 'Project name', example: 'Downtown Residences' })
  @IsString()
  project: string;

  @ApiProperty({ description: 'Apartment description', example: 'Beautiful 3-bedroom apartment with city view', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Price in USD', example: 2500000 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ description: 'Number of bedrooms', example: 3 })
  @IsNumber()
  @Min(1)
  @Max(10)
  bedrooms: number;

  @ApiProperty({ description: 'Number of bathrooms', example: 2 })
  @IsNumber()
  @Min(1)
  @Max(10)
  bathrooms: number;

  @ApiProperty({ description: 'Area in square feet', example: 1200 })
  @IsNumber()
  @Min(0)
  area: number;

  @ApiProperty({ description: 'Floor number', example: 15, required: false })
  @IsOptional()
  @IsNumber()
  @Min(1)
  floor?: number;

  @ApiProperty({ description: 'Array of image URLs', example: ['https://example.com/image1.jpg'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @ApiProperty({ description: 'Array of amenities', example: ['Swimming Pool', 'Gym', 'Parking'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  amenities?: string[];

  @ApiProperty({ description: 'Availability status', example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isAvailable?: boolean;
}
