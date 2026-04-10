import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateProductDto {
    @ApiProperty({ example: 'iPhone 15' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'The latest iPhone from Apple' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ example: 999.99 })
    @IsNumber()
    @Min(0)
    price: number;

    @ApiPropertyOptional({ example: 'https://example.com/iphone.jpg' })
    @IsString()
    @IsOptional()
    imageUrl?: string;

    @ApiProperty({ example: 'Electronics' })
    @IsString()
    @IsNotEmpty()
    category: string;
}
