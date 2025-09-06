import React, { useState, useEffect } from 'react';
import { DeviceProvider } from '../contexts/DeviceProvider';
import { useDeviceType } from '../hooks/useDeviceType';
import { mockProducts, Product } from '../data/mockProducts';
import MobileProductGrid from '../components/catalog/mobile/MobileProductGrid';
import MobileProductSearch from '../components/catalog/mobile/MobileProductSearch';
import MobileNavigation from '../components/catalog/mobile/MobileNavigation';
import { Button } from '../components/ui/button';
import { ArrowLeft } from 'lucide-react';

/**
 * MobileCatalog - Complete mobile e-commerce catalog page
 * 
 * Features:
 * - Mobile-optimized product browsing
 * - Search functionality
 * - Bottom navigation
 * - Cart management
 * - Device-specific optimizations
 */
interface MobileCatalogContentProps {
  onBack?: () => void;
}

const MobileCatalogContent: React.FC<MobileCatalogContentProps> = ({ onBack }) => {
  const device = useDeviceType();
  const [products] = useState<Product[]>(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);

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

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    console.log('Navigate to:', page);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-md mx-auto">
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
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-900 text-center">
                Mobile Catalog
              </h1>
              <p className="text-sm text-gray-500 text-center mt-1">
                Optimized for {device.deviceType} • {device.screenWidth}×{device.screenHeight}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="pt-4">
        <MobileProductSearch
          onSearchResults={handleSearchResults}
          onSearchChange={handleSearchChange}
          placeholder="Search products..."
          showVoiceSearch={device.supportsTouch()}
        />
      </div>

      {/* Product Grid */}
      <div className="pb-4">
        <MobileProductGrid
          products={filteredProducts}
          loading={loading}
          onProductClick={handleProductClick}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
        />
      </div>

      {/* Bottom Navigation */}
      <MobileNavigation
        cartItemCount={cartItems.length}
        wishlistCount={wishlistItems.length}
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />
    </div>
  );
};

interface MobileCatalogProps {
  onBack?: () => void;
}

const MobileCatalog: React.FC<MobileCatalogProps> = ({ onBack }) => {
  return (
    <DeviceProvider
      breakpoints={{
        mobile: 768,
        tablet: 1024,
      }}
      enableUserAgentDetection={true}
      enableTouchDetection={true}
    >
      <MobileCatalogContent onBack={onBack} />
    </DeviceProvider>
  );
};

export default MobileCatalog;
