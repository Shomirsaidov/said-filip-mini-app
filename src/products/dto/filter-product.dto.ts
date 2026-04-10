import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumberString } from 'class-validator';

export class FilterProductDto {
    @ApiPropertyOptional({ description: 'Filter by name (partial match)' })
    @IsString()
    @IsOptional()
    name?: string;

    @ApiPropertyOptional({ description: 'Filter by category' })
    @IsString()
    @IsOptional()
    category?: string;

    @ApiPropertyOptional({ description: 'Minimum price' })
    @IsNumberString()
    @IsOptional()
    minPrice?: string;

    @ApiPropertyOptional({ description: 'Maximum price' })
    @IsNumberString()
    @IsOptional()
    maxPrice?: string;
}
