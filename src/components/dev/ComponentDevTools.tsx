import React, { useState, useEffect } from 'react';
import { useDeviceType } from '../../hooks/useDeviceType';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Code, Monitor, Zap, Bug, Settings, Eye } from 'lucide-react';

interface ComponentMetrics {
  name: string;
  renderTime: number;
  memoryUsage: number;
  isVisible: boolean;
  deviceType: string;
  lastUpdated: Date;
}

interface ComponentDevToolsProps {
  componentName: string;
  children: React.ReactNode;
  enableMetrics?: boolean;
  enableHotReload?: boolean;
  enableDebugMode?: boolean;
}

export const ComponentDevTools: React.FC<ComponentDevToolsProps> = ({
  componentName,
  children,
  enableMetrics = true,
  enableHotReload = true,
  enableDebugMode = false,
}) => {
  const device = useDeviceType();
  const [metrics, setMetrics] = useState<ComponentMetrics | null>(null);
  const [isDevMode, setIsDevMode] = useState(false);
  const [showDebugInfo, setShowDebugInfo] = useState(false);
  const [renderCount, setRenderCount] = useState(0);

  // Performance monitoring
  useEffect(() => {
    if (!enableMetrics) return;

    const startTime = performance.now();
    const startMemory = performance.memory?.usedJSHeapSize || 0;

    return () => {
      const endTime = performance.now();
      const endMemory = performance.memory?.usedJSHeapSize || 0;
      
      setMetrics({
        name: componentName,
        renderTime: endTime - startTime,
        memoryUsage: (endMemory - startMemory) / 1024 / 1024, // MB
        isVisible: true,
        deviceType: device.deviceType,
        lastUpdated: new Date(),
      });
    };
  }, [componentName, enableMetrics, device.deviceType]);

  // Render count tracking
  useEffect(() => {
    setRenderCount(prev => prev + 1);
  });

  // Hot reload simulation
  useEffect(() => {
    if (!enableHotReload) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        window.location.reload();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [enableHotReload]);

  // Development mode toggle
  useEffect(() => {
    const isDevelopment = process.env.NODE_ENV === 'development';
    setIsDevMode(isDevelopment);
  }, []);

  if (!isDevMode) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      {/* Main Component */}
      {children}

      {/* Development Overlay */}
      <div className="fixed top-4 right-4 z-50">
        <Card className="w-80 bg-black/90 text-white border-gray-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Code className="h-4 w-4" />
              Dev Tools: {componentName}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Component Info */}
            <div className="flex items-center justify-between text-xs">
              <span>Device:</span>
              <Badge variant="outline" className="text-xs">
                {device.deviceType}
              </Badge>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span>Renders:</span>
              <span className="font-mono">{renderCount}</span>
            </div>

            {/* Performance Metrics */}
            {metrics && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span>Render Time:</span>
                  <span className="font-mono text-green-400">
                    {metrics.renderTime.toFixed(2)}ms
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>Memory:</span>
                  <span className="font-mono text-blue-400">
                    {metrics.memoryUsage.toFixed(2)}MB
                  </span>
                </div>
              </div>
            )}

            {/* Device Information */}
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Screen:</span>
                <span className="font-mono">
                  {device.screenWidth}×{device.screenHeight}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Touch:</span>
                <span className={device.supportsTouch() ? 'text-green-400' : 'text-red-400'}>
                  {device.supportsTouch() ? 'Yes' : 'No'}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1 h-6 text-xs"
                onClick={() => setShowDebugInfo(!showDebugInfo)}
              >
                <Eye className="h-3 w-3 mr-1" />
                Debug
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 h-6 text-xs"
                onClick={() => window.location.reload()}
              >
                <Zap className="h-3 w-3 mr-1" />
                Reload
              </Button>
            </div>

            {/* Debug Information */}
            {showDebugInfo && (
              <div className="mt-3 p-2 bg-gray-800 rounded text-xs font-mono">
                <div>Breakpoints: {device.breakpoints.mobile}px, {device.breakpoints.tablet}px</div>
                <div>User Agent: {device.userAgent.substring(0, 30)}...</div>
                <div>Last Update: {metrics?.lastUpdated.toLocaleTimeString()}</div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Component testing utilities
export const ComponentTestUtils = {
  // Simulate different device types for testing
  simulateDevice: (deviceType: 'mobile' | 'tablet' | 'desktop') => {
    const mockDimensions = {
      mobile: { width: 375, height: 667 },
      tablet: { width: 768, height: 1024 },
      desktop: { width: 1920, height: 1080 },
    };

    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: mockDimensions[deviceType].width,
    });

    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: mockDimensions[deviceType].height,
    });

    window.dispatchEvent(new Event('resize'));
  },

  // Performance testing utilities
  measureRenderTime: (component: React.ComponentType) => {
    const startTime = performance.now();
    // Component rendering logic would go here
    const endTime = performance.now();
    return endTime - startTime;
  },

  // Memory usage tracking
  getMemoryUsage: () => {
    if (performance.memory) {
      return {
        used: performance.memory.usedJSHeapSize / 1024 / 1024,
        total: performance.memory.totalJSHeapSize / 1024 / 1024,
        limit: performance.memory.jsHeapSizeLimit / 1024 / 1024,
      };
    }
    return null;
  },
};
