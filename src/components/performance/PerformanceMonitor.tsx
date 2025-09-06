import React, { useEffect, useState, useCallback } from 'react';
import { useDeviceType } from '../../hooks/useDeviceType';

interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  memoryUsage: number;
  networkLatency: number;
  errorCount: number;
  deviceType: string;
  timestamp: number;
}

interface PerformanceMonitorProps {
  onMetricsUpdate?: (metrics: PerformanceMetrics) => void;
  enableLogging?: boolean;
  sampleRate?: number; // 0-1, percentage of sessions to monitor
}

/**
 * PerformanceMonitor - Real-time performance monitoring and optimization
 * 
 * Features:
 * - Core Web Vitals monitoring
 * - Memory usage tracking
 * - Network performance monitoring
 * - Error rate tracking
 * - Device-specific performance metrics
 * - Automatic performance optimization suggestions
 */
export const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({
  onMetricsUpdate,
  enableLogging = true,
  sampleRate = 1.0,
}) => {
  const device = useDeviceType();
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0,
    networkLatency: 0,
    errorCount: 0,
    deviceType: device.deviceType,
    timestamp: Date.now(),
  });

  const [isMonitoring, setIsMonitoring] = useState(false);

  // Check if this session should be monitored
  const shouldMonitor = useCallback(() => {
    return Math.random() < sampleRate;
  }, [sampleRate]);

  // Measure Core Web Vitals
  const measureWebVitals = useCallback(() => {
    if (!('performance' in window)) return;

    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (!navigation) return;

    const loadTime = navigation.loadEventEnd - navigation.fetchStart;
    const renderTime = navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart;

    return { loadTime, renderTime };
  }, []);

  // Measure memory usage
  const measureMemoryUsage = useCallback(() => {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      return memory.usedJSHeapSize / 1024 / 1024; // Convert to MB
    }
    return 0;
  }, []);

  // Measure network latency
  const measureNetworkLatency = useCallback(async () => {
    const startTime = performance.now();
    
    try {
      // Simple ping to measure network latency
      await fetch('/api/ping', { 
        method: 'HEAD',
        cache: 'no-cache',
        signal: AbortSignal.timeout(5000)
      });
    } catch (error) {
      // Ignore errors, we just want to measure the attempt
    }
    
    return performance.now() - startTime;
  }, []);

  // Count errors
  const countErrors = useCallback(() => {
    // In a real application, you would track errors from your error monitoring service
    return 0;
  }, []);

  // Update metrics
  const updateMetrics = useCallback(async () => {
    if (!shouldMonitor()) return;

    const webVitals = measureWebVitals();
    const memoryUsage = measureMemoryUsage();
    const networkLatency = await measureNetworkLatency();
    const errorCount = countErrors();

    const newMetrics: PerformanceMetrics = {
      loadTime: webVitals?.loadTime || 0,
      renderTime: webVitals?.renderTime || 0,
      memoryUsage,
      networkLatency,
      errorCount,
      deviceType: device.deviceType,
      timestamp: Date.now(),
    };

    setMetrics(newMetrics);
    onMetricsUpdate?.(newMetrics);

    if (enableLogging) {
      console.log('Performance Metrics:', newMetrics);
    }
  }, [shouldMonitor, measureWebVitals, measureMemoryUsage, measureNetworkLatency, countErrors, device.deviceType, onMetricsUpdate, enableLogging]);

  // Start monitoring
  useEffect(() => {
    if (!shouldMonitor()) return;

    setIsMonitoring(true);
    
    // Initial measurement
    updateMetrics();

    // Set up periodic monitoring
    const interval = setInterval(updateMetrics, 30000); // Every 30 seconds

    // Monitor page visibility changes
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        updateMetrics();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Monitor network changes
    const handleOnline = () => updateMetrics();
    const handleOffline = () => updateMetrics();

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [shouldMonitor, updateMetrics]);

  // Performance optimization suggestions
  const getOptimizationSuggestions = useCallback(() => {
    const suggestions: string[] = [];

    if (metrics.loadTime > 3000) {
      suggestions.push('Consider implementing code splitting to reduce initial bundle size');
    }

    if (metrics.memoryUsage > 100) {
      suggestions.push('High memory usage detected. Consider optimizing image sizes and implementing lazy loading');
    }

    if (metrics.networkLatency > 1000) {
      suggestions.push('High network latency detected. Consider implementing offline caching');
    }

    if (metrics.errorCount > 0) {
      suggestions.push('Errors detected. Review error handling and implement better fallbacks');
    }

    if (device.isMobile && metrics.loadTime > 2000) {
      suggestions.push('Mobile performance could be improved. Consider reducing image quality and implementing progressive loading');
    }

    return suggestions;
  }, [metrics, device.isMobile]);

  // Don't render anything if not monitoring
  if (!isMonitoring) {
    return null;
  }

  const suggestions = getOptimizationSuggestions();

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-white rounded-lg shadow-lg border p-4 max-w-sm">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-900">Performance Monitor</h3>
          <div className="text-xs text-gray-500">{device.deviceType}</div>
        </div>
        
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-600">Load Time:</span>
            <span className={metrics.loadTime > 3000 ? 'text-red-600' : 'text-green-600'}>
              {metrics.loadTime.toFixed(0)}ms
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Memory:</span>
            <span className={metrics.memoryUsage > 100 ? 'text-red-600' : 'text-green-600'}>
              {metrics.memoryUsage.toFixed(1)}MB
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Network:</span>
            <span className={metrics.networkLatency > 1000 ? 'text-red-600' : 'text-green-600'}>
              {metrics.networkLatency.toFixed(0)}ms
            </span>
          </div>
          
          {metrics.errorCount > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Errors:</span>
              <span className="text-red-600">{metrics.errorCount}</span>
            </div>
          )}
        </div>

        {suggestions.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="text-xs text-gray-600 mb-1">Suggestions:</div>
            <ul className="text-xs text-gray-500 space-y-1">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-yellow-500 mr-1">•</span>
                  {suggestion}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default PerformanceMonitor;
