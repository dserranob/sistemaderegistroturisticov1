import { Injectable } from '@nestjs/common';
import * as PDFDocument from 'pdfkit';
import { Destination } from '../destinations/entities/destination.entity';
import { Readable } from 'stream';

@Injectable()
export class ReportsService {
  generateDestinationsReport(destinations: Destination[]): Readable {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 50,
    });

    // Encabezado
    doc.fontSize(24).font('Helvetica-Bold').text('🏔️ Reporte de Destinos Turísticos de Bolivia', {
      align: 'center',
    });

    doc.fontSize(12).text(`Generado: ${new Date().toLocaleDateString('es-ES')}`, {
      align: 'center',
    });

    doc.moveDown();
    doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke();
    doc.moveDown();

    // Información general
    doc.fontSize(12).font('Helvetica-Bold').text('Información General');
    doc.fontSize(10).text(`Total de destinos: ${destinations.length}`);

    const categoryCounts = destinations.reduce(
      (acc, d) => {
        acc[d.category] = (acc[d.category] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    doc.text('Destinos por categoría:');
    Object.entries(categoryCounts).forEach(([category, count]) => {
      doc.text(`  • ${category}: ${count}`);
    });

    doc.moveDown();
    doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke();
    doc.moveDown();

    // Listado detallado
    doc.fontSize(12).font('Helvetica-Bold').text('Listado de Destinos');
    doc.moveDown();

    destinations.forEach((destination, index) => {
      doc.fontSize(11).font('Helvetica-Bold').text(`${index + 1}. ${destination.name}`, { underline: true });

      doc.fontSize(10).font('Helvetica');
      doc.text(`Región: ${destination.region}`);
      doc.text(`Descripción: ${destination.description}`);
      doc.text(`Categoría: ${destination.category}`);
      doc.text(`Atracciones principales: ${destination.mainAttractions}`);
      doc.text(`Visitantes estimados: ${destination.estimatedVisitors}`);

      if (destination.bestTimeToVisit) {
        doc.text(`Mejor época para visitar: ${destination.bestTimeToVisit}`);
      }

      if (destination.entryFee) {
        doc.text(`Tarifa de entrada: Bs. ${destination.entryFee}`);
      }

      doc.text(`Estado: ${destination.isActive ? 'Activo' : 'Inactivo'}`);
      doc.moveDown(0.5);

      if (index < destinations.length - 1) {
        doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke('gray');
        doc.moveDown(0.5);
      }
    });

    // Pie de página
    doc.moveDown();
    doc.fontSize(8).text('Este reporte ha sido generado automáticamente por el Sistema de Registro Turístico de Bolivia.', {
      align: 'center',
      color: 'gray',
    });

    return doc;
  }

  generateBookingsReport(bookings: any[]): Readable {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 50,
    });

    // Encabezado
    doc.fontSize(24).font('Helvetica-Bold').text('📅 Reporte de Reservas', {
      align: 'center',
    });

    doc.fontSize(12).text(`Generado: ${new Date().toLocaleDateString('es-ES')}`, {
      align: 'center',
    });

    doc.moveDown();
    doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke();
    doc.moveDown();

    // Estadísticas
    doc.fontSize(12).font('Helvetica-Bold').text('Estadísticas Generales');
    doc.fontSize(10);

    const totalReservations = bookings.length;
    const confirmedBookings = bookings.filter((b) => b.status === 'CONFIRMED').length;
    const totalRevenue = bookings.reduce((sum, b) => sum + (parseFloat(b.totalPrice) || 0), 0);

    doc.text(`Total de reservas: ${totalReservations}`);
    doc.text(`Reservas confirmadas: ${confirmedBookings}`);
    doc.text(`Ingresos totales: Bs. ${totalRevenue.toFixed(2)}`);

    doc.moveDown();
    doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke();
    doc.moveDown();

    // Listado
    doc.fontSize(12).font('Helvetica-Bold').text('Detalle de Reservas');
    doc.moveDown();

    bookings.forEach((booking, index) => {
      doc.fontSize(10).font('Helvetica-Bold').text(`Reserva #${booking.referenceNumber}`);
      doc.fontSize(9).font('Helvetica');
      doc.text(`Fecha de entrada: ${new Date(booking.checkInDate).toLocaleDateString('es-ES')}`);
      doc.text(`Fecha de salida: ${new Date(booking.checkOutDate).toLocaleDateString('es-ES')}`);
      doc.text(`Huéspedes: ${booking.numberOfGuests}`);
      doc.text(`Total: Bs. ${booking.totalPrice}`);
      doc.text(`Estado: ${booking.status}`);
      doc.moveDown(0.3);
    });

    return doc;
  }

  generateStatisticsReport(statistics: any): Readable {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 50,
    });

    // Encabezado
    doc.fontSize(24).font('Helvetica-Bold').text('📊 Reporte de Estadísticas', {
      align: 'center',
    });

    doc.fontSize(12).text(`Generado: ${new Date().toLocaleDateString('es-ES')}`, {
      align: 'center',
    });

    doc.moveDown();
    doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke();
    doc.moveDown();

    // Contenido
    doc.fontSize(12).font('Helvetica-Bold').text('Resumen de Estadísticas');
    doc.fontSize(10).font('Helvetica');

    Object.entries(statistics).forEach(([key, value]) => {
      doc.text(`${key}: ${value}`);
    });

    return doc;
  }
}
