import React, { useState, useEffect } from 'react';
import { DeviceProvider } from '../contexts/DeviceProvider';
import { useDeviceType } from '../hooks/useDeviceType';
import { mockProducts } from '../data/mockProducts';
import ErrorBoundary from '../components/performance/ErrorBoundary';
import PerformanceMonitor from '../components/performance/PerformanceMonitor';
import ResponsiveLayout from '../components/performance/ResponsiveLayout';
import ProgressiveImageLoader from '../components/performance/ProgressiveImageLoader';
import { LoadingStates, LoadingMessage } from '../components/performance/LoadingStates';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowLeft, Zap, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

/**
 * PerformanceDemo - Comprehensive performance and UX demonstration
 * 
 * Features:
 * - Fast loading experience with progressive enhancement
 * - Responsive design adaptation with smooth transitions
 * - Error handling and recovery system
 * - Performance monitoring and optimization
 * - Loading states and skeleton screens
 * - Progressive image loading
 */
interface PerformanceDemoProps {
  onBack?: () => void;
}

const PerformanceDemoContent: React.FC<PerformanceDemoProps> = ({ onBack }) => {
  const device = useDeviceType();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [performanceMetrics, setPerformanceMetrics] = useState<any>(null);
  const [showErrorDemo, setShowErrorDemo] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleMetricsUpdate = (metrics: any) => {
    setPerformanceMetrics(metrics);
  };

  const triggerError = () => {
    setShowErrorDemo(true);
    // This will trigger the error boundary
    throw new Error('Demo error for testing error handling');
  };

  const getPerformanceStatus = () => {
    if (!performanceMetrics) return { status: 'unknown', color: 'gray' };
    
    const { loadTime, memoryUsage, networkLatency } = performanceMetrics;
    
    if (loadTime < 2000 && memoryUsage < 50 && networkLatency < 500) {
      return { status: 'excellent', color: 'green' };
    } else if (loadTime < 3000 && memoryUsage < 100 && networkLatency < 1000) {
      return { status: 'good', color: 'yellow' };
    } else {
      return { status: 'needs-improvement', color: 'red' };
    }
  };

  const performanceStatus = getPerformanceStatus();

  if (showErrorDemo) {
    return (
      <ErrorBoundary>
        <div>This will trigger an error</div>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              {onBack && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onBack}
                  className="h-8 w-8 p-0"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              )}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Performance & UX Demo
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Optimized for {device.deviceType} • {device.screenWidth}×{device.screenHeight}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="pt-6">
          <ResponsiveLayout onLayoutChange={(layout) => console.log('Layout changed to:', layout)}>
            <div className="space-y-8">
              {/* Performance Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Performance Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">
                        {performanceMetrics?.loadTime ? `${performanceMetrics.loadTime.toFixed(0)}ms` : '--'}
                      </div>
                      <div className="text-sm text-gray-500">Load Time</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">
                        {performanceMetrics?.memoryUsage ? `${performanceMetrics.memoryUsage.toFixed(1)}MB` : '--'}
                      </div>
                      <div className="text-sm text-gray-500">Memory Usage</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">
                        {performanceMetrics?.networkLatency ? `${performanceMetrics.networkLatency.toFixed(0)}ms` : '--'}
                      </div>
                      <div className="text-sm text-gray-500">Network Latency</div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-center gap-2">
                    <div className={`h-3 w-3 rounded-full bg-${performanceStatus.color}-500`}></div>
                    <span className="text-sm text-gray-600 capitalize">
                      Performance: {performanceStatus.status}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Loading States Demo */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Loading States
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Grid Loading</h3>
                      <LoadingStates type="grid" count={4} deviceType={device.deviceType} />
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-3">List Loading</h3>
                      <LoadingStates type="list" count={3} />
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Custom Loading Message</h3>
                      <LoadingMessage 
                        message="Loading products..." 
                        submessage="This may take a few seconds"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Progressive Image Loading Demo */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Progressive Image Loading
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockProducts.slice(0, 6).map((product) => (
                      <div key={product.id} className="space-y-2">
                        <ProgressiveImageLoader
                          src={product.images[0]}
                          alt={product.name}
                          className="h-48 w-full rounded-lg"
                          priority={false}
                        />
                        <div className="text-sm font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">{product.brand}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Error Handling Demo */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Error Handling
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-gray-600">
                      Test the error boundary by triggering a demo error:
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={triggerError}
                      className="text-red-600 border-red-600 hover:bg-red-50"
                    >
                      Trigger Demo Error
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Device-Specific Optimizations */}
              <Card>
                <CardHeader>
                  <CardTitle>Device-Specific Optimizations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-2">Current Device</h3>
                      <div className="space-y-1 text-sm">
                        <div>Type: {device.deviceType}</div>
                        <div>Screen: {device.screenWidth} × {device.screenHeight}</div>
                        <div>Touch: {device.supportsTouch() ? 'Yes' : 'No'}</div>
                        <div>User Agent: {device.userAgent.substring(0, 50)}...</div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold mb-2">Optimizations Applied</h3>
                      <div className="space-y-1 text-sm">
                        <div>• {device.isMobile ? 'Single-column layout' : device.isTablet ? 'Two-column layout' : 'Multi-column layout'}</div>
                        <div>• {device.supportsTouch() ? 'Touch-optimized interactions' : 'Mouse-optimized interactions'}</div>
                        <div>• {device.isMobile ? 'Mobile-first loading' : 'Desktop-optimized loading'}</div>
                        <div>• Responsive image sizing</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </ResponsiveLayout>
        </div>

        {/* Performance Monitor */}
        <PerformanceMonitor 
          onMetricsUpdate={handleMetricsUpdate}
          enableLogging={true}
          sampleRate={1.0}
        />
      </div>
    </ErrorBoundary>
  );
};

const PerformanceDemo: React.FC<PerformanceDemoProps> = ({ onBack }) => {
  return (
    <DeviceProvider
      breakpoints={{
        mobile: 768,
        tablet: 1024,
      }}
      enableUserAgentDetection={true}
      enableTouchDetection={true}
    >
      <PerformanceDemoContent onBack={onBack} />
    </DeviceProvider>
  );
};

export default PerformanceDemo;
