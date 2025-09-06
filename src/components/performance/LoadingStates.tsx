import React from 'react';
import { Skeleton } from '../ui/skeleton';
import { Card, CardContent } from '../ui/card';

interface LoadingStatesProps {
  type: 'grid' | 'list' | 'card' | 'table' | 'custom';
  count?: number;
  deviceType?: 'mobile' | 'tablet' | 'desktop';
  className?: string;
}

/**
 * LoadingStates - Comprehensive loading state components
 * 
 * Features:
 * - Device-specific loading skeletons
 * - Multiple loading patterns (grid, list, card, table)
 * - Smooth loading animations
 * - Informative loading messages
 * - Progressive loading indicators
 * - Error state handling
 */
export const LoadingStates: React.FC<LoadingStatesProps> = ({
  type,
  count = 6,
  deviceType = 'desktop',
  className = '',
}) => {
  const getGridCols = () => {
    switch (deviceType) {
      case 'mobile': return 'grid-cols-1';
      case 'tablet': return 'grid-cols-2';
      case 'desktop': return 'grid-cols-4';
      default: return 'grid-cols-1';
    }
  };

  const renderGridSkeleton = () => (
    <div className={`grid gap-6 ${getGridCols()}`}>
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="w-full">
          <CardContent className="p-6">
            <div className="space-y-4">
              <Skeleton className="h-48 w-full rounded-lg" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-6 w-1/3" />
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-8 w-8" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderListSkeleton = () => (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="w-full">
          <CardContent className="p-4">
            <div className="flex gap-4">
              <Skeleton className="h-24 w-24 rounded-lg flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-6 w-1/3" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-8 w-8" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderCardSkeleton = () => (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="space-y-4">
          <Skeleton className="h-48 w-full rounded-lg" />
          <div className="space-y-3">
            <Skeleton className="h-6 w-4/5" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-16" />
            </div>
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderTableSkeleton = () => (
    <div className="w-full">
      <div className="border rounded-lg overflow-hidden">
        {/* Table Header */}
        <div className="bg-gray-50 p-4">
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-4 w-20" />
            ))}
          </div>
        </div>
        
        {/* Table Rows */}
        {Array.from({ length: count }).map((_, rowIndex) => (
          <div key={rowIndex} className="p-4 border-t">
            <div className="grid grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, colIndex) => (
                <Skeleton key={colIndex} className="h-4 w-full" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCustomSkeleton = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
      </div>
      
      {/* Content Grid */}
      <div className={`grid gap-6 ${getGridCols()}`}>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="space-y-3">
            <Skeleton className="h-32 w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-6 w-1/3" />
          </div>
        ))}
      </div>
      
      {/* Footer */}
      <div className="flex justify-center">
        <Skeleton className="h-8 w-32" />
      </div>
    </div>
  );

  const renderSkeleton = () => {
    switch (type) {
      case 'grid':
        return renderGridSkeleton();
      case 'list':
        return renderListSkeleton();
      case 'card':
        return renderCardSkeleton();
      case 'table':
        return renderTableSkeleton();
      case 'custom':
        return renderCustomSkeleton();
      default:
        return renderGridSkeleton();
    }
  };

  return (
    <div className={`animate-pulse ${className}`}>
      {renderSkeleton()}
    </div>
  );
};

// Specialized loading components
export const ProductGridLoading: React.FC<{ deviceType?: 'mobile' | 'tablet' | 'desktop' }> = ({ 
  deviceType = 'desktop' 
}) => (
  <LoadingStates type="grid" count={8} deviceType={deviceType} />
);

export const ProductListLoading: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <LoadingStates type="list" count={count} />
);

export const ProductCardLoading: React.FC = () => (
  <LoadingStates type="card" count={1} />
);

export const ComparisonTableLoading: React.FC<{ productCount?: number }> = ({ 
  productCount = 3 
}) => (
  <LoadingStates type="table" count={productCount} />
);

// Loading message component
export const LoadingMessage: React.FC<{
  message?: string;
  submessage?: string;
  showSpinner?: boolean;
}> = ({ 
  message = "Loading...", 
  submessage,
  showSpinner = true 
}) => (
  <div className="flex flex-col items-center justify-center py-12">
    {showSpinner && (
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
    )}
    <div className="text-lg font-medium text-gray-900 mb-2">{message}</div>
    {submessage && (
      <div className="text-sm text-gray-500">{submessage}</div>
    )}
  </div>
);

export default LoadingStates;
