import {
    Controller,
    Get,
    Post,
    Param,
    UseGuards,
    Request,
    ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
    constructor(private ordersService: OrdersService) { }

    @Post()
    @ApiOperation({ summary: 'Place an order from the current cart' })
    @ApiResponse({ status: 201, description: 'Order successfully placed and cart cleared' })
    @ApiResponse({ status: 400, description: 'Cart is empty' })
    createOrder(@Request() req: any) {
        return this.ordersService.createOrder(req.user.id);
    }

    @Get()
    @ApiOperation({ summary: "Get current user's order history" })
    @ApiResponse({ status: 200, description: 'Return list of orders' })
    findAll(@Request() req: any) {
        return this.ordersService.findAll(req.user.id);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get order details by ID' })
    @ApiResponse({ status: 200, description: 'Return order details' })
    @ApiResponse({ status: 404, description: 'Order not found' })
    findOne(
        @Request() req: any,
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.ordersService.findOne(req.user.id, id);
    }
}
