'use server'

import { getDb } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { v4 as uuidv4 } from 'uuid';

export async function getProducts(query?: string, page = 1, limit = 10) {
    try {
        const db = await getDb();
        const skip = (page - 1) * limit;

        let products = db.data.products;

        if (query) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            products = products.filter((p: any) => p.name.toLowerCase().includes(query.toLowerCase()));
        }

        const total = products.length;

        // Sort by createdAt desc
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        products.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        const paginatedProducts = products.slice(skip, skip + limit);

        return {
            products: paginatedProducts,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            totalCount: total
        };
    } catch (error) {
        console.error("Failed to fetch products:", error);
        return { products: [], totalPages: 0, currentPage: 1, totalCount: 0 };
    }
}

export async function getProduct(id: string) {
    try {
        const db = await getDb();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const product = db.data.products.find((p: any) => p.id === id);
        return product || null;
    } catch (error) {
        return null;
    }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createProduct(data: any) {
    try {
        const db = await getDb();

        const newProduct = {
            id: uuidv4(),
            ...data,
            price: parseFloat(data.price),
            stock: parseInt(data.stock),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        db.data.products.push(newProduct);
        await db.write();

        revalidatePath('/admin/products');
        return { success: true };
    } catch (error) {
        console.error(error);
        return { error: "Failed to create product" };
    }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updateProduct(id: string, data: any) {
    try {
        const db = await getDb();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const index = db.data.products.findIndex((p: any) => p.id === id);

        if (index === -1) return { error: "Product not found" };

        db.data.products[index] = {
            ...db.data.products[index],
            ...data,
            price: parseFloat(data.price),
            stock: parseInt(data.stock),
            updatedAt: new Date().toISOString()
        };

        await db.write();

        revalidatePath('/admin/products');
        revalidatePath(`/admin/products/${id}/edit`);
        return { success: true };
    } catch (error) {
        return { error: "Failed to update product" };
    }
}

export async function deleteProduct(id: string) {
    try {
        const db = await getDb();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        db.data.products = db.data.products.filter((p: any) => p.id !== id);
        await db.write();

        revalidatePath('/admin/products');
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        console.error(error);
        return { error: "Failed to delete product" };
    }
}
