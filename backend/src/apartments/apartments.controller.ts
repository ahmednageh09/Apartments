import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ApartmentsService } from './apartments.service';
import { CreateApartmentDto } from './dto/create-apartment.dto';
import { UpdateApartmentDto } from './dto/update-apartment.dto';
import { ApartmentQueryDto } from './dto/apartment-query.dto';

@ApiTags('apartments')
@Controller('apartments')
export class ApartmentsController {
  constructor(private readonly apartmentsService: ApartmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new apartment' })
  @ApiResponse({ status: 201, description: 'Apartment created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(@Body() createApartmentDto: CreateApartmentDto) {
    return this.apartmentsService.create(createApartmentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all apartments with optional filtering and pagination' })
  @ApiResponse({ status: 200, description: 'Apartments retrieved successfully' })
  @ApiQuery({ name: 'search', required: false, description: 'Search by unit name, unit number, or project' })
  @ApiQuery({ name: 'minPrice', required: false, description: 'Minimum price filter' })
  @ApiQuery({ name: 'maxPrice', required: false, description: 'Maximum price filter' })
  @ApiQuery({ name: 'bedrooms', required: false, description: 'Minimum number of bedrooms' })
  @ApiQuery({ name: 'bathrooms', required: false, description: 'Minimum number of bathrooms' })
  @ApiQuery({ name: 'isAvailable', required: false, description: 'Availability filter' })
  @ApiQuery({ name: 'page', required: false, description: 'Page number' })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page' })
  findAll(@Query() query: ApartmentQueryDto) {
    return this.apartmentsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get apartment by ID' })
  @ApiParam({ name: 'id', description: 'Apartment ID' })
  @ApiResponse({ status: 200, description: 'Apartment retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Apartment not found' })
  findOne(@Param('id') id: string) {
    return this.apartmentsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update apartment by ID' })
  @ApiParam({ name: 'id', description: 'Apartment ID' })
  @ApiResponse({ status: 200, description: 'Apartment updated successfully' })
  @ApiResponse({ status: 404, description: 'Apartment not found' })
  update(@Param('id') id: string, @Body() updateApartmentDto: UpdateApartmentDto) {
    return this.apartmentsService.update(id, updateApartmentDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete apartment by ID' })
  @ApiParam({ name: 'id', description: 'Apartment ID' })
  @ApiResponse({ status: 204, description: 'Apartment deleted successfully' })
  @ApiResponse({ status: 404, description: 'Apartment not found' })
  remove(@Param('id') id: string) {
    return this.apartmentsService.remove(id);
  }
}
