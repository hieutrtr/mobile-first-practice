import React, { useState, useMemo } from 'react';
import { useDeviceType } from '../../../hooks/useDeviceType';
import { Product } from '../../../data/mockProducts';
import TabletProductCard from './TabletProductCard';
import { Card, CardContent } from '../../ui/card';
import { Skeleton } from '../../ui/skeleton';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Grid, List, Filter, RotateCcw } from 'lucide-react';

interface TabletProductGridProps {
  products: Product[];
  loading?: boolean;
  onProductClick?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
  onAddToComparison?: (product: Product) => void;
  comparisonProducts?: Product[];
  maxComparisonItems?: number;
}

/**
 * TabletProductGrid - Two-column product grid optimized for tablet devices
 * 
 * Features:
 * - Two-column layout for efficient browsing
 * - Touch and hover interactions
 * - Product comparison functionality
 * - Orientation-aware layout
 * - Enhanced product information display
 * - Quick actions (wishlist, compare, add to cart)
 */
export const TabletProductGrid: React.FC<TabletProductGridProps> = ({
  products,
  loading = false,
  onProductClick,
  onAddToCart,
  onAddToWishlist,
  onAddToComparison,
  comparisonProducts = [],
  maxComparisonItems = 3,
}) => {
  const device = useDeviceType();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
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
    event.stopPropagation();
    onAddToCart?.(product);
  };

  const handleAddToWishlist = (product: Product, event: React.MouseEvent) => {
    event.stopPropagation();
    onAddToWishlist?.(product);
  };

  const handleAddToComparison = (product: Product, event: React.MouseEvent) => {
    event.stopPropagation();
    if (comparisonProducts.length < maxComparisonItems) {
      onAddToComparison?.(product);
    }
  };

  const canAddToComparison = (product: Product) => {
    return comparisonProducts.length < maxComparisonItems && 
           !comparisonProducts.some(p => p.id === product.id);
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-2' : 'grid-cols-1'}`}>
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index} className="w-full">
          <CardContent className="p-6">
            <div className={`flex gap-4 ${viewMode === 'list' ? 'flex-row' : 'flex-col'}`}>
              <Skeleton className={`${viewMode === 'list' ? 'h-32 w-32' : 'h-48 w-full'} rounded-lg`} />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-6 w-1/3" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-8 w-8" />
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
    <div className="w-full max-w-6xl mx-auto px-4">
      {/* Header with controls */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Products ({filteredProducts.length})
            </h2>
            <p className="text-sm text-gray-500">
              Optimized for {device.deviceType} • {device.screenWidth}×{device.screenHeight}
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            {/* View mode toggle */}
            <div className="flex border border-gray-200 rounded-lg">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Comparison indicator */}
            {comparisonProducts.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {comparisonProducts.length}/{maxComparisonItems} comparing
              </Badge>
            )}
          </div>
        </div>

        {/* Orientation indicator */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <RotateCcw className="h-4 w-4" />
          <span>
            {device.screenWidth > device.screenHeight ? 'Landscape' : 'Portrait'} mode
          </span>
        </div>
      </div>

      {/* Product grid */}
      <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {filteredProducts.map((product) => (
          <TabletProductCard
            key={product.id}
            product={product}
            viewMode={viewMode}
            onClick={() => handleProductClick(product)}
            onAddToCart={(e) => handleAddToCart(product, e)}
            onAddToWishlist={(e) => handleAddToWishlist(product, e)}
            onAddToComparison={(e) => handleAddToComparison(product, e)}
            isSelected={selectedProduct?.id === product.id}
            canCompare={canAddToComparison(product)}
            isComparing={comparisonProducts.some(p => p.id === product.id)}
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

export default TabletProductGrid;
