import React, { useState, useEffect, useCallback } from 'react';
import { useDeviceType } from '../../hooks/useDeviceType';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Smartphone,
  Tablet,
  Monitor,
  Eye,
  MousePointer,
  Clock
} from 'lucide-react';

interface DeviceAnalytics {
  deviceType: string;
  sessions: number;
  pageViews: number;
  bounceRate: number;
  avgSessionDuration: number;
  conversionRate: number;
  revenue: number;
}

interface UserBehavior {
  deviceType: string;
  avgScrollDepth: number;
  clickThroughRate: number;
  timeOnPage: number;
  exitRate: number;
  returnVisitorRate: number;
}

interface ABTestResult {
  testName: string;
  variant: string;
  deviceType: string;
  participants: number;
  conversions: number;
  conversionRate: number;
  confidence: number;
  status: 'running' | 'completed' | 'paused';
}

export const AnalyticsDashboard: React.FC = () => {
  const device = useDeviceType();
  const [deviceAnalytics, setDeviceAnalytics] = useState<DeviceAnalytics[]>([]);
  const [userBehavior, setUserBehavior] = useState<UserBehavior[]>([]);
  const [abTestResults, setABTestResults] = useState<ABTestResult[]>([]);
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');
  const [isLoading, setIsLoading] = useState(false);

  // Simulate analytics data collection
  const collectAnalytics = useCallback(() => {
    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const analytics: DeviceAnalytics[] = [
        {
          deviceType: 'mobile',
          sessions: 15420,
          pageViews: 67890,
          bounceRate: 45.2,
          avgSessionDuration: 2.3,
          conversionRate: 3.8,
          revenue: 45670,
        },
        {
          deviceType: 'tablet',
          sessions: 8230,
          pageViews: 23450,
          bounceRate: 38.7,
          avgSessionDuration: 3.1,
          conversionRate: 5.2,
          revenue: 28900,
        },
        {
          deviceType: 'desktop',
          sessions: 12340,
          pageViews: 45670,
          bounceRate: 32.1,
          avgSessionDuration: 4.2,
          conversionRate: 7.1,
          revenue: 67890,
        },
      ];

      const behavior: UserBehavior[] = [
        {
          deviceType: 'mobile',
          avgScrollDepth: 65.4,
          clickThroughRate: 12.3,
          timeOnPage: 45.2,
          exitRate: 28.7,
          returnVisitorRate: 34.5,
        },
        {
          deviceType: 'tablet',
          avgScrollDepth: 72.1,
          clickThroughRate: 15.8,
          timeOnPage: 67.3,
          exitRate: 22.4,
          returnVisitorRate: 41.2,
        },
        {
          deviceType: 'desktop',
          avgScrollDepth: 78.9,
          clickThroughRate: 18.7,
          timeOnPage: 89.6,
          exitRate: 18.3,
          returnVisitorRate: 48.7,
        },
      ];

      const abTests: ABTestResult[] = [
        {
          testName: 'Mobile Navigation Layout',
          variant: 'Bottom Navigation',
          deviceType: 'mobile',
          participants: 5000,
          conversions: 190,
          conversionRate: 3.8,
          confidence: 95.2,
          status: 'running',
        },
        {
          testName: 'Tablet Product Grid',
          variant: '2-Column vs 3-Column',
          deviceType: 'tablet',
          participants: 3000,
          conversions: 156,
          conversionRate: 5.2,
          confidence: 87.3,
          status: 'completed',
        },
        {
          testName: 'Desktop Filter Sidebar',
          variant: 'Collapsible vs Fixed',
          deviceType: 'desktop',
          participants: 4000,
          conversions: 284,
          conversionRate: 7.1,
          confidence: 92.8,
          status: 'running',
        },
      ];

      setDeviceAnalytics(analytics);
      setUserBehavior(behavior);
      setABTestResults(abTests);
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    collectAnalytics();
  }, [collectAnalytics, selectedTimeRange]);

  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType) {
      case 'mobile':
        return <Smartphone className="h-5 w-5" />;
      case 'tablet':
        return <Tablet className="h-5 w-5" />;
      case 'desktop':
        return <Monitor className="h-5 w-5" />;
      default:
        return <Monitor className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-gray-600">Device performance insights and user behavior analytics</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="1d">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <Button onClick={collectAnalytics} disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Refresh Data'}
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Sessions</p>
                <p className="text-2xl font-bold">
                  {formatNumber(deviceAnalytics.reduce((sum, d) => sum + d.sessions, 0))}
                </p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(deviceAnalytics.reduce((sum, d) => sum + d.revenue, 0))}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Conversion Rate</p>
                <p className="text-2xl font-bold">
                  {(deviceAnalytics.reduce((sum, d) => sum + d.conversionRate, 0) / deviceAnalytics.length).toFixed(1)}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Page Views</p>
                <p className="text-2xl font-bold">
                  {formatNumber(deviceAnalytics.reduce((sum, d) => sum + d.pageViews, 0))}
                </p>
              </div>
              <Eye className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Device Performance Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Device Performance Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Device</th>
                  <th className="text-right py-3">Sessions</th>
                  <th className="text-right py-3">Conversion Rate</th>
                  <th className="text-right py-3">Avg. Session Duration</th>
                  <th className="text-right py-3">Bounce Rate</th>
                  <th className="text-right py-3">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {deviceAnalytics.map((data) => (
                  <tr key={data.deviceType} className="border-b">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        {getDeviceIcon(data.deviceType)}
                        <span className="capitalize font-medium">{data.deviceType}</span>
                      </div>
                    </td>
                    <td className="text-right py-3 font-mono">{formatNumber(data.sessions)}</td>
                    <td className="text-right py-3">
                      <Badge variant={data.conversionRate > 5 ? "default" : "secondary"}>
                        {data.conversionRate}%
                      </Badge>
                    </td>
                    <td className="text-right py-3 font-mono">{data.avgSessionDuration}m</td>
                    <td className="text-right py-3">
                      <Badge variant={data.bounceRate < 40 ? "default" : "destructive"}>
                        {data.bounceRate}%
                      </Badge>
                    </td>
                    <td className="text-right py-3 font-mono">{formatCurrency(data.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* User Behavior Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MousePointer className="h-5 w-5" />
              User Engagement by Device
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userBehavior.map((behavior) => (
                <div key={behavior.deviceType} className="border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    {getDeviceIcon(behavior.deviceType)}
                    <span className="font-medium capitalize">{behavior.deviceType}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Scroll Depth:</span>
                      <div className="font-mono">{behavior.avgScrollDepth}%</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Click Through:</span>
                      <div className="font-mono">{behavior.clickThroughRate}%</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Time on Page:</span>
                      <div className="font-mono">{behavior.timeOnPage}s</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Return Rate:</span>
                      <div className="font-mono">{behavior.returnVisitorRate}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              A/B Test Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {abTestResults.map((test, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{test.testName}</h4>
                    <Badge className={getStatusColor(test.status)}>
                      {test.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    {getDeviceIcon(test.deviceType)}
                    <span className="text-sm text-gray-600 capitalize">{test.deviceType}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Participants:</span>
                      <div className="font-mono">{formatNumber(test.participants)}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Conversion Rate:</span>
                      <div className="font-mono font-medium">{test.conversionRate}%</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Confidence:</span>
                      <div className="font-mono">{test.confidence}%</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Variant:</span>
                      <div className="text-xs">{test.variant}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ROI Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            ROI Analysis by Device
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deviceAnalytics.map((data) => {
              const revenuePerSession = data.revenue / data.sessions;
              const costPerSession = 0.5; // Simulated cost
              const roi = ((revenuePerSession - costPerSession) / costPerSession) * 100;
              
              return (
                <div key={data.deviceType} className="text-center p-4 border rounded-lg">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    {getDeviceIcon(data.deviceType)}
                    <span className="font-medium capitalize">{data.deviceType}</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="text-2xl font-bold text-green-600">
                        {roi.toFixed(1)}%
                      </div>
                      <div className="text-sm text-gray-600">ROI</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold">
                        {formatCurrency(revenuePerSession)}
                      </div>
                      <div className="text-sm text-gray-600">Revenue per Session</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold">
                        {formatCurrency(costPerSession)}
                      </div>
                      <div className="text-sm text-gray-600">Cost per Session</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
