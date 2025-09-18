"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@prodoocter/components/ui/button";
import { Checkbox } from "@prodoocter/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@prodoocter/components/ui/popover";
import { useProductsStore } from "@prodoocter/lib/products-store";
import { api } from "@prodoocter/trpc/react";
import { X } from "lucide-react";
import type {Category} from "@prodoocter/server/api/routers/product";

export default function FilterPopover() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentFilters, setFilters, resetFilters } = useProductsStore();
  const { data: availableCategories = [] } = api.product.getCategories.useQuery();
  
  const hasActiveFilters = 
    currentFilters.categories.length > 0 || 
    currentFilters.inStockOnly || 
    currentFilters.priceRange.min > 0 || 
    currentFilters.priceRange.max < 100000;

  const updateUrlParams = (newParams: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    
    router.replace(`/?${params.toString()}`);
  };

  const handleInStockChange = (checked: boolean) => {
    setFilters({ inStockOnly: checked });
    updateUrlParams({ 
      inStock: checked ? 'true' : null 
    });
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const updatedCategories = checked
      ? [...currentFilters.categories, categoryId]
      : currentFilters.categories.filter(id => id !== categoryId);
    
    setFilters({ categories: updatedCategories });
    updateUrlParams({
      category: updatedCategories.length > 0 ? updatedCategories.join(',') : null
    });
  };

  const handleResetFilters = () => {
    resetFilters();
    updateUrlParams({
      category: null,
      inStock: null
    });
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          Filter
          {hasActiveFilters && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleResetFilters();
              }}
              className="ml-1 w-4 h-4 rounded-full bg-blue-500 hover:bg-red-500 flex items-center justify-center transition-colors group"
            >
              <span className="w-2 h-2 bg-white rounded-full group-hover:hidden"></span>
              <X className="w-2 h-2 text-white hidden group-hover:block" />
            </button>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72" align="end">
        <div className="space-y-3">
          <div>
            <h4 className="text-sm font-medium mb-2">Categories</h4>
            <div className="space-y-2">
              {availableCategories.map((category: Category) => (
                <div key={category.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category.id}`}
                    checked={currentFilters.categories.includes(category.id)}
                    onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                  />
                  <label
                    htmlFor={`category-${category.id}`}
                    className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {category.name}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium mb-2">Availability</h4>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="in-stock"
                checked={currentFilters.inStockOnly}
                onCheckedChange={handleInStockChange}
              />
              <label
                htmlFor="in-stock"
                className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                In stock only
              </label>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}