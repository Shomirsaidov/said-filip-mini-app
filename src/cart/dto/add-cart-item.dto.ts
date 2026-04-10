import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class AddCartItemDto {
    @ApiProperty({ example: 1, description: 'Product ID' })
    @IsInt()
    productId: number;

    @ApiProperty({ example: 1, description: 'Quantity', minimum: 1 })
    @IsInt()
    @Min(1)
    quantity: number;
}
