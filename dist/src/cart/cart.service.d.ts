import { PrismaService } from '../prisma/prisma.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
export declare class CartService {
    private prisma;
    constructor(prisma: PrismaService);
    getCart(userId: number): Promise<{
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
    addItem(userId: number, dto: AddCartItemDto): Promise<{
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
    updateItem(userId: number, itemId: number, dto: UpdateCartItemDto): Promise<{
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
    removeItem(userId: number, itemId: number): Promise<{
        message: string;
    }>;
}
