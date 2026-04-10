import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FilterProductDto } from './dto/filter-product.dto';

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateProductDto) {
        return this.prisma.product.create({
            data: dto,
        });
    }

    async findAll(filter: FilterProductDto) {
        const where: any = {};

        if (filter.name) {
            where.name = { contains: filter.name };
        }

        if (filter.category) {
            where.category = { equals: filter.category };
        }

        if (filter.minPrice || filter.maxPrice) {
            where.price = {};
            if (filter.minPrice) {
                where.price.gte = parseFloat(filter.minPrice);
            }
            if (filter.maxPrice) {
                where.price.lte = parseFloat(filter.maxPrice);
            }
        }

        return this.prisma.product.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: number) {
        const product = await this.prisma.product.findUnique({
            where: { id },
        });

        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        return product;
    }

    async update(id: number, dto: UpdateProductDto) {
        await this.findOne(id);

        return this.prisma.product.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: number) {
        await this.findOne(id);

        return this.prisma.product.delete({
            where: { id },
        });
    }
}
