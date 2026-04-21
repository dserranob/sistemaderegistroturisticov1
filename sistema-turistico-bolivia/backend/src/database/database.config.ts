import { DataSource } from 'typeorm';
import { User } from '../modules/users/entities/user.entity';
import { Destination } from '../modules/destinations/entities/destination.entity';
import { Provider } from '../modules/providers/entities/provider.entity';
import { Booking } from '../modules/bookings/entities/booking.entity';
import { AccessLog } from '../modules/access-logs/entities/access-log.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'bolivia_tourism',
  entities: [User, Destination, Provider, Booking, AccessLog],
  migrations: ['src/database/migrations/*.ts'],
  subscribers: ['src/database/subscribers/*.ts'],
  synchronize: true,
  logging: true,
  dropSchema: false,
});
