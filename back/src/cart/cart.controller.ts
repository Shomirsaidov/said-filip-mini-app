import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Body,
    Param,
    UseGuards,
    Request,
    ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CartService } from './cart.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Cart')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
    constructor(private cartService: CartService) { }

    @Get()
    @ApiOperation({ summary: 'Get current user cart' })
    @ApiResponse({ status: 200, description: 'Return cart with items' })
    getCart(@Request() req: any) {
        return this.cartService.getCart(req.user.id);
    }

    @Post('items')
    @ApiOperation({ summary: 'Add a product to cart' })
    @ApiResponse({ status: 201, description: 'Item added to cart' })
    addItem(@Request() req: any, @Body() dto: AddCartItemDto) {
        return this.cartService.addItem(req.user.id, dto);
    }

    @Patch('items/:id')
    @ApiOperation({ summary: 'Update cart item quantity' })
    @ApiResponse({ status: 200, description: 'Quantity updated' })
    updateItem(
        @Request() req: any,
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateCartItemDto,
    ) {
        return this.cartService.updateItem(req.user.id, id, dto);
    }

    @Delete('items/:id')
    @ApiOperation({ summary: 'Remove item from cart' })
    @ApiResponse({ status: 200, description: 'Item removed' })
    removeItem(
        @Request() req: any,
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.cartService.removeItem(req.user.id, id);
    }
}
