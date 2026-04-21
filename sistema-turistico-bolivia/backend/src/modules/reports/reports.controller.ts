import { Controller, Get, Res, UseGuards, Param } from '@nestjs/common';
import { Response } from 'express';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ReportsService } from './reports.service';
import { DestinationsService } from '../destinations/destinations.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Reports')
@Controller('reports')
export class ReportsController {
  constructor(
    private reportsService: ReportsService,
    private destinationsService: DestinationsService,
  ) {}

  @Get('destinations/pdf')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Generar reporte PDF de destinos' })
  async generateDestinationsReport(@Res() res: Response) {
    try {
      const destinations = await this.destinationsService.findAll();
      const pdfStream = this.reportsService.generateDestinationsReport(destinations);

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename=destinos-turismo.pdf');

      pdfStream.pipe(res);
    } catch (error) {
      res.status(500).json({ error: 'Error generando reporte PDF' });
    }
  }

  @Get('bookings/pdf')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Generar reporte PDF de reservas' })
  async generateBookingsReport(@Res() res: Response) {
    try {
      // Datos de prueba
      const bookings = [
        {
          referenceNumber: 'BKG001',
          checkInDate: new Date(),
          checkOutDate: new Date(Date.now() + 86400000),
          numberOfGuests: 2,
          totalPrice: '250.00',
          status: 'CONFIRMED',
        },
      ];

      const pdfStream = this.reportsService.generateBookingsReport(bookings);

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename=reservas.pdf');

      pdfStream.pipe(res);
    } catch (error) {
      res.status(500).json({ error: 'Error generando reporte PDF' });
    }
  }

  @Get('statistics')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener estadísticas' })
  async getStatistics() {
    const destinations = await this.destinationsService.findAll();

    const stats = {
      totalDestinations: destinations.length,
      byCategory: destinations.reduce(
        (acc, d) => {
          acc[d.category] = (acc[d.category] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>,
      ),
      byRegion: destinations.reduce(
        (acc, d) => {
          acc[d.region] = (acc[d.region] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>,
      ),
      totalEstimatedVisitors: destinations.reduce((sum, d) => sum + d.estimatedVisitors, 0),
    };

    return stats;
  }
}
