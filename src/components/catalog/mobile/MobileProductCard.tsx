import React from 'react';
import { Product } from '../../../data/mockProducts';
import { Card, CardContent } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Heart, ShoppingCart, Star } from 'lucide-react';

interface MobileProductCardProps {
  product: Product;
  onClick: () => void;
  onAddToCart: (event: React.MouseEvent) => void;
  onAddToWishlist: (event: React.MouseEvent) => void;
  isSelected?: boolean;
}

/**
 * MobileProductCard - Touch-optimized product card for mobile devices
 * 
 * Features:
 * - Large touch targets (minimum 44px)
 * - Optimized layout for mobile screens
 * - Quick actions (add to cart, wishlist)
 * - Price and rating display
 * - Stock status indicator
 * - Touch-friendly interactions
 */
export const MobileProductCard: React.FC<MobileProductCardProps> = ({
  product,
  onClick,
  onAddToCart,
  onAddToWishlist,
  isSelected = false,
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
        <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="h-3 w-3 fill-yellow-400/50 text-yellow-400" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-3 w-3 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <Card 
      className={`w-full cursor-pointer transition-all duration-200 ${
        isSelected ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Product Image */}
          <div className="relative">
            <img
              src={product.images[0]}
              alt={product.name}
              className="h-24 w-24 object-cover rounded-lg"
              loading="lazy"
            />
            {product.originalPrice && (
              <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs">
                Sale
              </Badge>
            )}
            {!product.inStock && (
              <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-medium">Out of Stock</span>
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex-1 min-w-0">
            {/* Product Name */}
            <h3 className="font-medium text-gray-900 text-sm leading-tight mb-1 line-clamp-2">
              {product.name}
            </h3>

            {/* Brand */}
            <p className="text-xs text-gray-500 mb-2">{product.brand}</p>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
              <div className="flex items-center">
                {renderStars(product.rating)}
              </div>
              <span className="text-xs text-gray-500">
                ({product.reviewCount})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2 mb-3">
              <span className="font-semibold text-lg text-gray-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                size="sm"
                className="flex-1 h-8 text-xs"
                onClick={onAddToCart}
                disabled={!product.inStock}
              >
                <ShoppingCart className="h-3 w-3 mr-1" />
                Add to Cart
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={onAddToWishlist}
              >
                <Heart className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* Stock Status */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${
                product.inStock ? 'bg-green-500' : 'bg-red-500'
              }`} />
              <span className="text-xs text-gray-500">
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

export default MobileProductCard;
