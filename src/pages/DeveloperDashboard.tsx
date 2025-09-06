import React, { useState } from 'react';
import { useDeviceType } from '../hooks/useDeviceType';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ComponentDevTools } from '../components/dev/ComponentDevTools';
import { PerformanceDashboard } from '../components/dev/PerformanceDashboard';
import { AnalyticsDashboard } from '../components/dev/AnalyticsDashboard';
import { 
  Code, 
  BarChart3, 
  TrendingUp, 
  Settings, 
  ArrowLeft,
  Monitor,
  Smartphone,
  Tablet,
  Laptop
} from 'lucide-react';

type DashboardView = 'overview' | 'performance' | 'analytics' | 'dev-tools';

export const DeveloperDashboard: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const device = useDeviceType();
  const [currentView, setCurrentView] = useState<DashboardView>('overview');

  const getDeviceIcon = () => {
    if (device.isMobile) return <Smartphone className="h-5 w-5" />;
    if (device.isTablet) return <Tablet className="h-5 w-5" />;
    return <Laptop className="h-5 w-5" />;
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'performance':
        return <PerformanceDashboard />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'dev-tools':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Component Development Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  The ComponentDevTools wrapper provides real-time development insights for any component.
                </p>
                <ComponentDevTools
                  componentName="ExampleComponent"
                  enableMetrics={true}
                  enableHotReload={true}
                  enableDebugMode={true}
                >
                  <div className="p-6 bg-gray-100 rounded-lg text-center">
                    <h3 className="text-lg font-semibold mb-2">Example Component</h3>
                    <p className="text-gray-600">
                      This component is wrapped with development tools. 
                      Check the overlay in the top-right corner for real-time metrics.
                    </p>
                    <div className="mt-4 flex gap-2 justify-center">
                      <Button size="sm">Action 1</Button>
                      <Button size="sm" variant="outline">Action 2</Button>
                    </div>
                  </div>
                </ComponentDevTools>
              </CardContent>
            </Card>
          </div>
        );
      default:
        return (
          <div className="space-y-6">
            {/* Current Device Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getDeviceIcon()}
                  Current Development Environment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {device.deviceType.toUpperCase()}
                    </div>
                    <div className="text-sm text-gray-600">Device Type</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      {device.screenWidth}×{device.screenHeight}
                    </div>
                    <div className="text-sm text-gray-600">Screen Resolution</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">
                      {device.supportsTouch() ? 'Touch' : 'Mouse'}
                    </div>
                    <div className="text-sm text-gray-600">Input Method</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Development Tools Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setCurrentView('dev-tools')}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Code className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Component Dev Tools</h3>
                      <p className="text-sm text-gray-600">Real-time development insights</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Hot Reload:</span>
                      <Badge variant="outline" className="text-xs">Enabled</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Performance:</span>
                      <Badge variant="outline" className="text-xs">Monitoring</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Debug Mode:</span>
                      <Badge variant="outline" className="text-xs">Available</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setCurrentView('performance')}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <BarChart3 className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Performance Dashboard</h3>
                      <p className="text-sm text-gray-600">Real-time performance metrics</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Load Time:</span>
                      <Badge variant="outline" className="text-xs">2.3s</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Memory:</span>
                      <Badge variant="outline" className="text-xs">45MB</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Bundle Size:</span>
                      <Badge variant="outline" className="text-xs">1.2MB</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setCurrentView('analytics')}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Analytics Dashboard</h3>
                      <p className="text-sm text-gray-600">User behavior insights</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Conversion:</span>
                      <Badge variant="outline" className="text-xs">3.8%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Bounce Rate:</span>
                      <Badge variant="outline" className="text-xs">45.2%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Session Time:</span>
                      <Badge variant="outline" className="text-xs">2.3m</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setCurrentView('dev-tools')}
                  >
                    <Code className="h-5 w-5" />
                    <span className="text-sm">Dev Tools</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setCurrentView('performance')}
                  >
                    <BarChart3 className="h-5 w-5" />
                    <span className="text-sm">Performance</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setCurrentView('analytics')}
                  >
                    <TrendingUp className="h-5 w-5" />
                    <span className="text-sm">Analytics</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2"
                    onClick={() => window.location.reload()}
                  >
                    <Monitor className="h-5 w-5" />
                    <span className="text-sm">Reload</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Development Tips */}
            <Card>
              <CardHeader>
                <CardTitle>Development Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Component Development</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Use ComponentDevTools for real-time metrics</li>
                      <li>• Enable hot reload for faster development</li>
                      <li>• Monitor render performance and memory usage</li>
                      <li>• Test across different device types</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Performance Optimization</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Monitor Core Web Vitals in real-time</li>
                      <li>• Track bundle sizes by device type</li>
                      <li>• Use code splitting for optimal loading</li>
                      <li>• Implement progressive image loading</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Developer Dashboard</h1>
                <p className="text-gray-600">Development tools and analytics for device detection system</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {getDeviceIcon()}
              <Badge variant="outline">{device.deviceType}</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {currentView !== 'overview' && (
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex gap-1">
              <Button
                variant={currentView === 'overview' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('overview')}
              >
                Overview
              </Button>
              <Button
                variant={currentView === 'dev-tools' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('dev-tools')}
              >
                Dev Tools
              </Button>
              <Button
                variant={currentView === 'performance' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('performance')}
              >
                Performance
              </Button>
              <Button
                variant={currentView === 'analytics' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('analytics')}
              >
                Analytics
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {renderCurrentView()}
      </div>
    </div>
  );
};
