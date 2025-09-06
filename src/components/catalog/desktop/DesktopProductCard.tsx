import React from 'react';
import { Product } from '../../../data/mockProducts';
import { Card, CardContent } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Heart, ShoppingCart, Star, Scale, Eye, Info } from 'lucide-react';

interface DesktopProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
  onClick: () => void;
  onAddToCart: (event: React.MouseEvent) => void;
  onAddToWishlist: (event: React.MouseEvent) => void;
  onAddToComparison: (event: React.MouseEvent) => void;
  onKeyDown: (event: React.KeyboardEvent) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  isSelected?: boolean;
  isHovered?: boolean;
  canCompare?: boolean;
  isComparing?: boolean;
}

/**
 * DesktopProductCard - Comprehensive product card optimized for desktop devices
 * 
 * Features:
 * - Comprehensive product information display
 * - Hover effects with additional information
 * - Keyboard navigation support
 * - Grid and list view modes
 * - Product comparison functionality
 * - Enhanced interactions and animations
 */
export const DesktopProductCard: React.FC<DesktopProductCardProps> = ({
  product,
  viewMode,
  onClick,
  onAddToCart,
  onAddToWishlist,
  onAddToComparison,
  onKeyDown,
  onMouseEnter,
  onMouseLeave,
  isSelected = false,
  isHovered = false,
  canCompare = false,
  isComparing = false,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      );
    }

    return stars;
  };

  const cardClasses = `
    w-full cursor-pointer transition-all duration-300 group
    ${isSelected ? 'ring-2 ring-blue-500 shadow-xl' : 'hover:shadow-xl hover:scale-[1.02]'}
    ${isComparing ? 'ring-2 ring-green-500 bg-green-50' : ''}
    ${isHovered ? 'shadow-lg' : ''}
  `;

  return (
    <Card 
      className={cardClasses} 
      onClick={onClick}
      onKeyDown={onKeyDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${product.name}`}
    >
      <CardContent className={`p-6 ${viewMode === 'list' ? 'flex gap-6' : ''}`}>
        {/* Product Image */}
        <div className={`relative ${viewMode === 'list' ? 'flex-shrink-0' : 'mb-4'}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className={`object-cover rounded-lg transition-transform duration-300 ${
              viewMode === 'list' 
                ? 'h-32 w-32' 
                : 'h-48 w-full group-hover:scale-105'
            }`}
            loading="lazy"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.originalPrice && (
              <Badge className="bg-red-500 text-white text-xs">
                Sale
              </Badge>
            )}
            {isComparing && (
              <Badge className="bg-green-500 text-white text-xs">
                Comparing
              </Badge>
            )}
            {product.rating >= 4.5 && (
              <Badge className="bg-yellow-500 text-white text-xs">
                Top Rated
              </Badge>
            )}
          </div>

          {/* Stock overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-medium">Out of Stock</span>
            </div>
          )}

          {/* Hover overlay for grid view */}
          {viewMode === 'grid' && (
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg flex items-center justify-center transition-all duration-300">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Quick view functionality
                  }}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  Quick View
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Product details
                  }}
                >
                  <Info className="h-4 w-4 mr-1" />
                  Details
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className={`flex-1 ${viewMode === 'list' ? 'min-w-0' : ''}`}>
          {/* Product Name */}
          <h3 className="font-semibold text-gray-900 text-lg leading-tight mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>

          {/* Brand */}
          <p className="text-sm text-gray-500 mb-2">{product.brand}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center">
              {renderStars(product.rating)}
            </div>
            <span className="text-sm text-gray-500">
              ({product.reviewCount.toLocaleString()})
            </span>
            {product.rating >= 4.5 && (
              <Badge variant="outline" className="text-xs">
                Excellent
              </Badge>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="font-bold text-xl text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <Badge variant="outline" className="text-xs">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                </Badge>
              </>
            )}
          </div>

          {/* Key Features */}
          <div className="mb-4">
            <div className="text-sm text-gray-600 line-clamp-3">
              {product.features.slice(0, 3).join(' • ')}
            </div>
          </div>

          {/* Specifications (for list view) */}
          {viewMode === 'list' && (
            <div className="mb-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                {Object.entries(product.specifications).slice(0, 4).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-gray-500">{key}:</span>
                    <span className="text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1"
              onClick={onAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
            
            <Button
              size="sm"
              variant="outline"
              className="h-9 w-9 p-0"
              onClick={onAddToWishlist}
              title="Add to wishlist"
            >
              <Heart className="h-4 w-4" />
            </Button>
            
            {canCompare && (
              <Button
                size="sm"
                variant="outline"
                className="h-9 w-9 p-0"
                onClick={onAddToComparison}
                title="Add to comparison"
              >
                <Scale className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Stock Status */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${
                product.inStock ? 'bg-green-500' : 'bg-red-500'
              }`} />
              <span className="text-sm text-gray-500">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
            <Badge variant="outline" className="text-xs">
              {product.category}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DesktopProductCard;
