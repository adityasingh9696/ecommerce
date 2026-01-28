import { ProductForm } from "@/components/admin/product-form"

export default function CreateProductPage() {
    return (
        <div className="flex-col">
            <div className="flex-1 space-y-4 pt-6">
                <h1 className="text-3xl font-bold tracking-tight">Create Product</h1>
                <ProductForm />
            </div>
        </div>
    )
}
