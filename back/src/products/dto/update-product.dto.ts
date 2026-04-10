import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdateProductDto {
    @ApiPropertyOptional({ example: 'iPhone 15 Pro' })
    @IsString()
    @IsOptional()
    name?: string;

    @ApiPropertyOptional({ example: 'Updated description' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ example: 1099.99 })
    @IsNumber()
    @Min(0)
    @IsOptional()
    price?: number;

    @ApiPropertyOptional({ example: 'https://example.com/iphone-new.jpg' })
    @IsString()
    @IsOptional()
    imageUrl?: string;

    @ApiPropertyOptional({ example: 'Smartphones' })
    @IsString()
    @IsOptional()
    category?: string;
}
