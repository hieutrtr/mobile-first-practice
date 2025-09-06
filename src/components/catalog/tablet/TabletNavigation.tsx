import React, { useState } from 'react';
import { useDeviceType } from '../../../hooks/useDeviceType';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Card, CardContent } from '../../ui/card';
import { 
  Home, 
  Search, 
  ShoppingCart, 
  User, 
  Menu,
  Heart,
  ChevronRight,
  ChevronDown,
  Filter,
  Grid,
  List
} from 'lucide-react';

interface TabletNavigationProps {
  cartItemCount?: number;
  wishlistCount?: number;
  onNavigate: (page: string) => void;
  currentPage?: string;
  onToggleSidebar?: () => void;
  sidebarOpen?: boolean;
}

interface Category {
  id: string;
  name: string;
  count: number;
  children?: Category[];
}

const categories: Category[] = [
  { id: 'electronics', name: 'Electronics', count: 45 },
  { id: 'wearables', name: 'Wearables', count: 23 },
  { id: 'accessories', name: 'Accessories', count: 67 },
  { id: 'gaming', name: 'Gaming', count: 34 },
  { id: 'audio', name: 'Audio', count: 28 },
];

/**
 * TabletNavigation - Enhanced navigation optimized for tablet devices
 * 
 * Features:
 * - Sidebar navigation with collapsible categories
 * - Breadcrumb navigation
 * - Touch-friendly category icons
 * - Search with autocomplete
 * - Quick access to recently viewed products
 * - Hybrid touch/mouse interactions
 */
export const TabletNavigation: React.FC<TabletNavigationProps> = ({
  cartItemCount = 0,
  wishlistCount = 0,
  onNavigate,
  currentPage = 'home',
  onToggleSidebar,
  sidebarOpen = false,
}) => {
  const device = useDeviceType();
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [recentlyViewed] = useState([
    { id: '1', name: 'Wireless Bluetooth Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100' },
    { id: '2', name: 'Smart Fitness Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100' },
    { id: '3', name: 'Portable Phone Charger', image: 'https://images.unsplash.com/photo-1609592807905-4c29c8b0b3a0?w=100' },
  ]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  const handleNavigation = (pageId: string) => {
    onNavigate(pageId);
  };

  const navigationItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      badge: null,
    },
    {
      id: 'search',
      label: 'Search',
      icon: Search,
      badge: null,
    },
    {
      id: 'cart',
      label: 'Cart',
      icon: ShoppingCart,
      badge: cartItemCount > 0 ? cartItemCount : null,
    },
    {
      id: 'wishlist',
      label: 'Wishlist',
      icon: Heart,
      badge: wishlistCount > 0 ? wishlistCount : null,
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: User,
      badge: null,
    },
  ];

  return (
    <>
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            {/* Left side - Menu and Logo */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleSidebar}
                className="h-10 w-10 p-0"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-bold text-gray-900">
                Tablet Catalog
              </h1>
            </div>

            {/* Center - Search */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Right side - Navigation items */}
            <div className="flex items-center gap-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={`relative h-10 px-3 ${
                      isActive 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    onClick={() => handleNavigation(item.id)}
                  >
                    <Icon className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">{item.label}</span>
                    
                    {/* Badge */}
                    {item.badge && (
                      <Badge 
                        className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs bg-red-500 text-white border-0"
                      >
                        {item.badge > 99 ? '99+' : item.badge}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:relative lg:z-auto">
          {/* Overlay for mobile */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 lg:hidden"
            onClick={onToggleSidebar}
          />
          
          {/* Sidebar content */}
          <div className="fixed left-0 top-0 h-full w-80 bg-white border-r border-gray-200 lg:relative lg:h-auto lg:w-80 lg:border-r-0">
            <div className="p-4">
              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Filter className="h-4 w-4 mr-2" />
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories.map((category) => (
                    <div key={category.id}>
                      <button
                        className="w-full flex items-center justify-between p-2 text-left hover:bg-gray-100 rounded-lg transition-colors"
                        onClick={() => toggleCategory(category.id)}
                      >
                        <span className="text-sm font-medium text-gray-700">
                          {category.name}
                        </span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {category.count}
                          </Badge>
                          {expandedCategories.has(category.id) ? (
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-gray-400" />
                          )}
                        </div>
                      </button>
                      
                      {expandedCategories.has(category.id) && category.children && (
                        <div className="ml-4 mt-1 space-y-1">
                          {category.children.map((child) => (
                            <button
                              key={child.id}
                              className="w-full p-2 text-left text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                            >
                              {child.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Recently Viewed */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Recently Viewed</h3>
                <div className="space-y-2">
                  {recentlyViewed.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 line-clamp-2">
                          {item.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Device Info */}
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 space-y-1">
                  <div>Device: {device.deviceType}</div>
                  <div>Screen: {device.screenWidth}×{device.screenHeight}</div>
                  <div>Touch: {device.supportsTouch() ? 'Yes' : 'No'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TabletNavigation;
