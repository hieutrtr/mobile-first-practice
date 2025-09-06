import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import { DeviceContext, DeviceType, DeviceProviderProps, DeviceBreakpoints } from '../types/device';

// Default breakpoints
const DEFAULT_BREAKPOINTS: DeviceBreakpoints = {
  mobile: 768,
  tablet: 1024,
};

// Create the device context
const DeviceContextInstance = createContext<DeviceContext | undefined>(undefined);

/**
 * DeviceProvider - Provides device detection capabilities throughout the application
 * 
 * Features:
 * - Real-time viewport monitoring with debounced updates
 * - Device type classification (mobile, tablet, desktop)
 * - Touch capability detection
 * - User agent analysis
 * - Configurable breakpoints
 * - Performance optimizations with memoization
 */
export const DeviceProvider: React.FC<DeviceProviderProps> = ({
  children,
  breakpoints = {},
  enableUserAgentDetection = true,
  enableTouchDetection = true,
}) => {
  const [screenWidth, setScreenWidth] = useState<number>(0);
  const [screenHeight, setScreenHeight] = useState<number>(0);
  const [isTouch, setIsTouch] = useState<boolean>(false);

  // Merge default breakpoints with provided ones
  const mergedBreakpoints = useMemo(() => ({
    ...DEFAULT_BREAKPOINTS,
    ...breakpoints,
  }), [breakpoints]);

  // Get user agent string
  const userAgent = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return navigator.userAgent;
  }, []);

  // Detect touch capability
  useEffect(() => {
    if (!enableTouchDetection) return;

    const detectTouch = () => {
      const hasTouch = 'ontouchstart' in window || 
                      navigator.maxTouchPoints > 0 || 
                      (navigator as any).msMaxTouchPoints > 0;
      setIsTouch(hasTouch);
    };

    detectTouch();
  }, [enableTouchDetection]);

  // Get initial screen dimensions
  useEffect(() => {
    const updateDimensions = () => {
      setScreenWidth(window.innerWidth);
      setScreenHeight(window.innerHeight);
    };

    // Set initial dimensions
    updateDimensions();

    // Debounced resize handler
    let timeoutId: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(updateDimensions, 300); // 300ms debounce
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  // Determine device type based on screen width
  const deviceType = useMemo((): DeviceType => {
    if (screenWidth < mergedBreakpoints.mobile) {
      return 'mobile';
    } else if (screenWidth < mergedBreakpoints.tablet) {
      return 'tablet';
    } else {
      return 'desktop';
    }
  }, [screenWidth, mergedBreakpoints]);

  // Create device context value
  const deviceContext = useMemo((): DeviceContext => ({
    deviceType,
    isMobile: deviceType === 'mobile',
    isTablet: deviceType === 'tablet',
    isDesktop: deviceType === 'desktop',
    screenWidth,
    screenHeight,
    isTouch,
    userAgent,
    breakpoints: mergedBreakpoints,
  }), [
    deviceType,
    screenWidth,
    screenHeight,
    isTouch,
    userAgent,
    mergedBreakpoints,
  ]);

  return (
    <DeviceContextInstance.Provider value={deviceContext}>
      {children}
    </DeviceContextInstance.Provider>
  );
};

/**
 * useDeviceType - Custom hook to access device detection context
 * 
 * @returns DeviceContext object with current device information
 * @throws Error if used outside of DeviceProvider
 */
export const useDeviceType = (): DeviceContext => {
  const context = useContext(DeviceContextInstance);
  
  if (context === undefined) {
    throw new Error('useDeviceType must be used within a DeviceProvider');
  }
  
  return context;
};

/**
 * Device detection utility functions
 */
export const deviceUtils = {
  /**
   * Check if current device matches specified type
   */
  isDeviceType: (type: DeviceType, context: DeviceContext): boolean => {
    return context.deviceType === type;
  },

  /**
   * Get device-specific class name
   */
  getDeviceClassName: (context: DeviceContext, baseClass: string = ''): string => {
    const deviceClass = `device-${context.deviceType}`;
    return baseClass ? `${baseClass} ${deviceClass}` : deviceClass;
  },

  /**
   * Check if device supports touch interactions
   */
  supportsTouch: (context: DeviceContext): boolean => {
    return context.isTouch;
  },

  /**
   * Get responsive breakpoint value
   */
  getBreakpoint: (breakpoint: keyof DeviceBreakpoints, context: DeviceContext): number => {
    return context.breakpoints[breakpoint];
  },

  /**
   * Check if screen width is within a specific range
   */
  isWithinBreakpoint: (min: number, max: number, context: DeviceContext): boolean => {
    return context.screenWidth >= min && context.screenWidth < max;
  },
};

export default DeviceProvider;
