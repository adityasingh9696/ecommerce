import { ProductForm } from "@/components/admin/product-form"
import { getProduct } from "@/actions/products"
import { notFound } from "next/navigation"

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="flex-col">
            <div className="flex-1 space-y-4 pt-6">
                <h1 className="text-3xl font-bold tracking-tight">Edit Product</h1>
                <ProductForm initialData={product} />
            </div>
        </div>
    )
}
