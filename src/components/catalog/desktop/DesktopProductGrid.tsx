import React, { useState, useMemo } from 'react';
import { useDeviceType } from '../../../hooks/useDeviceType';
import { Product } from '../../../data/mockProducts';
import DesktopProductCard from './DesktopProductCard';
import { Card, CardContent } from '../../ui/card';
import { Skeleton } from '../../ui/skeleton';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Grid, List, Filter, RotateCcw, SortAsc, SortDesc } from 'lucide-react';

interface DesktopProductGridProps {
  products: Product[];
  loading?: boolean;
  onProductClick?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
  onAddToComparison?: (product: Product) => void;
  comparisonProducts?: Product[];
  maxComparisonItems?: number;
  sortBy?: string;
  onSortChange?: (sortBy: string) => void;
}

type SortOption = {
  value: string;
  label: string;
  icon?: React.ReactNode;
};

const sortOptions: SortOption[] = [
  { value: 'name-asc', label: 'Name A-Z', icon: <SortAsc className="h-4 w-4" /> },
  { value: 'name-desc', label: 'Name Z-A', icon: <SortDesc className="h-4 w-4" /> },
  { value: 'price-asc', label: 'Price Low to High', icon: <SortAsc className="h-4 w-4" /> },
  { value: 'price-desc', label: 'Price High to Low', icon: <SortDesc className="h-4 w-4" /> },
  { value: 'rating-desc', label: 'Highest Rated', icon: <SortDesc className="h-4 w-4" /> },
  { value: 'newest', label: 'Newest First', icon: <SortDesc className="h-4 w-4" /> },
];

/**
 * DesktopProductGrid - Multi-column product grid optimized for desktop devices
 * 
 * Features:
 * - 3-4 column grid layout for efficient browsing
 * - Advanced sorting options
 * - Comprehensive product information
 * - Hover effects and interactions
 * - Keyboard navigation support
 * - Product comparison functionality
 */
export const DesktopProductGrid: React.FC<DesktopProductGridProps> = ({
  products,
  loading = false,
  onProductClick,
  onAddToCart,
  onAddToWishlist,
  onAddToComparison,
  comparisonProducts = [],
  maxComparisonItems = 5,
  sortBy = 'name-asc',
  onSortChange,
}) => {
  const device = useDeviceType();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [hoveredProduct, setHoveredProduct] = useState<Product | null>(null);

  // Memoize filtered and sorted products for performance
  const processedProducts = useMemo(() => {
    let filtered = products.filter(product => product.inStock);
    
    // Apply sorting
    switch (sortBy) {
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
      case 'rating-desc':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // Assuming newer products have higher IDs
        filtered.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
    }
    
    return filtered;
  }, [products, sortBy]);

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

  const handleKeyDown = (event: React.KeyboardEvent, product: Product) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleProductClick(product);
    }
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-4' : 'grid-cols-1'}`}>
      {Array.from({ length: 12 }).map((_, index) => (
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

  if (processedProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-2">No products found</div>
        <div className="text-gray-400 text-sm">Try adjusting your search or filters</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      {/* Header with controls */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Products ({processedProducts.length})
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Optimized for {device.deviceType} • {device.screenWidth}×{device.screenHeight}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Sort dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => onSortChange?.(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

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

        {/* Device info */}
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            <span>
              {device.screenWidth > device.screenHeight ? 'Landscape' : 'Portrait'} mode
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            <span>Advanced filtering available</span>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-4' : 'grid-cols-1'}`}>
        {processedProducts.map((product) => (
          <DesktopProductCard
            key={product.id}
            product={product}
            viewMode={viewMode}
            onClick={() => handleProductClick(product)}
            onAddToCart={(e) => handleAddToCart(product, e)}
            onAddToWishlist={(e) => handleAddToWishlist(product, e)}
            onAddToComparison={(e) => handleAddToComparison(product, e)}
            onKeyDown={(e) => handleKeyDown(e, product)}
            onMouseEnter={() => setHoveredProduct(product)}
            onMouseLeave={() => setHoveredProduct(null)}
            isSelected={selectedProduct?.id === product.id}
            isHovered={hoveredProduct?.id === product.id}
            canCompare={canAddToComparison(product)}
            isComparing={comparisonProducts.some(p => p.id === product.id)}
          />
        ))}
      </div>

      {/* Load more indicator */}
      <div className="text-center py-8">
        <div className="text-sm text-gray-500">
          Showing {processedProducts.length} products
        </div>
      </div>
    </div>
  );
};

export default DesktopProductGrid;
