import React, { useState, useCallback, useMemo } from 'react';
import { useDeviceType } from '../../../hooks/useDeviceType';
import { searchProducts } from '../../../data/mockProducts';
import { Card, CardContent } from '../../ui/card';
import { Input } from '../../ui/input';
import { Button } from '../../ui/button';
import { Search, X, Mic } from 'lucide-react';

interface MobileProductSearchProps {
  onSearchResults: (results: any[]) => void;
  onSearchChange: (query: string) => void;
  placeholder?: string;
  showVoiceSearch?: boolean;
}

/**
 * MobileProductSearch - Prominent search bar optimized for mobile devices
 * 
 * Features:
 * - Prominently placed at the top
 * - Search suggestions as you type
 * - Search history
 * - Voice search support (if available)
 * - Quick clear functionality
 * - Touch-optimized interface
 */
export const MobileProductSearch: React.FC<MobileProductSearchProps> = ({
  onSearchResults,
  onSearchChange,
  placeholder = "Search products...",
  showVoiceSearch = true,
}) => {
  const device = useDeviceType();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Debounced search function
  const debouncedSearch = useCallback(
    (() => {
      let timeoutId: NodeJS.Timeout;
      return (query: string) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          if (query.trim()) {
            setIsSearching(true);
            const results = searchProducts(query);
            onSearchResults(results);
            setIsSearching(false);
            
            // Add to search history
            setSearchHistory(prev => {
              const newHistory = [query, ...prev.filter(item => item !== query)];
              return newHistory.slice(0, 5); // Keep only last 5 searches
            });
          } else {
            onSearchResults([]);
          }
        }, 300);
      };
    })(),
    [onSearchResults]
  );

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearchChange(value);
    debouncedSearch(value);
    setShowSuggestions(value.length > 0);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const results = searchProducts(searchQuery);
      onSearchResults(results);
      setShowSuggestions(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    onSearchChange('');
    onSearchResults([]);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    onSearchChange(suggestion);
    const results = searchProducts(suggestion);
    onSearchResults(results);
    setShowSuggestions(false);
  };

  const handleVoiceSearch = () => {
    // Voice search implementation would go here
    // For now, just show a placeholder
    console.log('Voice search activated');
  };

  // Generate search suggestions based on query
  const suggestions = useMemo(() => {
    if (!searchQuery.trim()) return searchHistory;
    
    const allSuggestions = [
      'wireless headphones',
      'smart watch',
      'phone charger',
      'gaming mouse',
      'bluetooth speaker',
      'laptop',
      'tablet',
      'camera'
    ];
    
    return allSuggestions
      .filter(suggestion => 
        suggestion.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, 5);
  }, [searchQuery, searchHistory]);

  return (
    <div className="w-full max-w-md mx-auto px-4 mb-6">
      <Card className="w-full">
        <CardContent className="p-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="flex items-center gap-2">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder={placeholder}
                  className="pl-10 pr-10 h-12 text-base"
                />
                
                {/* Clear Button */}
                {searchQuery && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                    onClick={handleClearSearch}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>

              {/* Voice Search Button */}
              {showVoiceSearch && device.supportsTouch() && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-12 w-12 p-0"
                  onClick={handleVoiceSearch}
                >
                  <Mic className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Search Suggestions */}
            {showSuggestions && (suggestions.length > 0 || searchHistory.length > 0) && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                {suggestions.length > 0 && (
                  <div className="p-2">
                    <div className="text-xs text-gray-500 mb-2 px-2">
                      {searchQuery ? 'Suggestions' : 'Recent searches'}
                    </div>
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        type="button"
                        className="w-full text-left px-2 py-2 text-sm hover:bg-gray-100 rounded"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        <Search className="inline h-3 w-3 mr-2 text-gray-400" />
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </form>

          {/* Search Status */}
          {isSearching && (
            <div className="mt-2 text-center">
              <div className="text-sm text-gray-500">Searching...</div>
            </div>
          )}

          {/* Device Info */}
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Optimized for {device.deviceType}</span>
              <span>{device.supportsTouch() ? 'Touch enabled' : 'Mouse/trackpad'}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MobileProductSearch;
