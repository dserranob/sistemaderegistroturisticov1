import { IsString, IsEmail, IsNumber, IsOptional, IsEnum } from 'class-validator';

export class CreateProviderDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsEnum(['HOTEL', 'RESTAURANT', 'TOUR', 'TRANSPORT', 'OTHER'])
  serviceType: string;

  @IsEmail()
  contactEmail: string;

  @IsString()
  contactPhone: string;

  @IsString()
  address: string;

  @IsNumber()
  rating: number;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsString()
  website?: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsString()
  destinationId: string;
}

export class UpdateProviderDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(['HOTEL', 'RESTAURANT', 'TOUR', 'TRANSPORT', 'OTHER'])
  serviceType?: string;

  @IsOptional()
  @IsEmail()
  contactEmail?: string;

  @IsOptional()
  @IsString()
  contactPhone?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsNumber()
  rating?: number;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsString()
  website?: string;

  @IsOptional()
  @IsString()
  image?: string;
}
