import React, { useState, useEffect, useCallback } from 'react';
import { useDeviceType } from '../../hooks/useDeviceType';

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  className?: string;
  enableSmoothTransitions?: boolean;
  onLayoutChange?: (layout: string) => void;
}

interface LayoutBreakpoints {
  mobile: number;
  tablet: number;
  desktop: number;
}

/**
 * ResponsiveLayout - Smooth responsive design adaptation
 * 
 * Features:
 * - Smooth layout transitions during resize
 * - Device-appropriate touch targets
 * - Navigation pattern adaptation
 * - Content readability optimization
 * - Natural device interactions
 * - Performance-optimized resize handling
 */
export const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({
  children,
  className = '',
  enableSmoothTransitions = true,
  onLayoutChange,
}) => {
  const device = useDeviceType();
  const [isResizing, setIsResizing] = useState(false);
  const [previousDeviceType, setPreviousDeviceType] = useState(device.deviceType);
  const [layoutHistory, setLayoutHistory] = useState<string[]>([]);

  // Debounced resize handler
  const handleResize = useCallback(() => {
    setIsResizing(true);
    
    // Clear the resizing state after transition
    const timeoutId = setTimeout(() => {
      setIsResizing(false);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, []);

  // Track layout changes
  useEffect(() => {
    if (previousDeviceType !== device.deviceType) {
      setLayoutHistory(prev => [...prev, `${previousDeviceType} → ${device.deviceType}`]);
      setPreviousDeviceType(device.deviceType);
      onLayoutChange?.(device.deviceType);
    }
  }, [device.deviceType, previousDeviceType, onLayoutChange]);

  // Set up resize listener
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const debouncedResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleResize, 150);
    };

    window.addEventListener('resize', debouncedResize);
    
    return () => {
      window.removeEventListener('resize', debouncedResize);
      clearTimeout(timeoutId);
    };
  }, [handleResize]);

  // Device-specific optimizations
  const getDeviceOptimizations = useCallback(() => {
    const optimizations = {
      touchTargets: device.supportsTouch() ? 'min-h-[44px] min-w-[44px]' : '',
      textSize: device.isMobile ? 'text-sm' : device.isTablet ? 'text-base' : 'text-lg',
      spacing: device.isMobile ? 'p-4' : device.isTablet ? 'p-6' : 'p-8',
      maxWidth: device.isMobile ? 'max-w-md' : device.isTablet ? 'max-w-4xl' : 'max-w-7xl',
      gridCols: device.isMobile ? 'grid-cols-1' : device.isTablet ? 'grid-cols-2' : 'grid-cols-4',
    };

    return optimizations;
  }, [device]);

  const optimizations = getDeviceOptimizations();

  // Generate responsive classes
  const responsiveClasses = `
    ${className}
    ${optimizations.maxWidth}
    ${optimizations.spacing}
    ${enableSmoothTransitions ? 'transition-all duration-300 ease-in-out' : ''}
    ${isResizing ? 'opacity-90' : 'opacity-100'}
    ${device.supportsTouch() ? 'touch-manipulation' : ''}
  `.trim();

  // Accessibility improvements
  const accessibilityProps = {
    'data-device-type': device.deviceType,
    'data-touch-enabled': device.supportsTouch().toString(),
    'data-screen-width': device.screenWidth,
    'data-screen-height': device.screenHeight,
  };

  return (
    <div 
      className={responsiveClasses}
      {...accessibilityProps}
    >
      {/* Layout transition indicator */}
      {isResizing && enableSmoothTransitions && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
            Adapting to {device.deviceType}...
          </div>
        </div>
      )}

      {/* Device-specific content wrapper */}
      <div className={`
        w-full
        ${optimizations.gridCols}
        gap-4
        ${device.isMobile ? 'space-y-4' : 'grid'}
      `}>
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child, {
              ...child.props,
              className: `
                ${child.props.className || ''}
                ${optimizations.touchTargets}
                ${optimizations.textSize}
              `.trim(),
            });
          }
          return child;
        })}
      </div>

      {/* Layout history (development only) */}
      {process.env.NODE_ENV === 'development' && layoutHistory.length > 0 && (
        <div className="fixed bottom-4 left-4 z-50 bg-black bg-opacity-75 text-white p-2 rounded text-xs max-w-xs">
          <div className="font-semibold mb-1">Layout History:</div>
          <div className="space-y-1">
            {layoutHistory.slice(-3).map((change, index) => (
              <div key={index} className="text-gray-300">
                {change}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResponsiveLayout;
