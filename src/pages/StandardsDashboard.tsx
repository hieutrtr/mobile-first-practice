import React, { useState } from 'react';
import { useDeviceType } from '../hooks/useDeviceType';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { StoryPrioritization } from '../components/standards/StoryPrioritization';
import { AcceptanceCriteriaValidator } from '../components/standards/AcceptanceCriteriaValidator';
import { QualityAssurance } from '../components/standards/QualityAssurance';
import { 
  Target, 
  CheckCircle, 
  Shield, 
  ArrowLeft,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Users,
  Zap,
  Globe,
  FileText,
  GitBranch,
  Rocket
} from 'lucide-react';

type StandardsView = 'overview' | 'prioritization' | 'acceptance-criteria' | 'quality-assurance';

export const StandardsDashboard: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const device = useDeviceType();
  const [currentView, setCurrentView] = useState<StandardsView>('overview');

  const getDeviceIcon = () => {
    if (device.isMobile) return <Smartphone className="h-5 w-5" />;
    if (device.isTablet) return <Tablet className="h-5 w-5" />;
    return <Laptop className="h-5 w-5" />;
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'prioritization':
        return <StoryPrioritization />;
      case 'acceptance-criteria':
        return <AcceptanceCriteriaValidator />;
      case 'quality-assurance':
        return <QualityAssurance />;
      default:
        return (
          <div className="space-y-6">
            {/* Current Device Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getDeviceIcon()}
                  Standards & Quality Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {device.deviceType.toUpperCase()}
                    </div>
                    <div className="text-sm text-gray-600">Current Device</div>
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

            {/* Standards Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setCurrentView('prioritization')}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Story Prioritization</h3>
                      <p className="text-sm text-gray-600">User story management and prioritization matrix</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>MVP Stories:</span>
                      <Badge variant="outline" className="text-xs">6/6 Complete</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Phase 2:</span>
                      <Badge variant="outline" className="text-xs">4/4 Complete</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Phase 3:</span>
                      <Badge variant="outline" className="text-xs">1/2 Complete</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setCurrentView('acceptance-criteria')}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Acceptance Criteria</h3>
                      <p className="text-sm text-gray-600">Automated testing and validation</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Performance:</span>
                      <Badge variant="outline" className="text-xs">85% Pass</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Accessibility:</span>
                      <Badge variant="outline" className="text-xs">92% Pass</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Cross-Browser:</span>
                      <Badge variant="outline" className="text-xs">80% Pass</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setCurrentView('quality-assurance')}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Shield className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Quality Assurance</h3>
                      <p className="text-sm text-gray-600">Definition of Done checklist</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Development:</span>
                      <Badge variant="outline" className="text-xs">100% Complete</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>QA Testing:</span>
                      <Badge variant="outline" className="text-xs">80% Complete</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Deployment:</span>
                      <Badge variant="outline" className="text-xs">40% Complete</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setCurrentView('prioritization')}
                  >
                    <Target className="h-5 w-5" />
                    <span className="text-sm">Prioritization</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setCurrentView('acceptance-criteria')}
                  >
                    <CheckCircle className="h-5 w-5" />
                    <span className="text-sm">Acceptance Criteria</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2"
                    onClick={() => setCurrentView('quality-assurance')}
                  >
                    <Shield className="h-5 w-5" />
                    <span className="text-sm">Quality Assurance</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2"
                    onClick={() => window.location.reload()}
                  >
                    <Rocket className="h-5 w-5" />
                    <span className="text-sm">Refresh</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Standards Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle>Standards & Guidelines</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Story Prioritization</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Must Have (MVP): Critical functionality</li>
                      <li>• Should Have (Phase 2): Important features</li>
                      <li>• Could Have (Phase 3): Nice-to-have features</li>
                      <li>• Won't Have (Future): Out of scope</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Quality Standards</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Performance: Load time &lt; 2s, 90%+ test coverage</li>
                      <li>• Accessibility: WCAG 2.1 AA compliance</li>
                      <li>• Cross-Browser: Chrome, Firefox, Safari, Edge</li>
                      <li>• Documentation: Complete and up-to-date</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Definition of Ready & Done */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Definition of Ready
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>User story follows proper format</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Acceptance criteria are specific and testable</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Dependencies are identified and resolved</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Technical approach is defined</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Story is estimated and prioritized</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GitBranch className="h-5 w-5" />
                    Definition of Done
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>All acceptance criteria are met</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Code is reviewed and approved</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Unit tests pass with 90%+ coverage</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Performance benchmarks are met</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Documentation is updated</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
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
                <h1 className="text-2xl font-bold">Standards & Quality Dashboard</h1>
                <p className="text-gray-600">Story prioritization, acceptance criteria, and quality assurance</p>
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
                variant={currentView === 'prioritization' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('prioritization')}
              >
                Prioritization
              </Button>
              <Button
                variant={currentView === 'acceptance-criteria' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('acceptance-criteria')}
              >
                Acceptance Criteria
              </Button>
              <Button
                variant={currentView === 'quality-assurance' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('quality-assurance')}
              >
                Quality Assurance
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
