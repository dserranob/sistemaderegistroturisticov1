import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { DestinationsService } from './destinations.service';
import { CreateDestinationDto, UpdateDestinationDto } from './dtos/destination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Destinations')
@Controller('destinations')
export class DestinationsController {
  constructor(private destinationsService: DestinationsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear nuevo destino turístico' })
  async create(@Body() createDestinationDto: CreateDestinationDto) {
    return this.destinationsService.create(createDestinationDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los destinos turísticos' })
  async findAll(@Query('includeDeleted') includeDeleted = false) {
    return this.destinationsService.findAll(includeDeleted);
  }

  @Get('by-region/:region')
  @ApiOperation({ summary: 'Listar destinos por región' })
  async findByRegion(@Param('region') region: string) {
    return this.destinationsService.findByRegion(region);
  }

  @Get('by-category/:category')
  @ApiOperation({ summary: 'Listar destinos por categoría' })
  async findByCategory(@Param('category') category: string) {
    return this.destinationsService.findByCategory(category);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener destino por ID' })
  async findOne(@Param('id') id: string) {
    return this.destinationsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar destino turístico' })
  async update(
    @Param('id') id: string,
    @Body() updateDestinationDto: UpdateDestinationDto,
  ) {
    return this.destinationsService.update(id, updateDestinationDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar (soft delete) destino turístico' })
  async softDelete(@Param('id') id: string) {
    return this.destinationsService.softDelete(id);
  }

  @Patch(':id/restore')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Restaurar destino eliminado' })
  async restore(@Param('id') id: string) {
    return this.destinationsService.restore(id);
  }
}
