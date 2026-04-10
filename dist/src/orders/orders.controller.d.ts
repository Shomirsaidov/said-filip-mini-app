import { OrdersService } from './orders.service';
export declare class OrdersController {
    private ordersService;
    constructor(ordersService: OrdersService);
    createOrder(req: any): Promise<{
        message: string;
        order: {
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
                price: number;
                productId: number;
                quantity: number;
                orderId: number;
            })[];
        } & {
            id: number;
            createdAt: Date;
            userId: number;
            totalPrice: number;
        };
    }>;
    findAll(req: any): Promise<({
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
            price: number;
            productId: number;
            quantity: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        totalPrice: number;
    })[]>;
    findOne(req: any, id: number): Promise<{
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
            price: number;
            productId: number;
            quantity: number;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        totalPrice: number;
    }>;
}
