import React, { useState, useEffect } from 'react';
import { DeviceProvider } from '../contexts/DeviceProvider';
import { useDeviceType } from '../hooks/useDeviceType';
import { mockProducts, Product } from '../data/mockProducts';
import TabletProductGrid from '../components/catalog/tablet/TabletProductGrid';
import TabletProductComparison from '../components/catalog/tablet/TabletProductComparison';
import TabletNavigation from '../components/catalog/tablet/TabletNavigation';
import { Button } from '../components/ui/button';
import { ArrowLeft } from 'lucide-react';

/**
 * TabletCatalog - Complete tablet e-commerce catalog page
 * 
 * Features:
 * - Two-column product grid
 * - Product comparison functionality
 * - Sidebar navigation
 * - Touch and mouse interactions
 * - Orientation-aware layout
 */
interface TabletCatalogProps {
  onBack?: () => void;
}

const TabletCatalogContent: React.FC<TabletCatalogProps> = ({ onBack }) => {
  const device = useDeviceType();
  const [products] = useState<Product[]>(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [comparisonProducts, setComparisonProducts] = useState<Product[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  // Simulate loading state
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSearchResults = (results: Product[]) => {
    setFilteredProducts(results);
  };

  const handleSearchChange = (query: string) => {
    if (!query.trim()) {
      setFilteredProducts(products);
    }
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
      if (prev.length < 3) {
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

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleShareComparison = () => {
    // Implement share functionality
    console.log('Share comparison');
  };

  // Show comparison view if products are selected
  if (showComparison && comparisonProducts.length > 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <TabletNavigation
          cartItemCount={cartItems.length}
          wishlistCount={wishlistItems.length}
          onNavigate={handleNavigate}
          currentPage={currentPage}
          onToggleSidebar={handleToggleSidebar}
          sidebarOpen={sidebarOpen}
        />
        
        <div className="pt-4">
          <TabletProductComparison
            products={comparisonProducts}
            onRemoveProduct={handleRemoveFromComparison}
            onClearComparison={handleClearComparison}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            onShareComparison={handleShareComparison}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TabletNavigation
        cartItemCount={cartItems.length}
        wishlistCount={wishlistItems.length}
        onNavigate={handleNavigate}
        currentPage={currentPage}
        onToggleSidebar={handleToggleSidebar}
        sidebarOpen={sidebarOpen}
      />

      {/* Main Content */}
      <div className="pt-6">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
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
                  Tablet Catalog
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Optimized for {device.deviceType} • {device.screenWidth}×{device.screenHeight}
                </p>
              </div>
            </div>

            {/* Comparison indicator */}
            {comparisonProducts.length > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <Button
                  variant="outline"
                  onClick={() => setShowComparison(true)}
                >
                  View Comparison ({comparisonProducts.length})
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearComparison}
                >
                  Clear
                </Button>
              </div>
            )}
          </div>

          {/* Product Grid */}
          <TabletProductGrid
            products={filteredProducts}
            loading={loading}
            onProductClick={handleProductClick}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            onAddToComparison={handleAddToComparison}
            comparisonProducts={comparisonProducts}
            maxComparisonItems={3}
          />
        </div>
      </div>
    </div>
  );
};

const TabletCatalog: React.FC<TabletCatalogProps> = ({ onBack }) => {
  return (
    <DeviceProvider
      breakpoints={{
        mobile: 768,
        tablet: 1024,
      }}
      enableUserAgentDetection={true}
      enableTouchDetection={true}
    >
      <TabletCatalogContent onBack={onBack} />
    </DeviceProvider>
  );
};

export default TabletCatalog;
