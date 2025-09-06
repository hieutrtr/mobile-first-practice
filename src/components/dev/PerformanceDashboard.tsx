import React, { useState, useEffect, useCallback } from 'react';
import { useDeviceType } from '../../hooks/useDeviceType';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Memory,
  Wifi,
  Monitor,
  Smartphone,
  Tablet
} from 'lucide-react';

interface PerformanceMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  threshold: number;
  status: 'good' | 'warning' | 'critical';
  deviceType: string;
  timestamp: Date;
}

interface BundleAnalysis {
  totalSize: number;
  mobileSize: number;
  tabletSize: number;
  desktopSize: number;
  sharedSize: number;
  lastAnalyzed: Date;
}

interface ErrorMetrics {
  totalErrors: number;
  errorsByDevice: Record<string, number>;
  errorsByComponent: Record<string, number>;
  lastError: Date | null;
}

export const PerformanceDashboard: React.FC = () => {
  const device = useDeviceType();
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([]);
  const [bundleAnalysis, setBundleAnalysis] = useState<BundleAnalysis | null>(null);
  const [errorMetrics, setErrorMetrics] = useState<ErrorMetrics | null>(null);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [refreshInterval, setRefreshInterval] = useState(5000);

  // Performance monitoring
  const collectMetrics = useCallback(() => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const memory = performance.memory;
    
    const newMetrics: PerformanceMetric[] = [
      {
        id: 'load-time',
        name: 'Page Load Time',
        value: navigation ? navigation.loadEventEnd - navigation.fetchStart : 0,
        unit: 'ms',
        threshold: 3000,
        status: navigation && (navigation.loadEventEnd - navigation.fetchStart) < 3000 ? 'good' : 'warning',
        deviceType: device.deviceType,
        timestamp: new Date(),
      },
      {
        id: 'first-contentful-paint',
        name: 'First Contentful Paint',
        value: navigation ? navigation.domContentLoadedEventEnd - navigation.fetchStart : 0,
        unit: 'ms',
        threshold: 1500,
        status: navigation && (navigation.domContentLoadedEventEnd - navigation.fetchStart) < 1500 ? 'good' : 'warning',
        deviceType: device.deviceType,
        timestamp: new Date(),
      },
      {
        id: 'memory-usage',
        name: 'Memory Usage',
        value: memory ? memory.usedJSHeapSize / 1024 / 1024 : 0,
        unit: 'MB',
        threshold: 50,
        status: memory && (memory.usedJSHeapSize / 1024 / 1024) < 50 ? 'good' : 'warning',
        deviceType: device.deviceType,
        timestamp: new Date(),
      },
      {
        id: 'network-latency',
        name: 'Network Latency',
        value: navigation ? navigation.responseEnd - navigation.requestStart : 0,
        unit: 'ms',
        threshold: 200,
        status: navigation && (navigation.responseEnd - navigation.requestStart) < 200 ? 'good' : 'warning',
        deviceType: device.deviceType,
        timestamp: new Date(),
      },
    ];

    setMetrics(newMetrics);
  }, [device.deviceType]);

  // Bundle analysis simulation
  const analyzeBundle = useCallback(() => {
    // Simulate bundle analysis
    const analysis: BundleAnalysis = {
      totalSize: 2.4,
      mobileSize: 1.2,
      tabletSize: 1.8,
      desktopSize: 2.4,
      sharedSize: 0.8,
      lastAnalyzed: new Date(),
    };
    setBundleAnalysis(analysis);
  }, []);

  // Error tracking simulation
  const trackErrors = useCallback(() => {
    // Simulate error metrics
    const errors: ErrorMetrics = {
      totalErrors: Math.floor(Math.random() * 10),
      errorsByDevice: {
        mobile: Math.floor(Math.random() * 5),
        tablet: Math.floor(Math.random() * 3),
        desktop: Math.floor(Math.random() * 2),
      },
      errorsByComponent: {
        'MobileProductGrid': Math.floor(Math.random() * 3),
        'TabletProductGrid': Math.floor(Math.random() * 2),
        'DesktopProductGrid': Math.floor(Math.random() * 1),
        'ProgressiveImageLoader': Math.floor(Math.random() * 2),
      },
      lastError: new Date(Date.now() - Math.random() * 3600000),
    };
    setErrorMetrics(errors);
  }, []);

  // Start/stop monitoring
  useEffect(() => {
    if (isMonitoring) {
      collectMetrics();
      analyzeBundle();
      trackErrors();
      
      const interval = setInterval(() => {
        collectMetrics();
        trackErrors();
      }, refreshInterval);

      return () => clearInterval(interval);
    }
  }, [isMonitoring, refreshInterval, collectMetrics, analyzeBundle, trackErrors]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType) {
      case 'mobile':
        return <Smartphone className="h-4 w-4" />;
      case 'tablet':
        return <Tablet className="h-4 w-4" />;
      case 'desktop':
        return <Monitor className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Performance Dashboard</h1>
          <p className="text-gray-600">Real-time performance monitoring and analytics</p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            onClick={() => setIsMonitoring(!isMonitoring)}
            variant={isMonitoring ? "destructive" : "default"}
          >
            {isMonitoring ? "Stop Monitoring" : "Start Monitoring"}
          </Button>
          <Button onClick={collectMetrics} variant="outline">
            Refresh Metrics
          </Button>
        </div>
      </div>

      {/* Current Device Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {getDeviceIcon(device.deviceType)}
            Current Device: {device.deviceType.toUpperCase()}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{device.screenWidth}×{device.screenHeight}</div>
              <div className="text-sm text-gray-600">Screen Resolution</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{device.supportsTouch() ? 'Yes' : 'No'}</div>
              <div className="text-sm text-gray-600">Touch Support</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{device.breakpoints.mobile}px</div>
              <div className="text-sm text-gray-600">Mobile Breakpoint</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{device.breakpoints.tablet}px</div>
              <div className="text-sm text-gray-600">Tablet Breakpoint</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <Card key={metric.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {getStatusIcon(metric.status)}
                  <span className="text-sm font-medium">{metric.name}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {metric.deviceType}
                </Badge>
              </div>
              <div className="text-2xl font-bold">
                {metric.value.toFixed(metric.unit === 'ms' ? 0 : 2)}{metric.unit}
              </div>
              <div className="text-xs text-gray-600">
                Threshold: {metric.threshold}{metric.unit}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bundle Analysis */}
      {bundleAnalysis && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Bundle Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-medium mb-3">Bundle Sizes by Device</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4" />
                      Mobile
                    </span>
                    <span className="font-mono">{bundleAnalysis.mobileSize}MB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-2">
                      <Tablet className="h-4 w-4" />
                      Tablet
                    </span>
                    <span className="font-mono">{bundleAnalysis.tabletSize}MB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-2">
                      <Monitor className="h-4 w-4" />
                      Desktop
                    </span>
                    <span className="font-mono">{bundleAnalysis.desktopSize}MB</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-3">Size Breakdown</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Shared Code</span>
                    <span className="font-mono">{bundleAnalysis.sharedSize}MB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Device-Specific</span>
                    <span className="font-mono">
                      {(bundleAnalysis.totalSize - bundleAnalysis.sharedSize).toFixed(1)}MB
                    </span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span className="font-mono">{bundleAnalysis.totalSize}MB</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-3">Optimization</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Code Splitting Active
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Lazy Loading Enabled
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Tree Shaking Applied
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error Metrics */}
      {errorMetrics && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Error Monitoring
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Errors by Device</h4>
                <div className="space-y-2">
                  {Object.entries(errorMetrics.errorsByDevice).map(([deviceType, count]) => (
                    <div key={deviceType} className="flex justify-between">
                      <span className="flex items-center gap-2 capitalize">
                        {getDeviceIcon(deviceType)}
                        {deviceType}
                      </span>
                      <Badge variant={count > 0 ? "destructive" : "secondary"}>
                        {count}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-3">Errors by Component</h4>
                <div className="space-y-2">
                  {Object.entries(errorMetrics.errorsByComponent).map(([component, count]) => (
                    <div key={component} className="flex justify-between">
                      <span className="text-sm">{component}</span>
                      <Badge variant={count > 0 ? "destructive" : "secondary"}>
                        {count}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
