import api from './api';

export interface Destination {
  id: string;
  name: string;
  description: string;
  region: string;
  latitude: number;
  longitude: number;
  mainAttractions: string;
  image?: string;
  estimatedVisitors: number;
  category: 'NATURAL' | 'CULTURAL' | 'ADVENTURE' | 'URBAN';
  isActive: boolean;
  bestTimeToVisit?: string;
  entryFee?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDestinationRequest {
  name: string;
  description: string;
  region: string;
  latitude: number;
  longitude: number;
  mainAttractions: string;
  image?: string;
  estimatedVisitors?: number;
  category: string;
  bestTimeToVisit?: string;
  entryFee?: number;
}

class DestinationsService {
  async getAll(): Promise<Destination[]> {
    return api.get<Destination[]>('/destinations');
  }

  async getById(id: string): Promise<Destination> {
    return api.get<Destination>(`/destinations/${id}`);
  }

  async getByRegion(region: string): Promise<Destination[]> {
    return api.get<Destination[]>(`/destinations/by-region/${region}`);
  }

  async getByCategory(category: string): Promise<Destination[]> {
    return api.get<Destination[]>(`/destinations/by-category/${category}`);
  }

  async create(data: CreateDestinationRequest): Promise<Destination> {
    return api.post<Destination>('/destinations', data);
  }

  async update(id: string, data: Partial<CreateDestinationRequest>): Promise<Destination> {
    return api.patch<Destination>(`/destinations/${id}`, data);
  }

  async delete(id: string): Promise<any> {
    return api.delete(`/destinations/${id}`);
  }

  async restore(id: string): Promise<Destination> {
    return api.patch<Destination>(`/destinations/${id}/restore`, {});
  }
}

export default new DestinationsService();
