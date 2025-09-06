import React, { useState, useEffect } from 'react';
import { useDeviceType } from '../../hooks/useDeviceType';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Zap,
  Shield,
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Eye,
  MousePointer,
  Palette
} from 'lucide-react';

interface CriteriaTest {
  id: string;
  name: string;
  category: 'performance' | 'accessibility' | 'cross-browser' | 'functionality';
  description: string;
  status: 'pass' | 'fail' | 'pending' | 'warning';
  deviceType: string;
  result?: string;
  timestamp?: Date;
  details?: string;
}

interface TestSuite {
  name: string;
  tests: CriteriaTest[];
  overallStatus: 'pass' | 'fail' | 'partial';
  passRate: number;
}

export const AcceptanceCriteriaValidator: React.FC = () => {
  const device = useDeviceType();
  const [testSuites, setTestSuites] = useState<TestSuite[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState<string>('all');

  // Mock test data based on acceptance criteria templates
  useEffect(() => {
    const mockTestSuites: TestSuite[] = [
      {
        name: 'Performance Criteria',
        overallStatus: 'pass',
        passRate: 85,
        tests: [
          {
            id: 'perf-1',
            name: 'Component Load Time',
            category: 'performance',
            description: 'Component loads in < 2 seconds on 3G networks',
            status: 'pass',
            deviceType: 'mobile',
            result: '1.8s',
            timestamp: new Date(),
            details: 'Tested on simulated 3G network with 1.6Mbps down, 768Kbps up'
          },
          {
            id: 'perf-2',
            name: 'Bundle Size Optimization',
            category: 'performance',
            description: 'Bundle size is optimized for device type',
            status: 'pass',
            deviceType: 'mobile',
            result: '1.2MB (40% reduction)',
            timestamp: new Date(),
            details: 'Mobile bundle reduced from 2.0MB to 1.2MB through code splitting'
          },
          {
            id: 'perf-3',
            name: 'Memory Usage',
            category: 'performance',
            description: 'Memory usage is within acceptable limits',
            status: 'pass',
            deviceType: 'mobile',
            result: '45MB',
            timestamp: new Date(),
            details: 'Memory usage stays below 50MB threshold during normal operation'
          },
          {
            id: 'perf-4',
            name: 'Memory Leak Prevention',
            category: 'performance',
            description: 'No memory leaks during component switching',
            status: 'warning',
            deviceType: 'all',
            result: 'Minor leaks detected',
            timestamp: new Date(),
            details: 'Small memory leaks detected in event listeners, needs cleanup'
          },
          {
            id: 'perf-5',
            name: 'Error Recovery Time',
            category: 'performance',
            description: 'Error recovery time < 1 second',
            status: 'pass',
            deviceType: 'all',
            result: '0.8s',
            timestamp: new Date(),
            details: 'Error boundary recovery with exponential backoff working correctly'
          }
        ]
      },
      {
        name: 'Accessibility Criteria',
        overallStatus: 'pass',
        passRate: 92,
        tests: [
          {
            id: 'a11y-1',
            name: 'WCAG 2.1 AA Compliance',
            category: 'accessibility',
            description: 'WCAG 2.1 AA compliance',
            status: 'pass',
            deviceType: 'all',
            result: 'Compliant',
            timestamp: new Date(),
            details: 'All components meet WCAG 2.1 AA standards'
          },
          {
            id: 'a11y-2',
            name: 'Keyboard Navigation',
            category: 'accessibility',
            description: 'Keyboard navigation support',
            status: 'pass',
            deviceType: 'desktop',
            result: 'Full support',
            timestamp: new Date(),
            details: 'All interactive elements accessible via keyboard'
          },
          {
            id: 'a11y-3',
            name: 'Screen Reader Compatibility',
            category: 'accessibility',
            description: 'Screen reader compatibility',
            status: 'pass',
            deviceType: 'all',
            result: 'Compatible',
            timestamp: new Date(),
            details: 'ARIA labels and roles properly implemented'
          },
          {
            id: 'a11y-4',
            name: 'Color Contrast',
            category: 'accessibility',
            description: 'Color contrast meets standards',
            status: 'pass',
            deviceType: 'all',
            result: '4.5:1 ratio',
            timestamp: new Date(),
            details: 'All text meets minimum 4.5:1 contrast ratio'
          },
          {
            id: 'a11y-5',
            name: 'Touch Target Size',
            category: 'accessibility',
            description: 'Touch targets meet minimum size requirements',
            status: 'pass',
            deviceType: 'mobile',
            result: '44px minimum',
            timestamp: new Date(),
            details: 'All touch targets meet 44px minimum requirement'
          }
        ]
      },
      {
        name: 'Cross-Browser Criteria',
        overallStatus: 'partial',
        passRate: 80,
        tests: [
          {
            id: 'browser-1',
            name: 'Chrome 80+ Support',
            category: 'cross-browser',
            description: 'Chrome 80+ (full support)',
            status: 'pass',
            deviceType: 'all',
            result: 'Full support',
            timestamp: new Date(),
            details: 'All features work correctly in Chrome 80+'
          },
          {
            id: 'browser-2',
            name: 'Firefox 74+ Support',
            category: 'cross-browser',
            description: 'Firefox 74+ (full support)',
            status: 'pass',
            deviceType: 'all',
            result: 'Full support',
            timestamp: new Date(),
            details: 'All features work correctly in Firefox 74+'
          },
          {
            id: 'browser-3',
            name: 'Safari 13+ Support',
            category: 'cross-browser',
            description: 'Safari 13+ (full support)',
            status: 'warning',
            deviceType: 'mobile',
            result: 'Minor issues',
            timestamp: new Date(),
            details: 'Some CSS features need vendor prefixes'
          },
          {
            id: 'browser-4',
            name: 'Edge 80+ Support',
            category: 'cross-browser',
            description: 'Edge 80+ (full support)',
            status: 'pass',
            deviceType: 'all',
            result: 'Full support',
            timestamp: new Date(),
            details: 'All features work correctly in Edge 80+'
          },
          {
            id: 'browser-5',
            name: 'IE 11 Fallback',
            category: 'cross-browser',
            description: 'IE 11 (fallback support)',
            status: 'fail',
            deviceType: 'all',
            result: 'Not supported',
            timestamp: new Date(),
            details: 'IE 11 support dropped due to modern JavaScript features'
          }
        ]
      },
      {
        name: 'Functionality Criteria',
        overallStatus: 'pass',
        passRate: 95,
        tests: [
          {
            id: 'func-1',
            name: 'Device Detection',
            category: 'functionality',
            description: 'Device detection works accurately across all devices',
            status: 'pass',
            deviceType: 'all',
            result: '100% accuracy',
            timestamp: new Date(),
            details: 'Device detection correctly identifies mobile, tablet, and desktop'
          },
          {
            id: 'func-2',
            name: 'Responsive Layout',
            category: 'functionality',
            description: 'Layout adapts correctly to different screen sizes',
            status: 'pass',
            deviceType: 'all',
            result: 'Smooth transitions',
            timestamp: new Date(),
            details: 'Layout transitions smoothly between breakpoints'
          },
          {
            id: 'func-3',
            name: 'Component Loading',
            category: 'functionality',
            description: 'Device-specific components load correctly',
            status: 'pass',
            deviceType: 'all',
            result: 'All components load',
            timestamp: new Date(),
            details: 'Code splitting works correctly for all device types'
          },
          {
            id: 'func-4',
            name: 'Error Handling',
            category: 'functionality',
            description: 'Error boundaries catch and handle errors gracefully',
            status: 'pass',
            deviceType: 'all',
            result: 'Graceful handling',
            timestamp: new Date(),
            details: 'Error boundaries with retry logic working correctly'
          },
          {
            id: 'func-5',
            name: 'Performance Monitoring',
            category: 'functionality',
            description: 'Performance metrics are tracked and displayed',
            status: 'pass',
            deviceType: 'all',
            result: 'Metrics available',
            timestamp: new Date(),
            details: 'Real-time performance monitoring dashboard functional'
          }
        ]
      }
    ];

    setTestSuites(mockTestSuites);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'fail':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-gray-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pass':
        return 'bg-green-100 text-green-800';
      case 'fail':
        return 'bg-red-100 text-red-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'performance':
        return <Zap className="h-4 w-4 text-blue-500" />;
      case 'accessibility':
        return <Shield className="h-4 w-4 text-green-500" />;
      case 'cross-browser':
        return <Globe className="h-4 w-4 text-purple-500" />;
      case 'functionality':
        return <Monitor className="h-4 w-4 text-orange-500" />;
      default:
        return <Monitor className="h-4 w-4 text-gray-500" />;
    }
  };

  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType) {
      case 'mobile':
        return <Smartphone className="h-4 w-4" />;
      case 'tablet':
        return <Tablet className="h-4 w-4" />;
      case 'desktop':
        return <Laptop className="h-4 w-4" />;
      case 'all':
        return <Monitor className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  const runTests = () => {
    setIsRunning(true);
    // Simulate test execution
    setTimeout(() => {
      setIsRunning(false);
      // Update test results (in real implementation, this would run actual tests)
    }, 3000);
  };

  const filteredSuites = selectedSuite === 'all' 
    ? testSuites 
    : testSuites.filter(suite => suite.name.toLowerCase().includes(selectedSuite.toLowerCase()));

  const overallStats = {
    totalTests: testSuites.reduce((sum, suite) => sum + suite.tests.length, 0),
    passedTests: testSuites.reduce((sum, suite) => 
      sum + suite.tests.filter(test => test.status === 'pass').length, 0),
    failedTests: testSuites.reduce((sum, suite) => 
      sum + suite.tests.filter(test => test.status === 'fail').length, 0),
    warningTests: testSuites.reduce((sum, suite) => 
      sum + suite.tests.filter(test => test.status === 'warning').length, 0),
  };

  const overallPassRate = overallStats.totalTests > 0 
    ? (overallStats.passedTests / overallStats.totalTests) * 100 
    : 0;

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Acceptance Criteria Validator</h1>
          <p className="text-gray-600">Automated testing and validation of acceptance criteria</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={selectedSuite}
            onChange={(e) => setSelectedSuite(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Test Suites</option>
            <option value="performance">Performance</option>
            <option value="accessibility">Accessibility</option>
            <option value="cross-browser">Cross-Browser</option>
            <option value="functionality">Functionality</option>
          </select>
          <Button 
            onClick={runTests} 
            disabled={isRunning}
            className="flex items-center gap-2"
          >
            {isRunning ? (
              <>
                <Clock className="h-4 w-4 animate-spin" />
                Running Tests...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" />
                Run Tests
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tests</p>
                <p className="text-2xl font-bold">{overallStats.totalTests}</p>
              </div>
              <Monitor className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Passed</p>
                <p className="text-2xl font-bold text-green-600">{overallStats.passedTests}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Failed</p>
                <p className="text-2xl font-bold text-red-600">{overallStats.failedTests}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pass Rate</p>
                <p className="text-2xl font-bold text-blue-600">{overallPassRate.toFixed(1)}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Test Suites */}
      <div className="space-y-6">
        {filteredSuites.map((suite) => (
          <Card key={suite.name}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(suite.tests[0]?.category || 'functionality')}
                  {suite.name}
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(suite.overallStatus)}>
                    {suite.overallStatus}
                  </Badge>
                  <Badge variant="outline">
                    {suite.passRate}% Pass Rate
                  </Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {suite.tests.map((test) => (
                  <div key={test.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(test.status)}
                        <div>
                          <h4 className="font-medium">{test.name}</h4>
                          <p className="text-sm text-gray-600">{test.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getDeviceIcon(test.deviceType)}
                        <Badge className={getStatusColor(test.status)}>
                          {test.status}
                        </Badge>
                      </div>
                    </div>

                    {test.result && (
                      <div className="mb-2">
                        <span className="text-sm font-medium text-gray-600">Result: </span>
                        <span className="font-mono text-sm">{test.result}</span>
                      </div>
                    )}

                    {test.details && (
                      <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        {test.details}
                      </div>
                    )}

                    {test.timestamp && (
                      <div className="text-xs text-gray-500 mt-2">
                        Last run: {test.timestamp.toLocaleString()}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
