import { api } from "@prodoocter/trpc/server";
import ProductDetail from "@prodoocter/app/_components/product-detail";
import { notFound } from "next/navigation";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params;
    
    try {
        const product = await api.product.getProductById({ id });
        return <ProductDetail product={product} />;
    } catch (error) {
        notFound();
    }
}

export async function generateMetadata({ params }: ProductPageProps) {
    const { id } = await params;
    
    try {
        const product = await api.product.getProductById({ id });
        return {
            title: `${product.name} - Prodoocter`,
            description: product.description,
        };
    } catch (error) {
        return {
            title: "Product Not Found - Prodoocter",
            description: "The requested product could not be found.",
        };
    }
}