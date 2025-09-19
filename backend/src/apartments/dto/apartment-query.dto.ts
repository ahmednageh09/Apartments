import { IsOptional, IsString, IsNumber, Min, Max } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class ApartmentQueryDto {
  @ApiProperty({ description: 'Search term for unit name, unit number, or project', required: false })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({ description: 'Minimum price filter', required: false })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(0)
  minPrice?: number;

  @ApiProperty({ description: 'Maximum price filter', required: false })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(0)
  maxPrice?: number;

  @ApiProperty({ description: 'Minimum number of bedrooms', required: false })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(1)
  bedrooms?: number;

  @ApiProperty({ description: 'Minimum number of bathrooms', required: false })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(1)
  bathrooms?: number;

  @ApiProperty({ description: 'Availability filter', required: false })
  @IsOptional()
  @Transform(({ value }) => value === 'true')
  isAvailable?: boolean;

  @ApiProperty({ description: 'Page number for pagination', required: false, default: 1 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiProperty({ description: 'Number of items per page', required: false, default: 10 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 10;
}
