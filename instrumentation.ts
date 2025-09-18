import { generateMockProducts } from "@prodoocter/server/api/routers/product";

declare global {
  var globalProducts: ReturnType<typeof generateMockProducts> | undefined;
}

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    console.log('🚀 Initializing products on startup...');
    
    // Generate 10 products per category on startup
    global.globalProducts = generateMockProducts(10);
    
    console.log(`✅ Generated ${global.globalProducts.length} products successfully`);
  }
}