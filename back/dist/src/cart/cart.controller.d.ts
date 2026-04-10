import { CartService } from './cart.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
export declare class CartController {
    private cartService;
    constructor(cartService: CartService);
    getCart(req: any): Promise<{
        totalPrice: number;
        items: ({
            product: {
                id: number;
                name: string;
                createdAt: Date;
                description: string;
                price: number;
                imageUrl: string | null;
                category: string;
            };
        } & {
            id: number;
            productId: number;
            quantity: number;
            cartId: number;
        })[];
        id: number;
        userId: number;
    }>;
    addItem(req: any, dto: AddCartItemDto): Promise<{
        product: {
            id: number;
            name: string;
            createdAt: Date;
            description: string;
            price: number;
            imageUrl: string | null;
            category: string;
        };
    } & {
        id: number;
        productId: number;
        quantity: number;
        cartId: number;
    }>;
    updateItem(req: any, id: number, dto: UpdateCartItemDto): Promise<{
        product: {
            id: number;
            name: string;
            createdAt: Date;
            description: string;
            price: number;
            imageUrl: string | null;
            category: string;
        };
    } & {
        id: number;
        productId: number;
        quantity: number;
        cartId: number;
    }>;
    removeItem(req: any, id: number): Promise<{
        message: string;
    }>;
}
