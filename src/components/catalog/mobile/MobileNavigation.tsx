import React from 'react';
import { useDeviceType } from '../../../hooks/useDeviceType';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { 
  Home, 
  Search, 
  ShoppingCart, 
  User, 
  Menu,
  Heart
} from 'lucide-react';

interface MobileNavigationProps {
  cartItemCount?: number;
  wishlistCount?: number;
  onNavigate: (page: string) => void;
  currentPage?: string;
}

/**
 * MobileNavigation - Bottom navigation bar optimized for mobile devices
 * 
 * Features:
 * - Bottom navigation bar (iOS/Android style)
 * - Large touch targets (minimum 44px)
 * - Badge indicators for cart and wishlist
 * - Active state indicators
 * - Touch-optimized interactions
 * - Device-specific styling
 */
export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  cartItemCount = 0,
  wishlistCount = 0,
  onNavigate,
  currentPage = 'home',
}) => {
  const device = useDeviceType();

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

  const handleNavigation = (pageId: string) => {
    onNavigate(pageId);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-around py-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                className={`flex flex-col items-center gap-1 h-16 w-16 p-2 ${
                  isActive 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => handleNavigation(item.id)}
              >
                <div className="relative">
                  <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-600'}`} />
                  
                  {/* Badge */}
                  {item.badge && (
                    <Badge 
                      className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs bg-red-500 text-white border-0"
                    >
                      {item.badge > 99 ? '99+' : item.badge}
                    </Badge>
                  )}
                </div>
                
                <span className={`text-xs font-medium ${
                  isActive ? 'text-blue-600' : 'text-gray-600'
                }`}>
                  {item.label}
                </span>
              </Button>
            );
          })}
        </div>
        
        {/* Device-specific indicator */}
        <div className="px-4 pb-2">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>Mobile Navigation</span>
            <span>{device.screenWidth}px</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileNavigation;
