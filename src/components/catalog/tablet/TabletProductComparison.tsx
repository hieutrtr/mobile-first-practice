import React from 'react';
import { Product } from '../../../data/mockProducts';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { X, ShoppingCart, Heart, Star, Share2 } from 'lucide-react';

interface TabletProductComparisonProps {
  products: Product[];
  onRemoveProduct: (productId: string) => void;
  onClearComparison: () => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onShareComparison?: () => void;
}

/**
 * TabletProductComparison - Side-by-side product comparison for tablet devices
 * 
 * Features:
 * - Side-by-side product display
 * - Key specifications comparison
 * - Price differences highlighting
 * - Easy add to cart functionality
 * - Share and save comparison
 * - Touch and mouse interactions
 */
export const TabletProductComparison: React.FC<TabletProductComparisonProps> = ({
  products,
  onRemoveProduct,
  onClearComparison,
  onAddToCart,
  onAddToWishlist,
  onShareComparison,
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

  const getPriceDifference = (product: Product) => {
    const prices = products.map(p => p.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    
    if (product.price === minPrice) {
      return { type: 'lowest', amount: maxPrice - minPrice };
    } else if (product.price === maxPrice) {
      return { type: 'highest', amount: maxPrice - minPrice };
    }
    return null;
  };

  const getCommonSpecifications = () => {
    if (products.length === 0) return [];
    
    const allSpecs = products.flatMap(p => Object.keys(p.specifications));
    const commonSpecs = allSpecs.filter((spec, index, arr) => 
      arr.indexOf(spec) === index && 
      products.every(p => p.specifications[spec])
    );
    
    return commonSpecs;
  };

  if (products.length === 0) {
    return null;
  }

  const commonSpecs = getCommonSpecifications();

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Product Comparison
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Compare {products.length} products side by side
            </p>
          </div>
          
          <div className="flex gap-2">
            {onShareComparison && (
              <Button
                variant="outline"
                size="sm"
                onClick={onShareComparison}
              >
                <Share2 className="h-4 w-4 mr-1" />
                Share
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={onClearComparison}
            >
              Clear All
            </Button>
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
        {products.map((product) => {
          const priceDiff = getPriceDifference(product);
          
          return (
            <Card key={product.id} className="relative">
              {/* Remove button */}
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2 h-8 w-8 p-0 z-10"
                onClick={() => onRemoveProduct(product.id)}
              >
                <X className="h-4 w-4" />
              </Button>

              <CardHeader className="pb-4">
                {/* Product Image */}
                <div className="relative mb-4">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-48 w-full object-cover rounded-lg"
                  />
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-medium">Out of Stock</span>
                    </div>
                  )}
                </div>

                {/* Product Name */}
                <CardTitle className="text-lg leading-tight line-clamp-2">
                  {product.name}
                </CardTitle>
                
                {/* Brand */}
                <p className="text-sm text-gray-500">{product.brand}</p>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Price */}
                <div className="text-center">
                  <div className="relative">
                    <span className="text-2xl font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through ml-2">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                  
                  {priceDiff && (
                    <Badge 
                      className={`mt-2 ${
                        priceDiff.type === 'lowest' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-red-500 text-white'
                      }`}
                    >
                      {priceDiff.type === 'lowest' ? 'Best Price' : `+${formatPrice(priceDiff.amount)}`}
                    </Badge>
                  )}
                </div>

                {/* Rating */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {renderStars(product.rating)}
                  </div>
                  <p className="text-sm text-gray-500">
                    {product.rating} ({product.reviewCount.toLocaleString()} reviews)
                  </p>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Key Features</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {product.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Specifications */}
                {commonSpecs.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Specifications</h4>
                    <div className="space-y-2">
                      {commonSpecs.slice(0, 4).map((spec) => (
                        <div key={spec} className="text-sm">
                          <span className="font-medium text-gray-700">{spec}:</span>
                          <span className="text-gray-600 ml-1">
                            {product.specifications[spec]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="space-y-2 pt-4 border-t">
                  <Button
                    className="w-full"
                    onClick={() => onAddToCart(product)}
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    Add to Cart
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => onAddToWishlist(product)}
                  >
                    <Heart className="h-4 w-4 mr-1" />
                    Add to Wishlist
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-2">Comparison Summary</h3>
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
          {products.map((product) => (
            <div key={product.id} className="text-center">
              <div className="font-medium text-gray-900">{product.name}</div>
              <div className="text-sm text-gray-500">{product.brand}</div>
              <div className="font-semibold text-lg text-gray-900">
                {formatPrice(product.price)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabletProductComparison;
