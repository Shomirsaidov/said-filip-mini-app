import { PrismaService } from '../prisma/prisma.service';
export declare class OrdersService {
    private prisma;
    constructor(prisma: PrismaService);
    createOrder(userId: number): Promise<{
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
    findAll(userId: number): Promise<({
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
    findOne(userId: number, orderId: number): Promise<{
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
