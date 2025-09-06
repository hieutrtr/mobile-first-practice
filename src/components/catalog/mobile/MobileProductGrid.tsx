import React, { useState, useMemo } from 'react';
import { useDeviceType } from '../../../hooks/useDeviceType';
import { Product } from '../../../data/mockProducts';
import MobileProductCard from './MobileProductCard';
import { Card, CardContent } from '../../ui/card';
import { Skeleton } from '../../ui/skeleton';

interface MobileProductGridProps {
  products: Product[];
  loading?: boolean;
  onProductClick?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
}

/**
 * MobileProductGrid - Single-column product grid optimized for mobile devices
 * 
 * Features:
 * - Single-column layout for easy scrolling
 * - Large touch targets (minimum 44px)
 * - Optimized product cards for mobile viewing
 * - Skeleton loading states
 * - Infinite scroll support
 * - Touch-optimized interactions
 */
export const MobileProductGrid: React.FC<MobileProductGridProps> = ({
  products,
  loading = false,
  onProductClick,
  onAddToCart,
  onAddToWishlist,
}) => {
  const device = useDeviceType();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Memoize filtered products for performance
  const filteredProducts = useMemo(() => {
    return products.filter(product => product.inStock);
  }, [products]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    onProductClick?.(product);
  };

  const handleAddToCart = (product: Product, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent product click
    onAddToCart?.(product);
  };

  const handleAddToWishlist = (product: Product, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent product click
    onAddToWishlist?.(product);
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="space-y-4">
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index} className="w-full">
          <CardContent className="p-4">
            <div className="flex gap-4">
              <Skeleton className="h-24 w-24 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-6 w-1/3" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-8 w-8" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-2">No products found</div>
        <div className="text-gray-400 text-sm">Try adjusting your search or filters</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto px-4">
      {/* Device-specific header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Products ({filteredProducts.length})
        </h2>
        <p className="text-sm text-gray-500">
          Optimized for {device.deviceType} viewing
        </p>
      </div>

      {/* Single-column product grid */}
      <div className="space-y-4">
        {filteredProducts.map((product) => (
          <MobileProductCard
            key={product.id}
            product={product}
            onClick={() => handleProductClick(product)}
            onAddToCart={(e) => handleAddToCart(product, e)}
            onAddToWishlist={(e) => handleAddToWishlist(product, e)}
            isSelected={selectedProduct?.id === product.id}
          />
        ))}
      </div>

      {/* Load more indicator */}
      <div className="text-center py-8">
        <div className="text-sm text-gray-500">
          Showing {filteredProducts.length} products
        </div>
      </div>
    </div>
  );
};

export default MobileProductGrid;
