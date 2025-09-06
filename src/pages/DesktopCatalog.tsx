import React, { useState, useEffect, useMemo } from 'react';
import { DeviceProvider } from '../contexts/DeviceProvider';
import { useDeviceType } from '../hooks/useDeviceType';
import { mockProducts, Product } from '../data/mockProducts';
import DesktopProductGrid from '../components/catalog/desktop/DesktopProductGrid';
import DesktopProductComparison from '../components/catalog/desktop/DesktopProductComparison';
import DesktopAdvancedFilters from '../components/catalog/desktop/DesktopAdvancedFilters';
import { Button } from '../components/ui/button';
import { ArrowLeft, Filter, X } from 'lucide-react';

interface FilterState {
  priceRange: [number, number];
  brands: string[];
  categories: string[];
  ratings: number[];
  features: string[];
  search: string;
}

/**
 * DesktopCatalog - Complete desktop e-commerce catalog page
 * 
 * Features:
 * - Multi-column product grid (3-4 columns)
 * - Advanced filtering sidebar
 * - Comprehensive product comparison
 * - Keyboard navigation support
 * - Hover effects and interactions
 * - Bulk operations
 */
interface DesktopCatalogProps {
  onBack?: () => void;
}

const DesktopCatalogContent: React.FC<DesktopCatalogProps> = ({ onBack }) => {
  const device = useDeviceType();
  const [products] = useState<Product[]>(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [comparisonProducts, setComparisonProducts] = useState<Product[]>([]);
  const [showFilters, setShowFilters] = useState(true);
  const [showComparison, setShowComparison] = useState(false);
  const [sortBy, setSortBy] = useState('name-asc');
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    brands: [],
    categories: [],
    ratings: [],
    features: [],
    search: '',
  });

  // Simulate loading state
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Apply filters to products
  const applyFilters = useMemo(() => {
    return (products: Product[], filters: FilterState) => {
      return products.filter(product => {
        // Search filter
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          if (!product.name.toLowerCase().includes(searchLower) &&
              !product.description.toLowerCase().includes(searchLower) &&
              !product.brand.toLowerCase().includes(searchLower)) {
            return false;
          }
        }

        // Price range filter
        if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
          return false;
        }

        // Brand filter
        if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
          return false;
        }

        // Category filter
        if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
          return false;
        }

        // Rating filter
        if (filters.ratings.length > 0 && !filters.ratings.some(rating => product.rating >= rating)) {
          return false;
        }

        // Features filter
        if (filters.features.length > 0 && !filters.features.some(feature => product.features.includes(feature))) {
          return false;
        }

        return true;
      });
    };
  }, []);

  // Update filtered products when filters change
  useEffect(() => {
    const filtered = applyFilters(products, filters);
    setFilteredProducts(filtered);
  }, [products, filters, applyFilters]);

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters: FilterState = {
      priceRange: [0, 1000],
      brands: [],
      categories: [],
      ratings: [],
      features: [],
      search: '',
    };
    setFilters(clearedFilters);
  };

  const handleProductClick = (product: Product) => {
    console.log('Product clicked:', product.name);
    // Navigate to product details
  };

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev; // Already in cart
      }
      return [...prev, product];
    });
  };

  const handleAddToWishlist = (product: Product) => {
    setWishlistItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleAddToComparison = (product: Product) => {
    setComparisonProducts(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.filter(item => item.id !== product.id);
      }
      if (prev.length < 5) {
        return [...prev, product];
      }
      return prev;
    });
  };

  const handleRemoveFromComparison = (productId: string) => {
    setComparisonProducts(prev => prev.filter(item => item.id !== productId));
  };

  const handleClearComparison = () => {
    setComparisonProducts([]);
    setShowComparison(false);
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    if (page === 'cart') {
      // Show cart modal or navigate to cart page
      console.log('Navigate to cart');
    }
  };

  const handleShareComparison = () => {
    console.log('Share comparison');
  };

  const handleExportPDF = () => {
    console.log('Export to PDF');
  };

  const handleSaveComparison = () => {
    console.log('Save comparison');
  };

  const handleEmailComparison = () => {
    console.log('Email comparison');
  };

  // Show comparison view if products are selected
  if (showComparison && comparisonProducts.length > 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              {onBack && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onBack}
                  className="h-8 w-8 p-0"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              )}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Desktop Catalog - Product Comparison
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Optimized for {device.deviceType} • {device.screenWidth}×{device.screenHeight}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-6">
          <DesktopProductComparison
            products={comparisonProducts}
            onRemoveProduct={handleRemoveFromComparison}
            onClearComparison={handleClearComparison}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            onShareComparison={handleShareComparison}
            onExportPDF={handleExportPDF}
            onSaveComparison={handleSaveComparison}
            onEmailComparison={handleEmailComparison}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {onBack && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onBack}
                  className="h-8 w-8 p-0"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              )}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Desktop Catalog
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Optimized for {device.deviceType} • {device.screenWidth}×{device.screenHeight}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Filter toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4 mr-1" />
                {showFilters ? 'Hide' : 'Show'} Filters
              </Button>

              {/* Comparison indicator */}
              {comparisonProducts.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setShowComparison(true)}
                >
                  View Comparison ({comparisonProducts.length})
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-6">
            {/* Filters Sidebar */}
            {showFilters && (
              <div className="flex-shrink-0">
                <DesktopAdvancedFilters
                  products={products}
                  onFiltersChange={handleFiltersChange}
                  onClearFilters={handleClearFilters}
                />
              </div>
            )}

            {/* Product Grid */}
            <div className="flex-1">
              <DesktopProductGrid
                products={filteredProducts}
                loading={loading}
                onProductClick={handleProductClick}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                onAddToComparison={handleAddToComparison}
                comparisonProducts={comparisonProducts}
                maxComparisonItems={5}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DesktopCatalog: React.FC<DesktopCatalogProps> = ({ onBack }) => {
  return (
    <DeviceProvider
      breakpoints={{
        mobile: 768,
        tablet: 1024,
      }}
      enableUserAgentDetection={true}
      enableTouchDetection={true}
    >
      <DesktopCatalogContent onBack={onBack} />
    </DeviceProvider>
  );
};

export default DesktopCatalog;
