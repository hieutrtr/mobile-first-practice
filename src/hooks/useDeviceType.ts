import { useCallback } from 'react';
import { useDeviceType as useDeviceTypeContext } from '../contexts/DeviceProvider';
import { DeviceContext, DeviceType } from '../types/device';

/**
 * useDeviceType - Enhanced hook for device detection with additional utilities
 * 
 * This hook extends the basic useDeviceType context hook with additional
 * utility functions and computed properties for easier device-specific logic.
 */
export const useDeviceType = (): DeviceContext & {
  // Additional utility methods
  isDevice: (type: DeviceType) => boolean;
  getDeviceClass: (baseClass?: string) => string;
  supportsTouch: () => boolean;
  isWithinBreakpoint: (min: number, max: number) => boolean;
  getBreakpoint: (breakpoint: keyof DeviceContext['breakpoints']) => number;
} => {
  const context = useDeviceTypeContext();

  // Additional utility methods
  const isDevice = useCallback((type: DeviceType): boolean => {
    return context.deviceType === type;
  }, [context.deviceType]);

  const getDeviceClass = useCallback((baseClass: string = ''): string => {
    const deviceClass = `device-${context.deviceType}`;
    return baseClass ? `${baseClass} ${deviceClass}` : deviceClass;
  }, [context.deviceType]);

  const supportsTouch = useCallback((): boolean => {
    return context.isTouch;
  }, [context.isTouch]);

  const isWithinBreakpoint = useCallback((min: number, max: number): boolean => {
    return context.screenWidth >= min && context.screenWidth < max;
  }, [context.screenWidth]);

  const getBreakpoint = useCallback((breakpoint: keyof DeviceContext['breakpoints']): number => {
    return context.breakpoints[breakpoint];
  }, [context.breakpoints]);

  return {
    ...context,
    isDevice,
    getDeviceClass,
    supportsTouch,
    isWithinBreakpoint,
    getBreakpoint,
  };
};

export default useDeviceType;
