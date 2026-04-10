import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FilterProductDto } from './dto/filter-product.dto';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateProductDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        category: string;
    }>;
    findAll(filter: FilterProductDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        category: string;
    }[]>;
    findOne(id: number): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        category: string;
    }>;
    update(id: number, dto: UpdateProductDto): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        category: string;
    }>;
    remove(id: number): Promise<{
        id: number;
        name: string;
        createdAt: Date;
        description: string;
        price: number;
        imageUrl: string | null;
        category: string;
    }>;
}
