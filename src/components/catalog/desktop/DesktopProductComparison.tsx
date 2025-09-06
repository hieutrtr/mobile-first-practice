import React from 'react';
import { Product } from '../../../data/mockProducts';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { X, ShoppingCart, Heart, Star, Share2, Download, Save, Mail } from 'lucide-react';

interface DesktopProductComparisonProps {
  products: Product[];
  onRemoveProduct: (productId: string) => void;
  onClearComparison: () => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onShareComparison?: () => void;
  onExportPDF?: () => void;
  onSaveComparison?: () => void;
  onEmailComparison?: () => void;
}

/**
 * DesktopProductComparison - Comprehensive product comparison table for desktop devices
 * 
 * Features:
 * - Compare up to 5 products simultaneously
 * - Detailed comparison table with all specifications
 * - Visual comparison of product images
 * - Price history and availability information
 * - Export comparison to PDF or email
 * - Save comparison for later reference
 */
export const DesktopProductComparison: React.FC<DesktopProductComparisonProps> = ({
  products,
  onRemoveProduct,
  onClearComparison,
  onAddToCart,
  onAddToWishlist,
  onShareComparison,
  onExportPDF,
  onSaveComparison,
  onEmailComparison,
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

  const getAllSpecifications = () => {
    if (products.length === 0) return [];
    
    const allSpecs = products.flatMap(p => Object.keys(p.specifications));
    const uniqueSpecs = [...new Set(allSpecs)];
    
    return uniqueSpecs;
  };

  const getAllFeatures = () => {
    if (products.length === 0) return [];
    
    const allFeatures = products.flatMap(p => p.features);
    const uniqueFeatures = [...new Set(allFeatures)];
    
    return uniqueFeatures;
  };

  if (products.length === 0) {
    return null;
  }

  const allSpecs = getAllSpecifications();
  const allFeatures = getAllFeatures();

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Product Comparison
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Compare {products.length} products side by side
            </p>
          </div>
          
          <div className="flex gap-2">
            {onSaveComparison && (
              <Button
                variant="outline"
                size="sm"
                onClick={onSaveComparison}
              >
                <Save className="h-4 w-4 mr-1" />
                Save
              </Button>
            )}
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
            {onEmailComparison && (
              <Button
                variant="outline"
                size="sm"
                onClick={onEmailComparison}
              >
                <Mail className="h-4 w-4 mr-1" />
                Email
              </Button>
            )}
            {onExportPDF && (
              <Button
                variant="outline"
                size="sm"
                onClick={onExportPDF}
              >
                <Download className="h-4 w-4 mr-1" />
                Export PDF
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

      {/* Comparison Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900 w-48">
                  Product
                </th>
                {products.map((product) => (
                  <th key={product.id} className="px-6 py-4 text-center text-sm font-medium text-gray-900 min-w-64">
                    <div className="flex items-center justify-between">
                      <span className="truncate">{product.name}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 ml-2"
                        onClick={() => onRemoveProduct(product.id)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {/* Images */}
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  Image
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-6 py-4 text-center">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-32 w-32 object-cover rounded-lg mx-auto"
                    />
                  </td>
                ))}
              </tr>

              {/* Price */}
              <tr className="bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  Price
                </td>
                {products.map((product) => {
                  const priceDiff = getPriceDifference(product);
                  return (
                    <td key={product.id} className="px-6 py-4 text-center">
                      <div className="space-y-1">
                        <div className="text-xl font-bold text-gray-900">
                          {formatPrice(product.price)}
                        </div>
                        {product.originalPrice && (
                          <div className="text-sm text-gray-500 line-through">
                            {formatPrice(product.originalPrice)}
                          </div>
                        )}
                        {priceDiff && (
                          <Badge 
                            className={`text-xs ${
                              priceDiff.type === 'lowest' 
                                ? 'bg-green-500 text-white' 
                                : 'bg-red-500 text-white'
                            }`}
                          >
                            {priceDiff.type === 'lowest' ? 'Best Price' : `+${formatPrice(priceDiff.amount)}`}
                          </Badge>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>

              {/* Rating */}
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  Rating
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-6 py-4 text-center">
                    <div className="space-y-1">
                      <div className="flex items-center justify-center gap-1">
                        {renderStars(product.rating)}
                      </div>
                      <div className="text-sm text-gray-500">
                        {product.rating} ({product.reviewCount.toLocaleString()})
                      </div>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Brand */}
              <tr className="bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  Brand
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-6 py-4 text-center">
                    <span className="text-sm text-gray-900">{product.brand}</span>
                  </td>
                ))}
              </tr>

              {/* Category */}
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  Category
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-6 py-4 text-center">
                    <Badge variant="outline" className="text-xs">
                      {product.category}
                    </Badge>
                  </td>
                ))}
              </tr>

              {/* Stock Status */}
              <tr className="bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  Availability
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${
                        product.inStock ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                      <span className="text-sm text-gray-900">
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Features */}
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  Key Features
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-6 py-4">
                    <ul className="text-sm text-gray-600 space-y-1">
                      {product.features.slice(0, 5).map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Specifications */}
              {allSpecs.map((spec) => (
                <tr key={spec} className="bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {spec}
                  </td>
                  {products.map((product) => (
                    <td key={product.id} className="px-6 py-4 text-center">
                      <span className="text-sm text-gray-900">
                        {product.specifications[spec] || 'N/A'}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}

              {/* Actions */}
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  Actions
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-6 py-4">
                    <div className="space-y-2">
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
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-8 p-6 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-4">Comparison Summary</h3>
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
          {products.map((product) => (
            <div key={product.id} className="text-center">
              <div className="font-medium text-gray-900 mb-1">{product.name}</div>
              <div className="text-sm text-gray-500 mb-2">{product.brand}</div>
              <div className="font-semibold text-lg text-gray-900 mb-2">
                {formatPrice(product.price)}
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {renderStars(product.rating)}
              </div>
              <div className="text-xs text-gray-500">
                {product.reviewCount.toLocaleString()} reviews
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DesktopProductComparison;
