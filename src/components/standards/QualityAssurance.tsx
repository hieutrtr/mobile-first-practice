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
  Shield,
  Globe,
  Smartphone,
  Tablet,
  Laptop,
  Zap,
  Eye,
  Code,
  GitBranch,
  Rocket,
  Users,
  FileText,
  Lock
} from 'lucide-react';

interface QualityCheck {
  id: string;
  name: string;
  category: 'development' | 'testing' | 'deployment' | 'security' | 'documentation';
  description: string;
  status: 'completed' | 'in-progress' | 'pending' | 'failed';
  deviceType: string;
  result?: string;
  timestamp?: Date;
  details?: string;
  assignee?: string;
  priority: 'high' | 'medium' | 'low';
}

interface QualityPhase {
  name: string;
  checks: QualityCheck[];
  overallStatus: 'completed' | 'in-progress' | 'pending' | 'failed';
  completionRate: number;
  required: boolean;
}

export const QualityAssurance: React.FC = () => {
  const device = useDeviceType();
  const [qualityPhases, setQualityPhases] = useState<QualityPhase[]>([]);
  const [selectedPhase, setSelectedPhase] = useState<string>('all');
  const [isRunning, setIsRunning] = useState(false);

  // Mock data based on Definition of Done criteria
  useEffect(() => {
    const mockPhases: QualityPhase[] = [
      {
        name: 'Development Complete',
        required: true,
        overallStatus: 'completed',
        completionRate: 100,
        checks: [
          {
            id: 'dev-1',
            name: 'Acceptance Criteria Met',
            category: 'development',
            description: 'All acceptance criteria are met',
            status: 'completed',
            deviceType: 'all',
            result: 'All criteria verified',
            timestamp: new Date(),
            details: 'All user story acceptance criteria have been verified and met',
            assignee: 'Development Team',
            priority: 'high'
          },
          {
            id: 'dev-2',
            name: 'Code Review',
            category: 'development',
            description: 'Code is reviewed and approved',
            status: 'completed',
            deviceType: 'all',
            result: 'Approved by 2 reviewers',
            timestamp: new Date(),
            details: 'Code reviewed by senior developers and approved',
            assignee: 'Senior Developers',
            priority: 'high'
          },
          {
            id: 'dev-3',
            name: 'Unit Tests',
            category: 'testing',
            description: 'Unit tests pass with 90%+ coverage',
            status: 'completed',
            deviceType: 'all',
            result: '95% coverage',
            timestamp: new Date(),
            details: 'Unit tests achieve 95% code coverage, all tests passing',
            assignee: 'QA Team',
            priority: 'high'
          },
          {
            id: 'dev-4',
            name: 'Integration Tests',
            category: 'testing',
            description: 'Integration tests pass',
            status: 'completed',
            deviceType: 'all',
            result: 'All tests pass',
            timestamp: new Date(),
            details: 'All integration tests passing, API endpoints verified',
            assignee: 'QA Team',
            priority: 'high'
          },
          {
            id: 'dev-5',
            name: 'Performance Benchmarks',
            category: 'testing',
            description: 'Performance benchmarks are met',
            status: 'completed',
            deviceType: 'all',
            result: 'All benchmarks met',
            timestamp: new Date(),
            details: 'Load time < 2s, memory usage < 50MB, bundle size optimized',
            assignee: 'Performance Team',
            priority: 'medium'
          },
          {
            id: 'dev-6',
            name: 'Accessibility Requirements',
            category: 'testing',
            description: 'Accessibility requirements are met',
            status: 'completed',
            deviceType: 'all',
            result: 'WCAG 2.1 AA compliant',
            timestamp: new Date(),
            details: 'All components meet WCAG 2.1 AA accessibility standards',
            assignee: 'Accessibility Team',
            priority: 'high'
          }
        ]
      },
      {
        name: 'Quality Assurance',
        required: true,
        overallStatus: 'in-progress',
        completionRate: 80,
        checks: [
          {
            id: 'qa-1',
            name: 'Manual Testing',
            category: 'testing',
            description: 'Manual testing is complete',
            status: 'completed',
            deviceType: 'all',
            result: 'All scenarios tested',
            timestamp: new Date(),
            details: 'Manual testing completed across all device types and browsers',
            assignee: 'QA Team',
            priority: 'high'
          },
          {
            id: 'qa-2',
            name: 'Cross-Browser Testing',
            category: 'testing',
            description: 'Cross-browser testing is done',
            status: 'completed',
            deviceType: 'all',
            result: 'Chrome, Firefox, Safari, Edge tested',
            timestamp: new Date(),
            details: 'Tested on Chrome 80+, Firefox 74+, Safari 13+, Edge 80+',
            assignee: 'QA Team',
            priority: 'high'
          },
          {
            id: 'qa-3',
            name: 'Mobile Device Testing',
            category: 'testing',
            description: 'Mobile device testing is complete',
            status: 'in-progress',
            deviceType: 'mobile',
            result: 'iOS tested, Android in progress',
            timestamp: new Date(),
            details: 'iOS devices tested, Android testing in progress',
            assignee: 'Mobile QA Team',
            priority: 'high'
          },
          {
            id: 'qa-4',
            name: 'Performance Testing',
            category: 'testing',
            description: 'Performance testing is done',
            status: 'completed',
            deviceType: 'all',
            result: 'Core Web Vitals passed',
            timestamp: new Date(),
            details: 'LCP < 2.5s, FID < 100ms, CLS < 0.1',
            assignee: 'Performance Team',
            priority: 'medium'
          },
          {
            id: 'qa-5',
            name: 'Security Review',
            category: 'security',
            description: 'Security review is complete',
            status: 'pending',
            deviceType: 'all',
            result: 'Scheduled for review',
            timestamp: new Date(),
            details: 'Security review scheduled with security team',
            assignee: 'Security Team',
            priority: 'high'
          },
          {
            id: 'qa-6',
            name: 'Documentation Update',
            category: 'documentation',
            description: 'Documentation is updated',
            status: 'completed',
            deviceType: 'all',
            result: 'All docs updated',
            timestamp: new Date(),
            details: 'API documentation, user guides, and technical docs updated',
            assignee: 'Technical Writers',
            priority: 'medium'
          }
        ]
      },
      {
        name: 'Deployment Ready',
        required: true,
        overallStatus: 'pending',
        completionRate: 40,
        checks: [
          {
            id: 'deploy-1',
            name: 'Code Merge',
            category: 'deployment',
            description: 'Code is merged to main branch',
            status: 'completed',
            deviceType: 'all',
            result: 'Merged to main',
            timestamp: new Date(),
            details: 'All code merged to main branch with proper PR reviews',
            assignee: 'DevOps Team',
            priority: 'high'
          },
          {
            id: 'deploy-2',
            name: 'Build Success',
            category: 'deployment',
            description: 'Build passes successfully',
            status: 'completed',
            deviceType: 'all',
            result: 'Build successful',
            timestamp: new Date(),
            details: 'CI/CD pipeline build successful, no errors',
            assignee: 'DevOps Team',
            priority: 'high'
          },
          {
            id: 'deploy-3',
            name: 'Deployment Success',
            category: 'deployment',
            description: 'Deployment is successful',
            status: 'pending',
            deviceType: 'all',
            result: 'Scheduled for deployment',
            timestamp: new Date(),
            details: 'Deployment scheduled for next release window',
            assignee: 'DevOps Team',
            priority: 'high'
          },
          {
            id: 'deploy-4',
            name: 'Monitoring Configuration',
            category: 'deployment',
            description: 'Monitoring is configured',
            status: 'in-progress',
            deviceType: 'all',
            result: 'Basic monitoring active',
            timestamp: new Date(),
            details: 'Basic monitoring configured, advanced metrics in progress',
            assignee: 'DevOps Team',
            priority: 'medium'
          },
          {
            id: 'deploy-5',
            name: 'Rollback Plan',
            category: 'deployment',
            description: 'Rollback plan is ready',
            status: 'pending',
            deviceType: 'all',
            result: 'Plan documented',
            timestamp: new Date(),
            details: 'Rollback plan documented and tested',
            assignee: 'DevOps Team',
            priority: 'high'
          },
          {
            id: 'deploy-6',
            name: 'Stakeholder Approval',
            category: 'deployment',
            description: 'Stakeholder approval is received',
            status: 'pending',
            deviceType: 'all',
            result: 'Awaiting approval',
            timestamp: new Date(),
            details: 'Awaiting final approval from product manager and technical lead',
            assignee: 'Product Manager',
            priority: 'high'
          }
        ]
      }
    ];

    setQualityPhases(mockPhases);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-gray-500" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'development':
        return <Code className="h-4 w-4 text-blue-500" />;
      case 'testing':
        return <Eye className="h-4 w-4 text-green-500" />;
      case 'deployment':
        return <Rocket className="h-4 w-4 text-purple-500" />;
      case 'security':
        return <Shield className="h-4 w-4 text-red-500" />;
      case 'documentation':
        return <FileText className="h-4 w-4 text-orange-500" />;
      default:
        return <CheckCircle className="h-4 w-4 text-gray-500" />;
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
        return <Globe className="h-4 w-4" />;
      default:
        return <Globe className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const runQualityChecks = () => {
    setIsRunning(true);
    // Simulate quality check execution
    setTimeout(() => {
      setIsRunning(false);
      // Update quality check results (in real implementation, this would run actual checks)
    }, 3000);
  };

  const filteredPhases = selectedPhase === 'all' 
    ? qualityPhases 
    : qualityPhases.filter(phase => phase.name.toLowerCase().includes(selectedPhase.toLowerCase()));

  const overallStats = {
    totalChecks: qualityPhases.reduce((sum, phase) => sum + phase.checks.length, 0),
    completedChecks: qualityPhases.reduce((sum, phase) => 
      sum + phase.checks.filter(check => check.status === 'completed').length, 0),
    inProgressChecks: qualityPhases.reduce((sum, phase) => 
      sum + phase.checks.filter(check => check.status === 'in-progress').length, 0),
    pendingChecks: qualityPhases.reduce((sum, phase) => 
      sum + phase.checks.filter(check => check.status === 'pending').length, 0),
  };

  const overallCompletionRate = overallStats.totalChecks > 0 
    ? (overallStats.completedChecks / overallStats.totalChecks) * 100 
    : 0;

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Quality Assurance & Deployment</h1>
          <p className="text-gray-600">Definition of Done checklist and deployment readiness</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={selectedPhase}
            onChange={(e) => setSelectedPhase(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Phases</option>
            <option value="development">Development Complete</option>
            <option value="quality">Quality Assurance</option>
            <option value="deployment">Deployment Ready</option>
          </select>
          <Button 
            onClick={runQualityChecks} 
            disabled={isRunning}
            className="flex items-center gap-2"
          >
            {isRunning ? (
              <>
                <Clock className="h-4 w-4 animate-spin" />
                Running Checks...
              </>
            ) : (
              <>
                <Shield className="h-4 w-4" />
                Run Quality Checks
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
                <p className="text-sm text-gray-600">Total Checks</p>
                <p className="text-2xl font-bold">{overallStats.totalChecks}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{overallStats.completedChecks}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">{overallStats.inProgressChecks}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completion Rate</p>
                <p className="text-2xl font-bold text-purple-600">{overallCompletionRate.toFixed(1)}%</p>
              </div>
              <Zap className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quality Phases */}
      <div className="space-y-6">
        {filteredPhases.map((phase) => (
          <Card key={phase.name}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {phase.required && <Lock className="h-4 w-4 text-red-500" />}
                  {phase.name}
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(phase.overallStatus)}>
                    {phase.overallStatus}
                  </Badge>
                  <Badge variant="outline">
                    {phase.completionRate}% Complete
                  </Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {phase.checks.map((check) => (
                  <div key={check.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(check.status)}
                        <div>
                          <h4 className="font-medium">{check.name}</h4>
                          <p className="text-sm text-gray-600">{check.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getDeviceIcon(check.deviceType)}
                        <Badge className={getStatusColor(check.status)}>
                          {check.status}
                        </Badge>
                        <Badge className={getPriorityColor(check.priority)}>
                          {check.priority}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
                      {check.result && (
                        <div>
                          <span className="text-sm font-medium text-gray-600">Result: </span>
                          <span className="text-sm">{check.result}</span>
                        </div>
                      )}
                      {check.assignee && (
                        <div>
                          <span className="text-sm font-medium text-gray-600">Assignee: </span>
                          <span className="text-sm">{check.assignee}</span>
                        </div>
                      )}
                    </div>

                    {check.details && (
                      <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                        {check.details}
                      </div>
                    )}

                    {check.timestamp && (
                      <div className="text-xs text-gray-500 mt-2">
                        Last updated: {check.timestamp.toLocaleString()}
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
