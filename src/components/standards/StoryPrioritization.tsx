import React, { useState, useEffect } from 'react';
import { useDeviceType } from '../../hooks/useDeviceType';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
  Shield,
  Globe
} from 'lucide-react';

interface UserStory {
  id: string;
  title: string;
  description: string;
  priority: 'must-have' | 'should-have' | 'could-have' | 'wont-have';
  phase: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'blocked';
  effort: 'low' | 'medium' | 'high' | 'epic';
  value: 'low' | 'medium' | 'high' | 'critical';
  dependencies: string[];
  acceptanceCriteria: string[];
  deviceTypes: string[];
  estimatedHours: number;
  actualHours?: number;
}

interface PrioritizationMatrix {
  stories: UserStory[];
  totalStories: number;
  completedStories: number;
  inProgressStories: number;
  blockedStories: number;
}

export const StoryPrioritization: React.FC = () => {
  const device = useDeviceType();
  const [stories, setStories] = useState<UserStory[]>([]);
  const [selectedPhase, setSelectedPhase] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'priority' | 'value' | 'effort' | 'status'>('priority');

  // Mock data for user stories based on the prioritization document
  useEffect(() => {
    const mockStories: UserStory[] = [
      // Must Have (MVP) - Phase 1
      {
        id: '1.1.1',
        title: 'Mobile Product Grid Display',
        description: 'Display products in a single-column layout optimized for mobile devices',
        priority: 'must-have',
        phase: 'MVP',
        status: 'completed',
        effort: 'medium',
        value: 'critical',
        dependencies: [],
        acceptanceCriteria: [
          'Single-column layout displays correctly on mobile screens',
          'Touch targets meet 44px minimum requirement',
          'Images load progressively with lazy loading',
          'Grid adapts to different mobile screen sizes'
        ],
        deviceTypes: ['mobile'],
        estimatedHours: 16,
        actualHours: 14
      },
      {
        id: '1.2.1',
        title: 'Tablet Product Grid Display',
        description: 'Display products in a two-column layout optimized for tablet devices',
        priority: 'must-have',
        phase: 'MVP',
        status: 'completed',
        effort: 'medium',
        value: 'critical',
        dependencies: [],
        acceptanceCriteria: [
          'Two-column layout displays correctly on tablet screens',
          'Hover effects work on both touch and mouse interactions',
          'Orientation changes are handled smoothly',
          'Product cards show enhanced information'
        ],
        deviceTypes: ['tablet'],
        estimatedHours: 20,
        actualHours: 18
      },
      {
        id: '1.3.1',
        title: 'Desktop Product Grid Display',
        description: 'Display products in a multi-column layout optimized for desktop devices',
        priority: 'must-have',
        phase: 'MVP',
        status: 'completed',
        effort: 'high',
        value: 'critical',
        dependencies: [],
        acceptanceCriteria: [
          'Multi-column layout displays correctly on desktop screens',
          'Advanced filtering sidebar is functional',
          'Keyboard navigation is fully supported',
          'Hover effects and animations are smooth'
        ],
        deviceTypes: ['desktop'],
        estimatedHours: 24,
        actualHours: 22
      },
      {
        id: '3.1.1',
        title: 'Fast Loading Experience',
        description: 'Implement progressive loading and performance optimizations',
        priority: 'must-have',
        phase: 'MVP',
        status: 'completed',
        effort: 'high',
        value: 'critical',
        dependencies: [],
        acceptanceCriteria: [
          'Initial page load time < 2 seconds on 3G',
          'Progressive image loading is implemented',
          'Code splitting reduces bundle size by 40-60%',
          'Core Web Vitals meet Google standards'
        ],
        deviceTypes: ['mobile', 'tablet', 'desktop'],
        estimatedHours: 32,
        actualHours: 28
      },
      {
        id: '3.1.2',
        title: 'Responsive Design Adaptation',
        description: 'Smooth transitions and layout adaptation across device types',
        priority: 'must-have',
        phase: 'MVP',
        status: 'completed',
        effort: 'medium',
        value: 'high',
        dependencies: [],
        acceptanceCriteria: [
          'Layout transitions are smooth during resize',
          'Device detection is accurate and fast',
          'Breakpoints are configurable',
          'No layout shifts during device switching'
        ],
        deviceTypes: ['mobile', 'tablet', 'desktop'],
        estimatedHours: 16,
        actualHours: 15
      },
      {
        id: '3.1.3',
        title: 'Error Handling and Recovery',
        description: 'Comprehensive error boundaries with retry logic',
        priority: 'must-have',
        phase: 'MVP',
        status: 'completed',
        effort: 'medium',
        value: 'high',
        dependencies: [],
        acceptanceCriteria: [
          'Error boundaries catch and display errors gracefully',
          'Retry logic with exponential backoff is implemented',
          'Error reporting is functional',
          'Recovery time < 1 second'
        ],
        deviceTypes: ['mobile', 'tablet', 'desktop'],
        estimatedHours: 12,
        actualHours: 10
      },
      // Should Have (Phase 2)
      {
        id: '1.1.2',
        title: 'Mobile Product Search',
        description: 'Prominent search functionality with voice support for mobile',
        priority: 'should-have',
        phase: 'Phase 2',
        status: 'completed',
        effort: 'medium',
        value: 'high',
        dependencies: ['1.1.1'],
        acceptanceCriteria: [
          'Search bar is prominently displayed',
          'Voice search is available on touch devices',
          'Search suggestions appear as user types',
          'Search results are relevant and fast'
        ],
        deviceTypes: ['mobile'],
        estimatedHours: 20,
        actualHours: 18
      },
      {
        id: '1.2.2',
        title: 'Tablet Product Comparison',
        description: 'Side-by-side product comparison for tablet devices',
        priority: 'should-have',
        phase: 'Phase 2',
        status: 'completed',
        effort: 'high',
        value: 'high',
        dependencies: ['1.2.1'],
        acceptanceCriteria: [
          'Up to 3 products can be compared simultaneously',
          'Comparison table is easy to read and navigate',
          'Add/remove products from comparison is intuitive',
          'Comparison data is comprehensive and accurate'
        ],
        deviceTypes: ['tablet'],
        estimatedHours: 24,
        actualHours: 22
      },
      {
        id: '1.3.2',
        title: 'Desktop Advanced Filtering',
        description: 'Comprehensive filtering system for desktop users',
        priority: 'should-have',
        phase: 'Phase 2',
        status: 'completed',
        effort: 'high',
        value: 'high',
        dependencies: ['1.3.1'],
        acceptanceCriteria: [
          'Multiple filter categories are available',
          'Filter combinations work correctly',
          'Filter state is preserved during navigation',
          'Filter results update in real-time'
        ],
        deviceTypes: ['desktop'],
        estimatedHours: 28,
        actualHours: 26
      },
      {
        id: '4.1.2',
        title: 'Performance Monitoring',
        description: 'Real-time performance metrics and monitoring dashboard',
        priority: 'should-have',
        phase: 'Phase 2',
        status: 'completed',
        effort: 'high',
        value: 'high',
        dependencies: ['3.1.1'],
        acceptanceCriteria: [
          'Real-time performance metrics are displayed',
          'Core Web Vitals are tracked and reported',
          'Bundle size analysis is available',
          'Error tracking and monitoring is functional'
        ],
        deviceTypes: ['mobile', 'tablet', 'desktop'],
        estimatedHours: 32,
        actualHours: 30
      },
      // Could Have (Phase 3)
      {
        id: '1.1.3',
        title: 'Mobile Product Details',
        description: 'Enhanced product detail pages for mobile',
        priority: 'could-have',
        phase: 'Phase 3',
        status: 'in-progress',
        effort: 'medium',
        value: 'medium',
        dependencies: ['1.1.1', '1.1.2'],
        acceptanceCriteria: [
          'Product details are easy to read on mobile',
          'Image gallery supports touch gestures',
          'Related products are suggested',
          'Add to cart functionality is prominent'
        ],
        deviceTypes: ['mobile'],
        estimatedHours: 16
      },
      {
        id: '4.2.1',
        title: 'Analytics and Insights',
        description: 'Comprehensive analytics dashboard for product managers',
        priority: 'could-have',
        phase: 'Phase 3',
        status: 'completed',
        effort: 'high',
        value: 'medium',
        dependencies: ['4.1.2'],
        acceptanceCriteria: [
          'Device performance analytics are available',
          'User behavior insights are displayed',
          'A/B testing results are tracked',
          'ROI analysis tools are functional'
        ],
        deviceTypes: ['mobile', 'tablet', 'desktop'],
        estimatedHours: 24,
        actualHours: 22
      },
      // Won't Have (Future)
      {
        id: 'future-1',
        title: 'Voice Search Integration',
        description: 'Advanced voice search capabilities across all devices',
        priority: 'wont-have',
        phase: 'Future',
        status: 'not-started',
        effort: 'epic',
        value: 'low',
        dependencies: ['1.1.2'],
        acceptanceCriteria: [
          'Voice search works across all device types',
          'Natural language processing is implemented',
          'Search accuracy is > 90%',
          'Voice commands are intuitive'
        ],
        deviceTypes: ['mobile', 'tablet', 'desktop'],
        estimatedHours: 80
      },
      {
        id: 'future-2',
        title: 'Augmented Reality Product Viewing',
        description: 'AR product visualization for mobile devices',
        priority: 'wont-have',
        phase: 'Future',
        status: 'not-started',
        effort: 'epic',
        value: 'low',
        dependencies: ['1.1.3'],
        acceptanceCriteria: [
          'AR product viewing works on mobile devices',
          '3D models are high quality and realistic',
          'AR experience is smooth and responsive',
          'Integration with product catalog is seamless'
        ],
        deviceTypes: ['mobile'],
        estimatedHours: 120
      }
    ];

    setStories(mockStories);
  }, []);

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'must-have':
        return <Target className="h-4 w-4 text-red-500" />;
      case 'should-have':
        return <TrendingUp className="h-4 w-4 text-orange-500" />;
      case 'could-have':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'wont-have':
        return <AlertTriangle className="h-4 w-4 text-gray-500" />;
      default:
        return <Star className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'blocked':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getEffortColor = (effort: string) => {
    switch (effort) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'epic':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getValueColor = (value: string) => {
    switch (value) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-blue-100 text-blue-800';
      case 'low':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredStories = stories.filter(story => 
    selectedPhase === 'all' || story.phase === selectedPhase
  );

  const sortedStories = [...filteredStories].sort((a, b) => {
    switch (sortBy) {
      case 'priority':
        const priorityOrder = { 'must-have': 1, 'should-have': 2, 'could-have': 3, 'wont-have': 4 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      case 'value':
        const valueOrder = { 'critical': 1, 'high': 2, 'medium': 3, 'low': 4 };
        return valueOrder[a.value] - valueOrder[b.value];
      case 'effort':
        const effortOrder = { 'low': 1, 'medium': 2, 'high': 3, 'epic': 4 };
        return effortOrder[a.effort] - effortOrder[b.effort];
      case 'status':
        const statusOrder = { 'completed': 1, 'in-progress': 2, 'blocked': 3, 'not-started': 4 };
        return statusOrder[a.status] - statusOrder[b.status];
      default:
        return 0;
    }
  });

  const getPhaseStats = () => {
    const phases = ['MVP', 'Phase 2', 'Phase 3', 'Future'];
    return phases.map(phase => {
      const phaseStories = stories.filter(story => story.phase === phase);
      const completed = phaseStories.filter(story => story.status === 'completed').length;
      const total = phaseStories.length;
      const progress = total > 0 ? (completed / total) * 100 : 0;
      
      return {
        phase,
        total,
        completed,
        progress,
        stories: phaseStories
      };
    });
  };

  const phaseStats = getPhaseStats();

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Story Prioritization & Standards</h1>
          <p className="text-gray-600">User story management with prioritization matrix and quality standards</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={selectedPhase}
            onChange={(e) => setSelectedPhase(e.target.value)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All Phases</option>
            <option value="MVP">MVP</option>
            <option value="Phase 2">Phase 2</option>
            <option value="Phase 3">Phase 3</option>
            <option value="Future">Future</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="priority">Sort by Priority</option>
            <option value="value">Sort by Value</option>
            <option value="effort">Sort by Effort</option>
            <option value="status">Sort by Status</option>
          </select>
        </div>
      </div>

      {/* Phase Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {phaseStats.map((stat) => (
          <Card key={stat.phase}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">{stat.phase}</h3>
                <Badge variant="outline">{stat.completed}/{stat.total}</Badge>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${stat.progress}%` }}
                />
              </div>
              <div className="text-sm text-gray-600">
                {stat.progress.toFixed(1)}% Complete
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stories List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            User Stories ({sortedStories.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sortedStories.map((story) => (
              <div key={story.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getPriorityIcon(story.priority)}
                    <div>
                      <h3 className="font-semibold text-lg">{story.title}</h3>
                      <p className="text-sm text-gray-600">{story.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(story.status)}
                    <Badge className={getEffortColor(story.effort)}>
                      {story.effort}
                    </Badge>
                    <Badge className={getValueColor(story.value)}>
                      {story.value}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <span className="text-sm font-medium text-gray-600">Story ID:</span>
                    <div className="font-mono text-sm">{story.id}</div>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Device Types:</span>
                    <div className="flex gap-1 mt-1">
                      {story.deviceTypes.map((type) => (
                        <Badge key={type} variant="outline" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Estimated Hours:</span>
                    <div className="font-mono text-sm">
                      {story.estimatedHours}h
                      {story.actualHours && (
                        <span className="text-gray-500"> (actual: {story.actualHours}h)</span>
                      )}
                    </div>
                  </div>
                </div>

                {story.acceptanceCriteria.length > 0 && (
                  <div className="mb-3">
                    <span className="text-sm font-medium text-gray-600">Acceptance Criteria:</span>
                    <ul className="mt-1 space-y-1">
                      {story.acceptanceCriteria.slice(0, 2).map((criteria, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                          {criteria}
                        </li>
                      ))}
                      {story.acceptanceCriteria.length > 2 && (
                        <li className="text-sm text-gray-500">
                          +{story.acceptanceCriteria.length - 2} more criteria...
                        </li>
                      )}
                    </ul>
                  </div>
                )}

                {story.dependencies.length > 0 && (
                  <div>
                    <span className="text-sm font-medium text-gray-600">Dependencies:</span>
                    <div className="flex gap-1 mt-1">
                      {story.dependencies.map((dep) => (
                        <Badge key={dep} variant="outline" className="text-xs">
                          {dep}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
