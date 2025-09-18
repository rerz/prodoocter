"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Card } from "@prodoocter/components/ui/card";
import { Button } from "@prodoocter/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@prodoocter/components/ui/dropdown-menu";
import FilterPopover from "@prodoocter/components/filter-popover";
import { useProductsStore, type SortOption } from "@prodoocter/lib/products-store";

export default function ProductsHeader() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { displayedProducts, allProducts, currentSort, currentFilters, setSortOption } = useProductsStore();
  
  const hasActiveFilters = 
    currentFilters.categories.length > 0 || 
    currentFilters.inStockOnly || 
    currentFilters.priceRange.min > 0 || 
    currentFilters.priceRange.max < 100000;

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'name-asc', label: 'Name (A-Z)' },
    { value: 'name-desc', label: 'Name (Z-A)' },
    { value: 'price-asc', label: 'Price (Low to High)' },
    { value: 'price-desc', label: 'Price (High to Low)' },
    { value: 'stock-asc', label: 'Stock (Low to High)' },
    { value: 'stock-desc', label: 'Stock (High to Low)' },
  ];

  const getCurrentSortLabel = () => {
    return sortOptions.find(option => option.value === currentSort)?.label || 'Sort';
  };

  const handleSortChange = (sortOption: SortOption) => {
    // Update the store
    setSortOption(sortOption);
    
    // Update URL parameters
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', sortOption);
    router.replace(`/?${params.toString()}`);
  };

  return (
    <Card className="sticky top-20 z-40 bg-gray-50/95 backdrop-blur-sm border border-gray-200/50 shadow-lg mb-4">
      <div className="px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <p className="text-sm text-muted-foreground">
              Showing {displayedProducts.length} of {allProducts.length} products
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <FilterPopover />
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  Sort: {getCurrentSortLabel()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {sortOptions.map((option) => (
                  <DropdownMenuItem
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    className={currentSort === option.value ? "bg-muted" : ""}
                  >
                    {option.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </Card>
  );
}