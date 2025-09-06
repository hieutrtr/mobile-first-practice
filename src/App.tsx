import React, { useState } from 'react';
import { DeviceProvider } from './contexts/DeviceProvider';
import { useDeviceType } from './hooks/useDeviceType';
import DeviceInfo from './components/DeviceInfo';
import MobileCatalog from './pages/MobileCatalog';
import TabletCatalog from './pages/TabletCatalog';
import DesktopCatalog from './pages/DesktopCatalog';
import PerformanceDemo from './pages/PerformanceDemo';
import { DeveloperDashboard } from './pages/DeveloperDashboard';
import { StandardsDashboard } from './pages/StandardsDashboard';
import './App.css';

/**
 * App Content Component
 * 
 * Contains the main app logic with navigation between different views
 */
const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'mobile-catalog' | 'tablet-catalog' | 'desktop-catalog' | 'performance-demo' | 'developer-dashboard' | 'standards-dashboard'>('home');

  const handleNavigate = (view: 'home' | 'mobile-catalog' | 'tablet-catalog' | 'desktop-catalog' | 'performance-demo' | 'developer-dashboard' | 'standards-dashboard') => {
    setCurrentView(view);
  };

  // Show mobile catalog if explicitly requested
  if (currentView === 'mobile-catalog') {
    return <MobileCatalog onBack={() => handleNavigate('home')} />;
  }

  // Show tablet catalog if explicitly requested
  if (currentView === 'tablet-catalog') {
    return <TabletCatalog onBack={() => handleNavigate('home')} />;
  }

  // Show desktop catalog if explicitly requested
  if (currentView === 'desktop-catalog') {
    return <DesktopCatalog onBack={() => handleNavigate('home')} />;
  }

  // Show performance demo if requested
  if (currentView === 'performance-demo') {
    return <PerformanceDemo onBack={() => handleNavigate('home')} />;
  }

  // Show developer dashboard if requested
  if (currentView === 'developer-dashboard') {
    return <DeveloperDashboard onBack={() => handleNavigate('home')} />;
  }

  // Show standards dashboard if requested
  if (currentView === 'standards-dashboard') {
    return <StandardsDashboard onBack={() => handleNavigate('home')} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Device Detection & Responsive Wrapper System
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive solution for building adaptive user interfaces that automatically 
            detect device characteristics and load optimized components for each device type.
          </p>
        </header>

        {/* Navigation */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Demo Applications</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <button
                onClick={() => handleNavigate('mobile-catalog')}
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left"
              >
                <h3 className="font-semibold text-gray-900 mb-2">📱 Mobile E-Commerce Catalog</h3>
                <p className="text-sm text-gray-600">
                  Touch-optimized product browsing with single-column layout, 
                  bottom navigation, and mobile-specific interactions.
                </p>
              </button>
              <button
                onClick={() => handleNavigate('tablet-catalog')}
                className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-left"
              >
                <h3 className="font-semibold text-gray-900 mb-2">📱 Tablet E-Commerce Catalog</h3>
                <p className="text-sm text-gray-600">
                  Two-column layout with product comparison, sidebar navigation, 
                  and hybrid touch/mouse interactions.
                </p>
              </button>
            </div>
            <div className="mt-4">
              <button
                onClick={() => handleNavigate('desktop-catalog')}
                className="p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors text-left w-full"
              >
                <h3 className="font-semibold text-gray-900 mb-2">💻 Desktop E-Commerce Catalog</h3>
                <p className="text-sm text-gray-600">
                  Multi-column layout with advanced filtering, 
                  comprehensive product comparison, and keyboard shortcuts.
                </p>
              </button>
            </div>
            
            <div className="mt-4">
              <button
                onClick={() => handleNavigate('performance-demo')}
                className="p-4 border border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors text-left w-full"
              >
                <h3 className="font-semibold text-gray-900 mb-2">⚡ Performance & UX Demo</h3>
                <p className="text-sm text-gray-600">
                  Fast loading, error handling, responsive design, 
                  and performance monitoring demonstrations.
                </p>
              </button>
            </div>
            
            <div className="mt-4">
              <button
                onClick={() => handleNavigate('developer-dashboard')}
                className="p-4 border border-gray-200 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition-colors text-left w-full"
              >
                <h3 className="font-semibold text-gray-900 mb-2">🛠️ Developer Dashboard</h3>
                <p className="text-sm text-gray-600">
                  Development tools, performance monitoring, analytics, 
                  and component testing utilities for developers and admins.
                </p>
              </button>
            </div>
            
            <div className="mt-4">
              <button
                onClick={() => handleNavigate('standards-dashboard')}
                className="p-4 border border-gray-200 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-colors text-left w-full"
              >
                <h3 className="font-semibold text-gray-900 mb-2">📋 Standards & Quality Dashboard</h3>
                <p className="text-sm text-gray-600">
                  Story prioritization, acceptance criteria validation, 
                  and quality assurance management for project standards.
                </p>
              </button>
            </div>
          </div>
        </div>

        <main className="max-w-4xl mx-auto">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Real-Time Device Detection
            </h2>
            <p className="text-gray-600 mb-6">
              The system automatically detects your device characteristics and provides 
              real-time information about screen size, touch capability, and device type.
            </p>
            <DeviceInfo />
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">1. Detection</h3>
                <p className="text-gray-600">
                  Automatically detects screen size, touch capability, and user agent to 
                  determine the optimal device type.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">2. Selection</h3>
                <p className="text-gray-600">
                  Selects the most appropriate component for the detected device type 
                  using intelligent component selection logic.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">3. Loading</h3>
                <p className="text-gray-600">
                  Loads device-specific code on-demand using React.lazy and code splitting 
                  for optimal performance.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Benefits
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• 40-60% smaller bundle sizes on mobile</li>
                  <li>• Faster initial load times</li>
                  <li>• Reduced memory usage</li>
                  <li>• Improved Time to Interactive (TTI)</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">User Experience</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Device-appropriate interactions</li>
                  <li>• Optimized layouts for each screen size</li>
                  <li>• Native-feeling navigation patterns</li>
                  <li>• Touch-optimized interfaces</li>
                </ul>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

/**
 * Main App Component
 * 
 * Wraps the app content with DeviceProvider for device detection
 */
function App() {
  return (
    <DeviceProvider
      breakpoints={{
        mobile: 768,
        tablet: 1024,
      }}
      enableUserAgentDetection={true}
      enableTouchDetection={true}
    >
      <AppContent />
    </DeviceProvider>
  );
}

export default App;
