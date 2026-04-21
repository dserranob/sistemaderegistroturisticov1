import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Destination } from '../../destinations/entities/destination.entity';
import { Booking } from '../../bookings/entities/booking.entity';

@Entity('providers')
export class Provider {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'enum', enum: ['HOTEL', 'RESTAURANT', 'TOUR', 'TRANSPORT', 'OTHER'], default: 'OTHER' })
  serviceType: 'HOTEL' | 'RESTAURANT' | 'TOUR' | 'TRANSPORT' | 'OTHER';

  @Column()
  contactEmail: string;

  @Column()
  contactPhone: string;

  @Column()
  address: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  rating: number;

  @Column({ type: 'integer', default: 0 })
  reviewCount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  price: number;

  @Column({ nullable: true })
  website: string;

  @Column({ nullable: true })
  image: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  deletedAt: Date;

  // Relación con Destination
  @ManyToOne(() => Destination, (destination) => destination.providers)
  @JoinColumn({ name: 'destinationId' })
  destination: Destination;

  @Column()
  destinationId: string;

  // Relación con Booking
  @OneToMany(() => Booking, (booking) => booking.provider)
  bookings: Booking[];
}
