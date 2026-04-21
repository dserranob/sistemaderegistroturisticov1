import api from './api';

export interface Statistics {
  totalDestinations: number;
  byCategory: Record<string, number>;
  byRegion: Record<string, number>;
  totalEstimatedVisitors: number;
}

class ReportsService {
  async generateDestinationsReport(): Promise<void> {
    await api.downloadFile('/reports/destinations/pdf', 'destinos-turismo.pdf');
  }

  async generateBookingsReport(): Promise<void> {
    await api.downloadFile('/reports/bookings/pdf', 'reservas.pdf');
  }

  async getStatistics(): Promise<Statistics> {
    return api.get<Statistics>('/reports/statistics');
  }
}

export default new ReportsService();
