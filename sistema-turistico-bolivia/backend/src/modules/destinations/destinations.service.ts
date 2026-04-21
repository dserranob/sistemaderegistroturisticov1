import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDestinationDto, UpdateDestinationDto } from '../dtos/destination.dto';
import { Destination } from '../entities/destination.entity';
import { v4 as uuid } from 'uuid';

// Simulación de base de datos en memoria
const destinations: Destination[] = [
  {
    id: uuid(),
    name: 'Salar de Uyuni',
    description: 'El mayor salar del mundo ubicado en Bolivia',
    region: 'Potosí y Oruro',
    latitude: -19.3063,
    longitude: -66.8245,
    mainAttractions: 'Laguna Cejar, Flamingos, Geysers',
    image: 'https://via.placeholder.com/500x300?text=Salar+de+Uyuni',
    estimatedVisitors: 50000,
    category: 'NATURAL',
    isActive: true,
    bestTimeToVisit: 'Diciembre a Marzo',
    entryFee: 50,
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: null,
    providers: [],
  },
];

@Injectable()
export class DestinationsService {
  async create(createDestinationDto: CreateDestinationDto): Promise<Destination> {
    const destination = new Destination();
    Object.assign(destination, createDestinationDto);
    destination.id = uuid();
    destination.createdAt = new Date();
    destination.updatedAt = new Date();
    destination.isActive = true;
    destination.providers = [];

    destinations.push(destination);
    return destination;
  }

  async findAll(includeDeleted = false): Promise<Destination[]> {
    if (includeDeleted) {
      return destinations;
    }
    return destinations.filter((d) => !d.deletedAt);
  }

  async findOne(id: string): Promise<Destination> {
    const destination = destinations.find((d) => d.id === id && !d.deletedAt);
    if (!destination) {
      throw new NotFoundException(`Destino con ID ${id} no encontrado`);
    }
    return destination;
  }

  async findByRegion(region: string): Promise<Destination[]> {
    return destinations.filter((d) => d.region === region && !d.deletedAt);
  }

  async findByCategory(category: string): Promise<Destination[]> {
    return destinations.filter((d) => d.category === category && !d.deletedAt);
  }

  async update(id: string, updateDestinationDto: UpdateDestinationDto): Promise<Destination> {
    const destination = await this.findOne(id);
    Object.assign(destination, updateDestinationDto);
    destination.updatedAt = new Date();
    return destination;
  }

  async softDelete(id: string): Promise<Destination> {
    const destination = await this.findOne(id);
    destination.deletedAt = new Date();
    destination.isActive = false;
    return destination;
  }

  async restore(id: string): Promise<Destination> {
    const destination = destinations.find((d) => d.id === id && d.deletedAt);
    if (!destination) {
      throw new NotFoundException(`Destino con ID ${id} no encontrado para restaurar`);
    }
    destination.deletedAt = null;
    destination.isActive = true;
    return destination;
  }
}
