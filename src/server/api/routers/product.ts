import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "@prodoocter/server/api/trpc";


export interface Category {
    id: string,
    name: string,
}

const CATEGORIES: Array<Category> = [
    { id: "0", name: "Things" },
    { id: "1", name: "Stuffs" },
    { id: "2", name: "Cannabis" }
];

export interface Product {
    id: string,
    name: string,
    price: number,
    categoryId: string,
    quantity: number,
    thumbnailUrl: string,
    imageUrl: string,
    highResImageUrl: string,
    description: string,
}

function generateRandomHash(): string {
    return Math.random().toString(36).substring(2, 15);
}

function generateRandomProductName(): string {
    const adjectives = ["Premium", "Deluxe", "Essential", "Professional", "Smart", "Advanced", "Portable", "Wireless", "Ultra", "Compact"];
    const nouns = ["Device", "Tool", "Gadget", "Solution", "System", "Kit", "Set", "Collection", "Bundle", "Product"];
    
    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    
    return `${adjective} ${noun}`;
}

function generateRandomDescription(): string {
    const features = [
        "high-quality materials",
        "innovative design",
        "user-friendly interface",
        "energy-efficient operation",
        "durable construction",
        "advanced technology",
        "ergonomic design",
        "versatile functionality"
    ];
    
    const benefits = [
        "enhance productivity",
        "improve efficiency",
        "save time and effort",
        "provide reliable performance",
        "deliver exceptional results",
        "offer peace of mind",
        "simplify your workflow",
        "exceed expectations"
    ];
    
    const feature = features[Math.floor(Math.random() * features.length)];
    const benefit = benefits[Math.floor(Math.random() * benefits.length)];
    
    return `This product features ${feature} and is designed to ${benefit}. Perfect for both professional and personal use, it combines reliability with modern aesthetics to meet your needs.`;
}

function generateMockProducts(n: number): Product[] {
    const products: Product[] = [];
    let productCounter = 1;
    
    CATEGORIES.forEach(category => {
        for (let i = 0; i < n; i++) {
            const hash = generateRandomHash();
            
            // Ensure at least 2 products per category are out of stock
            let quantity: number;
            if (i < 2) {
                quantity = 0; // First 2 products in each category are out of stock
            } else {
                // Remaining products have random stock between 1-100, with some chance of being out of stock
                quantity = Math.random() < 0.15 ? 0 : Math.floor(Math.random() * 100) + 1;
            }
            
            const product: Product = {
                id: productCounter.toString(),
                name: generateRandomProductName(),
                price: Math.floor(Math.random() * 50000) + 1000, // Prices in cents: $10.00 to $500.00
                categoryId: category.id,
                quantity: quantity,
                thumbnailUrl: `https://dummyjson.com/icon/${hash}/50/?type=png`,
                imageUrl: `https://dummyjson.com/icon/${hash}/200/?type=png`,
                highResImageUrl: `https://dummyjson.com/icon/${hash}/500/?type=png`,
                description: generateRandomDescription()
            };
            products.push(product);
            productCounter++;
        }
    });
    
    return products;
}

// Export for use in instrumentation
export { generateMockProducts };

// Helper function to get pre-generated products
function getGlobalProducts(): Product[] {
    if (global.globalProducts) {
        return global.globalProducts;
    }
    // Fallback if products aren't generated yet
    console.warn('Global products not initialized, generating new ones...');
    return generateMockProducts(5);
}

export const productRouter = createTRPCRouter({
	getMockProducts: publicProcedure
		.input(z.object({ n: z.number().min(1).max(100) }))
		.query(({ input }) => {
			return generateMockProducts(input.n);
		}),
    
    getProducts: publicProcedure
        .query(() => {
            return getGlobalProducts();
        }),

    getProductById: publicProcedure
        .input(z.object({ id: z.string() }))
        .query(({ input }) => {
            const products = getGlobalProducts();
            const product = products.find(p => p.id === input.id);
            if (!product) {
                throw new Error(`Product with id ${input.id} not found`);
            }
            return product;
        }),

    checkout: publicProcedure
        .input(z.array(z.object({
            productId: z.string(),
            quantity: z.number().min(1)
        })))
        .mutation(({ input }) => {
            const products = getGlobalProducts();
            
            // Validate all items have sufficient stock first
            for (const item of input) {
                const product = products.find(p => p.id === item.productId);
                if (!product) {
                    throw new Error(`Product with id ${item.productId} not found`);
                }
                if (product.quantity < item.quantity) {
                    throw new Error(`Insufficient stock for ${product.name}. Available: ${product.quantity}, Requested: ${item.quantity}`);
                }
            }
            
            // Update stock quantities
            for (const item of input) {
                const product = products.find(p => p.id === item.productId);
                if (product) {
                    product.quantity -= item.quantity;
                }
            }
            
            return { success: true, message: 'Checkout completed successfully' };
        }),

    getCategories: publicProcedure
        .query(() => {
            return CATEGORIES;
        }),
});
