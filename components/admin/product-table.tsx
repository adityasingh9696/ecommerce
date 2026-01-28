'use client'

import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Trash } from "lucide-react";
import { deleteProduct } from "@/actions/products";
import Link from "next/link";
import { useTransition } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ProductTable({ products }: { products: any[] }) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this product?")) {
            startTransition(async () => {
                await deleteProduct(id);
            });
        }
    };

    return (
        <div className="border rounded-lg bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Image</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {products.map((product) => (
                        <TableRow key={product.id}>
                            <TableCell>
                                {product.images?.[0] ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={product.images[0]} alt={product.name} className="h-10 w-10 rounded object-cover" />
                                ) : (
                                    <div className="h-10 w-10 bg-gray-200 rounded" />
                                )}
                            </TableCell>
                            <TableCell className="font-medium">{product.name}</TableCell>
                            <TableCell>${product.price}</TableCell>
                            <TableCell>{product.stock}</TableCell>
                            <TableCell className="text-right space-x-2">
                                <Link href={`/admin/products/${product.id}/edit`}>
                                    <Button variant="ghost" size="icon">
                                        <Edit className="h-4 w-4" />
                                    </Button>
                                </Link>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-red-500 hover:text-red-600"
                                    onClick={() => handleDelete(product.id)}
                                    disabled={isPending}
                                >
                                    <Trash className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                    {products.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center h-24 text-gray-500">
                                No products found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    )
}
