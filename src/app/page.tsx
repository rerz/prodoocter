import Link from "next/link";

import { HydrateClient, api } from "@prodoocter/trpc/server";
import ProductGrid from "@prodoocter/app/_components/product-grid";
import ProductsStoreInitializer from "@prodoocter/app/_components/products-store-initializer";

export default async function Home() {
	const products = await api.product.getProducts();

	//void api.post.getLatest.prefetch();

	return (
		<HydrateClient>
			<ProductsStoreInitializer products={products} />
			<main className="min-h-screen text-white relative">
				<div className="fixed inset-0 bg-gradient-to-b from-[#2e026d] to-[#15162c] -z-10"></div>
				<div className="container mx-auto px-4 py-4">
                    <ProductGrid products={products}></ProductGrid>
				</div>
			</main>
		</HydrateClient>
	);
}
