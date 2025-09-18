import { create } from 'zustand';
import type { Product } from '@prodoocter/server/api/routers/product';

export type SortOption = 
  | 'name-asc' 
  | 'name-desc' 
  | 'price-asc' 
  | 'price-desc' 
  | 'stock-asc' 
  | 'stock-desc';

export interface FilterOptions {
  categories: string[];
  priceRange: {
    min: number;
    max: number;
  };
  inStockOnly: boolean;
}

interface ProductsStore {
  // Product data
  allProducts: Product[];
  displayedProducts: Product[];
  
  // Sorting
  currentSort: SortOption;
  
  // Filtering
  currentFilters: FilterOptions;
  
  // Actions
  setAllProducts: (products: Product[]) => void;
  setSortOption: (sort: SortOption) => void;
  setFilters: (filters: Partial<FilterOptions>) => void;
  resetFilters: () => void;
  applyFiltersAndSort: () => void;
}

const defaultFilters: FilterOptions = {
  categories: [],
  priceRange: { min: 0, max: 100000 }, // $0.00 to $1000.00 in cents
  inStockOnly: false,
};

export const useProductsStore = create<ProductsStore>((set, get) => ({
  // Initial state
  allProducts: [],
  displayedProducts: [],
  currentSort: 'name-asc',
  currentFilters: defaultFilters,
  
  // Set all products and apply current filters/sort
  setAllProducts: (products: Product[]) => {
    set({ allProducts: products });
    get().applyFiltersAndSort();
  },
  
  // Update sort option and reapply
  setSortOption: (sort: SortOption) => {
    set({ currentSort: sort });
    get().applyFiltersAndSort();
  },
  
  // Update filters and reapply
  setFilters: (newFilters: Partial<FilterOptions>) => {
    const { currentFilters } = get();
    set({ 
      currentFilters: { 
        ...currentFilters, 
        ...newFilters 
      } 
    });
    get().applyFiltersAndSort();
  },
  
  // Reset filters to defaults
  resetFilters: () => {
    set({ currentFilters: defaultFilters });
    get().applyFiltersAndSort();
  },
  
  // Apply current filters and sorting to all products
  applyFiltersAndSort: () => {
    const { allProducts, currentSort, currentFilters } = get();
    let filtered = [...allProducts];
    
    // Apply filters
    if (currentFilters.categories.length > 0) {
      filtered = filtered.filter(product => 
        currentFilters.categories.includes(product.categoryId)
      );
    }
    
    if (currentFilters.inStockOnly) {
      filtered = filtered.filter(product => product.quantity > 0);
    }
    
    filtered = filtered.filter(product => 
      product.price >= currentFilters.priceRange.min && 
      product.price <= currentFilters.priceRange.max
    );
    
    // Apply sorting
    switch (currentSort) {
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'stock-asc':
        filtered.sort((a, b) => a.quantity - b.quantity);
        break;
      case 'stock-desc':
        filtered.sort((a, b) => b.quantity - a.quantity);
        break;
    }
    
    set({ displayedProducts: filtered });
  },
}));