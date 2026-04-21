import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Provider } from '../../providers/entities/provider.entity';

@Entity('destinations')
export class Destination {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column()
  region: string;

  @Column({ type: 'decimal', precision: 10, scale: 8 })
  latitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8 })
  longitude: number;

  @Column()
  mainAttractions: string;

  @Column({ nullable: true })
  image: string;

  @Column({ type: 'integer', default: 0 })
  estimatedVisitors: number;

  @Column({ type: 'enum', enum: ['NATURAL', 'CULTURAL', 'ADVENTURE', 'URBAN'], default: 'NATURAL' })
  category: 'NATURAL' | 'CULTURAL' | 'ADVENTURE' | 'URBAN';

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  bestTimeToVisit: string;

  @Column({ nullable: true })
  entryFee: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  deletedAt: Date;

  // Relaciones
  @OneToMany(() => Provider, (provider) => provider.destination)
  providers: Provider[];
}
