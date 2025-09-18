"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@prodoocter/components/ui/breadcrumb";
import { api } from "@prodoocter/trpc/react";

export default function BreadcrumbHeader() {
  const pathname = usePathname();
  const [productName, setProductName] = useState<string | null>(null);
  const [categoryName, setCategoryName] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  
  // Extract product ID from pathname
  const productIdMatch = pathname.match(/^\/product\/(.+)$/);
  const productId = productIdMatch?.[1];

  // Fetch product name if we're on a product page
  const { data: product } = api.product.getProductById.useQuery(
    { id: productId! },
    { enabled: !!productId }
  );

  // Fetch categories for name mapping
  const { data: categories = [] } = api.product.getCategories.useQuery();

  useEffect(() => {
    if (product && categories.length > 0) {
      setProductName(product.name);
      setCategoryId(product.categoryId);
      
      // Find category name from fetched categories
      const category = categories.find(cat => cat.id === product.categoryId);
      setCategoryName(category?.name || `Category ${product.categoryId}`);
    }
  }, [product, categories]);
  
  // Don't show breadcrumbs on home page or cart page
  if (pathname === "/" || pathname === "/cart") {
    return null;
  }

  return (
    <div className="py-2 border-t border-gray-100">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          
          {pathname.startsWith("/product/") && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={`/?category=${categoryId}`}>
                    {categoryName || "Category"}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  {productName || "Product"}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}