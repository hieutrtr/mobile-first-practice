import React from 'react';
import { DeviceProvider } from './contexts/DeviceProvider';
import DeviceInfo from './components/DeviceInfo';
import './App.css';

/**
 * Main App Component
 * 
 * Demonstrates the device detection system with a simple interface
 * that shows real-time device information and characteristics.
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
    </DeviceProvider>
  );
}

export default App;
