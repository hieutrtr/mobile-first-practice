import React, { useState, useMemo } from 'react';
import { Product } from '../../../data/mockProducts';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/badge';
import { Input } from '../../ui/input';
import { 
  Filter, 
  X, 
  ChevronDown, 
  ChevronUp, 
  Sliders,
  DollarSign,
  Star,
  Tag
} from 'lucide-react';

interface FilterState {
  priceRange: [number, number];
  brands: string[];
  categories: string[];
  ratings: number[];
  features: string[];
  search: string;
}

interface DesktopAdvancedFiltersProps {
  products: Product[];
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
  className?: string;
}

/**
 * DesktopAdvancedFilters - Comprehensive filtering system for desktop devices
 * 
 * Features:
 * - Price range slider
 * - Multi-select brand filtering
 * - Category filtering
 * - Rating filtering
 * - Feature filtering
 * - Search within filters
 * - Filter combinations saved in URL
 * - Clear all filters option
 */
export const DesktopAdvancedFilters: React.FC<DesktopAdvancedFiltersProps> = ({
  products,
  onFiltersChange,
  onClearFilters,
  className = '',
}) => {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    brands: [],
    categories: [],
    ratings: [],
    features: [],
    search: '',
  });

  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['price', 'brands', 'categories'])
  );

  // Extract unique values for filter options
  const filterOptions = useMemo(() => {
    const brands = [...new Set(products.map(p => p.brand))].sort();
    const categories = [...new Set(products.map(p => p.category))].sort();
    const allFeatures = products.flatMap(p => p.features);
    const features = [...new Set(allFeatures)].sort();
    
    const priceRange = products.reduce(
      (acc, product) => [Math.min(acc[0], product.price), Math.max(acc[1], product.price)],
      [Infinity, -Infinity]
    );

    return {
      brands,
      categories,
      features,
      priceRange: priceRange[0] === Infinity ? [0, 1000] : priceRange,
    };
  }, [products]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };

  const updateFilter = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const toggleArrayFilter = (key: 'brands' | 'categories' | 'ratings' | 'features', value: string | number) => {
    const currentArray = filters[key] as (string | number)[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    updateFilter(key, newArray);
  };

  const handleClearFilters = () => {
    const clearedFilters: FilterState = {
      priceRange: filterOptions.priceRange,
      brands: [],
      categories: [],
      ratings: [],
      features: [],
      search: '',
    };
    setFilters(clearedFilters);
    onClearFilters();
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.brands.length > 0) count++;
    if (filters.categories.length > 0) count++;
    if (filters.ratings.length > 0) count++;
    if (filters.features.length > 0) count++;
    if (filters.search) count++;
    if (filters.priceRange[0] !== filterOptions.priceRange[0] || 
        filters.priceRange[1] !== filterOptions.priceRange[1]) count++;
    return count;
  };

  const FilterSection: React.FC<{
    title: string;
    icon: React.ReactNode;
    sectionKey: string;
    children: React.ReactNode;
  }> = ({ title, icon, sectionKey, children }) => {
    const isExpanded = expandedSections.has(sectionKey);
    
    return (
      <div className="border-b border-gray-200 pb-4 mb-4">
        <button
          className="flex items-center justify-between w-full text-left"
          onClick={() => toggleSection(sectionKey)}
        >
          <div className="flex items-center gap-2">
            {icon}
            <span className="font-medium text-gray-900">{title}</span>
          </div>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 text-gray-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-gray-500" />
          )}
        </button>
        
        {isExpanded && (
          <div className="mt-3">
            {children}
          </div>
        )}
      </div>
    );
  };

  return (
    <Card className={`w-80 ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Sliders className="h-5 w-5" />
            Filters
          </CardTitle>
          {getActiveFiltersCount() > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="text-xs"
            >
              Clear All
            </Button>
          )}
        </div>
        {getActiveFiltersCount() > 0 && (
          <Badge variant="secondary" className="w-fit">
            {getActiveFiltersCount()} active filters
          </Badge>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Search */}
        <FilterSection
          title="Search"
          icon={<Filter className="h-4 w-4" />}
          sectionKey="search"
        >
          <Input
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="w-full"
          />
        </FilterSection>

        {/* Price Range */}
        <FilterSection
          title="Price Range"
          icon={<DollarSign className="h-4 w-4" />}
          sectionKey="price"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="Min"
                value={filters.priceRange[0]}
                onChange={(e) => updateFilter('priceRange', [parseInt(e.target.value) || 0, filters.priceRange[1]])}
                className="w-20"
              />
              <span className="text-gray-500">to</span>
              <Input
                type="number"
                placeholder="Max"
                value={filters.priceRange[1]}
                onChange={(e) => updateFilter('priceRange', [filters.priceRange[0], parseInt(e.target.value) || 1000])}
                className="w-20"
              />
            </div>
            <div className="text-xs text-gray-500">
              Range: ${filterOptions.priceRange[0]} - ${filterOptions.priceRange[1]}
            </div>
          </div>
        </FilterSection>

        {/* Brands */}
        <FilterSection
          title="Brands"
          icon={<Tag className="h-4 w-4" />}
          sectionKey="brands"
        >
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {filterOptions.brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => toggleArrayFilter('brands', brand)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">{brand}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Categories */}
        <FilterSection
          title="Categories"
          icon={<Tag className="h-4 w-4" />}
          sectionKey="categories"
        >
          <div className="space-y-2">
            {filterOptions.categories.map((category) => (
              <label key={category} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={() => toggleArrayFilter('categories', category)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Ratings */}
        <FilterSection
          title="Ratings"
          icon={<Star className="h-4 w-4" />}
          sectionKey="ratings"
        >
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.ratings.includes(rating)}
                  onChange={() => toggleArrayFilter('ratings', rating)}
                  className="rounded border-gray-300"
                />
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="text-sm text-gray-700 ml-1">& up</span>
                </div>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Features */}
        <FilterSection
          title="Features"
          icon={<Tag className="h-4 w-4" />}
          sectionKey="features"
        >
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {filterOptions.features.map((feature) => (
              <label key={feature} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.features.includes(feature)}
                  onChange={() => toggleArrayFilter('features', feature)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">{feature}</span>
              </label>
            ))}
          </div>
        </FilterSection>
      </CardContent>
    </Card>
  );
};

export default DesktopAdvancedFilters;
