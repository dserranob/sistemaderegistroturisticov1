import { IsString, IsNumber, IsOptional, IsDate, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateBookingDto {
  @Type(() => Date)
  @IsDate()
  checkInDate: Date;

  @Type(() => Date)
  @IsDate()
  checkOutDate: Date;

  @IsNumber()
  numberOfGuests: number;

  @IsNumber()
  totalPrice: number;

  @IsOptional()
  @IsString()
  specialRequests?: string;

  @IsString()
  providerId: string;
}

export class UpdateBookingDto {
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  checkInDate?: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  checkOutDate?: Date;

  @IsOptional()
  @IsNumber()
  numberOfGuests?: number;

  @IsOptional()
  @IsNumber()
  totalPrice?: number;

  @IsOptional()
  @IsString()
  specialRequests?: string;

  @IsOptional()
  @IsEnum(['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'])
  status?: string;
}
