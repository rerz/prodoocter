"use client";

import Link from "next/link";
import BreadcrumbHeader from "@prodoocter/components/breadcrumb-header";
import CartPopover from "@prodoocter/components/cart-popover";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main header bar */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900 hover:text-gray-700">
              Prodoocter
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <CartPopover />
          </div>
        </div>
        
        {/* Breadcrumbs */}
        <BreadcrumbHeader />
      </div>
    </header>
  );
}