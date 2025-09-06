/**
 * Device Detection Types
 * Defines TypeScript interfaces for device detection and responsive wrapper system
 */

export type DeviceType = 'mobile' | 'tablet' | 'desktop';

export interface DeviceBreakpoints {
  mobile: number;
  tablet: number;
}

export interface DeviceContext {
  deviceType: DeviceType;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  screenWidth: number;
  screenHeight: number;
  isTouch: boolean;
  userAgent: string;
  breakpoints: DeviceBreakpoints;
}

export interface DeviceProviderProps {
  children: React.ReactNode;
  breakpoints?: Partial<DeviceBreakpoints>;
  enableUserAgentDetection?: boolean;
  enableTouchDetection?: boolean;
}

export interface ResponsiveWrapperProps {
  // Component Loaders
  mobileComponent?: () => Promise<{ default: React.ComponentType<any> }>;
  tabletComponent?: () => Promise<{ default: React.ComponentType<any> }>;
  desktopComponent?: () => Promise<{ default: React.ComponentType<any> }>;
  fallbackComponent?: React.ComponentType<any>;
  
  // UI Components
  loadingComponent?: React.ReactNode;
  errorComponent?: React.ComponentType<ErrorComponentProps>;
  
  // Configuration
  forceComponent?: () => Promise<{ default: React.ComponentType<any> }>;
  enableCache?: boolean;
  enablePreload?: boolean;
  
  // Event Callbacks
  onLoadStart?: (componentType: string) => void;
  onLoadSuccess?: (componentType: string) => void;
  onLoadError?: (error: Error, componentType: string) => void;
  
  // Data
  [key: string]: any;
}

export interface ErrorComponentProps {
  error: Error;
  retry: () => void;
  deviceType: DeviceType;
  componentType: string;
}

export interface PerformanceMetrics {
  componentName: string;
  deviceType: DeviceType;
  startTime: number;
  endTime: number;
  duration: number;
  success: boolean;
  error?: Error;
  memoryUsage?: {
    used: number;
    total: number;
    limit: number;
  };
}

export interface ComponentLoaderConfig {
  maxRetries: number;
  retryDelay: number;
  chunkName?: string;
  enableMonitoring: boolean;
}
