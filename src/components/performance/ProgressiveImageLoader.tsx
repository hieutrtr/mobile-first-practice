import React, { useState, useRef, useEffect } from 'react';
import { Skeleton } from '../ui/skeleton';

interface ProgressiveImageLoaderProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  onLoad?: () => void;
  onError?: () => void;
  priority?: boolean;
  sizes?: string;
}

/**
 * ProgressiveImageLoader - Optimized image loading with progressive enhancement
 * 
 * Features:
 * - Progressive image loading with blur-to-sharp transition
 * - Lazy loading with intersection observer
 * - Placeholder and error states
 * - Priority loading for above-the-fold images
 * - Responsive image sizing
 * - Performance monitoring
 */
export const ProgressiveImageLoader: React.FC<ProgressiveImageLoaderProps> = ({
  src,
  alt,
  className = '',
  placeholder,
  onLoad,
  onError,
  priority = false,
  sizes = '100vw',
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [loadStartTime, setLoadStartTime] = useState<number | null>(null);
  const [loadEndTime, setLoadEndTime] = useState<number | null>(null);
  
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || !imgRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before image comes into view
        threshold: 0.1,
      }
    );

    observerRef.current.observe(imgRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [priority]);

  const handleImageLoad = () => {
    setImageLoaded(true);
    setLoadEndTime(performance.now());
    onLoad?.();
    
    // Performance monitoring
    if (loadStartTime) {
      const loadTime = loadEndTime! - loadStartTime;
      console.log(`Image loaded in ${loadTime.toFixed(2)}ms: ${src}`);
    }
  };

  const handleImageError = () => {
    setImageError(true);
    onError?.();
    console.error(`Failed to load image: ${src}`);
  };

  const handleImageStart = () => {
    setLoadStartTime(performance.now());
  };

  const generatePlaceholder = () => {
    if (placeholder) return placeholder;
    
    // Generate a simple gradient placeholder
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, 400, 300);
      gradient.addColorStop(0, '#f3f4f6');
      gradient.addColorStop(1, '#e5e7eb');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 400, 300);
    }
    
    return canvas.toDataURL();
  };

  return (
    <div className={`relative overflow-hidden ${className}`} ref={imgRef}>
      {/* Placeholder/Skeleton */}
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0">
          {placeholder ? (
            <img
              src={generatePlaceholder()}
              alt=""
              className="w-full h-full object-cover blur-sm scale-110"
              aria-hidden="true"
            />
          ) : (
            <Skeleton className="w-full h-full" />
          )}
        </div>
      )}

      {/* Main Image */}
      {isInView && (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-all duration-500 ${
            imageLoaded 
              ? 'opacity-100 blur-0 scale-100' 
              : 'opacity-0 blur-sm scale-110'
          }`}
          onLoad={handleImageLoad}
          onError={handleImageError}
          onLoadStart={handleImageStart}
          loading={priority ? 'eager' : 'lazy'}
          sizes={sizes}
        />
      )}

      {/* Error State */}
      {imageError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-center text-gray-500">
            <div className="text-4xl mb-2">📷</div>
            <div className="text-sm">Image failed to load</div>
          </div>
        </div>
      )}

      {/* Loading Indicator */}
      {!imageLoaded && !imageError && isInView && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      )}
    </div>
  );
};

export default ProgressiveImageLoader;
