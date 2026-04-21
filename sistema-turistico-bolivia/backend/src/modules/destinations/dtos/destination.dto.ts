import { IsString, IsNumber, IsOptional, IsEnum } from 'class-validator';

export class CreateDestinationDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsString()
  region: string;

  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;

  @IsString()
  mainAttractions: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsOptional()
  @IsNumber()
  estimatedVisitors?: number;

  @IsEnum(['NATURAL', 'CULTURAL', 'ADVENTURE', 'URBAN'])
  category: string;

  @IsOptional()
  @IsString()
  bestTimeToVisit?: string;

  @IsOptional()
  @IsNumber()
  entryFee?: number;
}

export class UpdateDestinationDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  region?: string;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;

  @IsOptional()
  @IsString()
  mainAttractions?: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsOptional()
  @IsNumber()
  estimatedVisitors?: number;

  @IsOptional()
  @IsEnum(['NATURAL', 'CULTURAL', 'ADVENTURE', 'URBAN'])
  category?: string;

  @IsOptional()
  @IsString()
  bestTimeToVisit?: string;

  @IsOptional()
  @IsNumber()
  entryFee?: number;
}
