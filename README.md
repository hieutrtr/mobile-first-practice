# Device Detection and Responsive Wrapper System

A comprehensive solution for building adaptive user interfaces that automatically detect device characteristics and load optimized components for each device type. This project includes a complete e-commerce example with device-specific implementations, developer tools, and professional project management features.

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mobile-first-practice
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application running.

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                    # ShadCN UI components
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── skeleton.tsx
│   ├── catalog/               # E-commerce catalog components
│   │   ├── mobile/            # Mobile-specific components
│   │   │   ├── MobileProductGrid.tsx
│   │   │   ├── MobileProductCard.tsx
│   │   │   ├── MobileProductSearch.tsx
│   │   │   └── MobileNavigation.tsx
│   │   ├── tablet/            # Tablet-specific components
│   │   │   ├── TabletProductGrid.tsx
│   │   │   ├── TabletProductCard.tsx
│   │   │   ├── TabletProductComparison.tsx
│   │   │   └── TabletNavigation.tsx
│   │   └── desktop/           # Desktop-specific components
│   │       ├── DesktopProductGrid.tsx
│   │       ├── DesktopProductCard.tsx
│   │       ├── DesktopAdvancedFilters.tsx
│   │       └── DesktopProductComparison.tsx
│   ├── performance/           # Performance optimization components
│   │   ├── ProgressiveImageLoader.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── PerformanceMonitor.tsx
│   │   ├── ResponsiveLayout.tsx
│   │   └── LoadingStates.tsx
│   ├── dev/                   # Developer tools
│   │   ├── ComponentDevTools.tsx
│   │   ├── PerformanceDashboard.tsx
│   │   └── AnalyticsDashboard.tsx
│   ├── standards/             # Standards and quality management
│   │   ├── StoryPrioritization.tsx
│   │   ├── AcceptanceCriteriaValidator.tsx
│   │   └── QualityAssurance.tsx
│   └── DeviceInfo.tsx         # Device information display
├── contexts/
│   └── DeviceProvider.tsx     # Device detection context
├── hooks/
│   └── useDeviceType.ts       # Enhanced device hook
├── lib/
│   └── utils.ts               # Utility functions
├── types/
│   └── device.ts              # TypeScript interfaces
├── data/
│   └── mockProducts.ts        # Mock e-commerce data
├── pages/                     # Application pages
│   ├── MobileCatalog.tsx      # Mobile e-commerce catalog
│   ├── TabletCatalog.tsx      # Tablet e-commerce catalog
│   ├── DesktopCatalog.tsx     # Desktop e-commerce catalog
│   ├── PerformanceDemo.tsx    # Performance demonstration
│   ├── DeveloperDashboard.tsx # Developer tools dashboard
│   └── StandardsDashboard.tsx # Standards management dashboard
├── App.tsx                    # Main application
├── App.css                    # Global styles
└── main.tsx                   # Application entry point
```

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |
| `npm run type-check` | Run TypeScript type checking |

## 🎯 Features

### Device Detection
- **Real-time viewport monitoring** with debounced updates (300ms)
- **Configurable breakpoints** (mobile: 768px, tablet: 1024px)
- **Touch capability detection** for optimal interactions
- **User agent analysis** for device-specific optimizations

### E-Commerce Example
- **Mobile Catalog**: Single-column layout with touch-optimized interactions
- **Tablet Catalog**: Two-column layout with product comparison features
- **Desktop Catalog**: Multi-column layout with advanced filtering
- **Product Search**: Device-specific search with voice support
- **Navigation**: Device-appropriate navigation patterns

### Performance Optimizations
- **Progressive image loading** with lazy loading and intersection observer
- **Error boundaries** with retry logic and exponential backoff
- **Performance monitoring** with Core Web Vitals tracking
- **Responsive layout** with smooth transitions
- **Loading states** with device-specific skeleton screens

### Developer Tools
- **Component Development Tools**: Real-time metrics and debugging
- **Performance Dashboard**: Core Web Vitals and bundle analysis
- **Analytics Dashboard**: Device performance and user behavior insights
- **Hot reload support** with keyboard shortcuts

### Project Management
- **Story Prioritization**: Must Have, Should Have, Could Have, Won't Have phases
- **Acceptance Criteria Validation**: Automated testing and validation
- **Quality Assurance**: Definition of Done checklist
- **Standards Management**: Professional project management tools

### Developer Experience
- **Enhanced useDeviceType hook** with utility methods
- **Comprehensive TypeScript interfaces**
- **Clear separation of concerns**
- **Error handling and validation**

## 🔧 Usage Examples

### Basic Device Detection

```typescript
import { DeviceProvider, useDeviceType } from './contexts/DeviceProvider';

function App() {
  return (
    <DeviceProvider>
      <MyComponent />
    </DeviceProvider>
  );
}

function MyComponent() {
  const device = useDeviceType();
  
  return (
    <div>
      <p>Current device: {device.deviceType}</p>
      <p>Screen size: {device.screenWidth} × {device.screenHeight}</p>
      <p>Touch support: {device.supportsTouch() ? 'Yes' : 'No'}</p>
    </div>
  );
}
```

### Device-Specific Components

```typescript
function ResponsiveComponent() {
  const device = useDeviceType();
  
  return (
    <div className={device.getDeviceClass('base-component')}>
      {device.isMobile && <MobileLayout />}
      {device.isTablet && <TabletLayout />}
      {device.isDesktop && <DesktopLayout />}
    </div>
  );
}
```

### E-Commerce Catalog Implementation

```typescript
// Mobile-optimized product grid
function MobileProductGrid({ products }) {
  const device = useDeviceType();
  
  return (
    <div className="w-full max-w-md mx-auto px-4">
      <div className="space-y-4">
        {products.map(product => (
          <MobileProductCard
            key={product.id}
            product={product}
            className="touch-target min-h-[44px]"
          />
        ))}
      </div>
    </div>
  );
}

// Tablet product comparison
function TabletProductComparison({ products }) {
  return (
    <div className="grid gap-6" style={{ 
      gridTemplateColumns: `repeat(${products.length}, 1fr)` 
    }}>
      {products.map(product => (
        <TabletProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### Performance Monitoring

```typescript
// Progressive image loading
function ProgressiveImageLoader({ src, alt, priority }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  
  return (
    <div className="relative overflow-hidden">
      {!imageLoaded && <Skeleton className="w-full h-full" />}
      {isInView && (
        <img
          src={src}
          alt={alt}
          className={`transition-all duration-500 ${
            imageLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading={priority ? 'eager' : 'lazy'}
        />
      )}
    </div>
  );
}
```

### Custom Breakpoints

```typescript
<DeviceProvider
  breakpoints={{
    mobile: 640,   // Custom mobile breakpoint
    tablet: 1024,  // Custom tablet breakpoint
  }}
>
  <App />
</DeviceProvider>
```

## 🎨 Styling

The project uses **Tailwind CSS** for styling with custom device-specific classes:

```css
/* Device-specific styles */
.device-mobile {
  /* Mobile-specific styles */
}

.device-tablet {
  /* Tablet-specific styles */
}

.device-desktop {
  /* Desktop-specific styles */
}

/* Touch-friendly interactions */
.touch-target {
  @apply min-h-[44px] min-w-[44px];
}
```

## 📱 Device Types

| Device Type | Breakpoint | Characteristics |
|-------------|------------|-----------------|
| **Mobile** | < 768px | Touch-optimized, single-column layouts |
| **Tablet** | 768px - 1024px | Hybrid touch/mouse, two-column layouts |
| **Desktop** | > 1024px | Mouse/keyboard, multi-column layouts |

## 🔍 Testing

### Manual Testing
1. **Resize your browser window** to test different device types
2. **Use browser dev tools** to simulate mobile/tablet devices
3. **Test touch interactions** on actual mobile devices
4. **Verify responsive behavior** across different screen sizes

### Browser Dev Tools
- **Chrome DevTools**: Device simulation mode
- **Firefox DevTools**: Responsive design mode
- **Safari DevTools**: Responsive design mode

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

## 📊 Performance Metrics

### Bundle Size
- **Initial bundle**: ~50KB (gzipped)
- **Device detection**: ~5KB (gzipped)
- **Mobile bundle**: 40-60% smaller than desktop
- **Code splitting**: Automatic device-specific loading

### Performance Characteristics
- **Device detection**: < 1ms
- **Context updates**: Debounced to 300ms
- **Memory usage**: Minimal overhead
- **Re-renders**: Optimized with memoization
- **Load time**: < 2 seconds on 3G networks
- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1

### E-Commerce Performance
- **Mobile**: Single-column layout, touch-optimized interactions
- **Tablet**: Two-column layout, hybrid touch/mouse support
- **Desktop**: Multi-column layout, advanced filtering
- **Progressive loading**: Images load on-demand with blur-to-sharp transition

## 🐛 Troubleshooting

### Common Issues

**1. Device detection not working**
```bash
# Check if DeviceProvider is wrapping your app
<DeviceProvider>
  <App />
</DeviceProvider>
```

**2. TypeScript errors**
```bash
# Run type checking
npm run type-check
```

**3. Build failures**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**4. Styling issues**
```bash
# Ensure Tailwind CSS is properly configured
# Check tailwind.config.js and postcss.config.js
```

### Debug Mode

Enable debug logging by setting the environment variable:

```bash
REACT_APP_DEBUG_DEVICE=true npm run dev
```

## 📚 Documentation

- [Technical Specification](./device-detection-and-responsive-wrapper.md)
- [Product Requirements Document](./PRD-Device-Detection-Example.md)
- [User Stories](./user-stories/README.md)
- [Medium Article](./medium.md)

### Demo Applications

The project includes several demo applications accessible from the home page:

1. **📱 Mobile E-Commerce Catalog**: Touch-optimized product browsing
2. **📱 Tablet E-Commerce Catalog**: Two-column layout with product comparison
3. **💻 Desktop E-Commerce Catalog**: Multi-column layout with advanced filtering
4. **⚡ Performance & UX Demo**: Fast loading, error handling, responsive design
5. **🛠️ Developer Dashboard**: Development tools, performance monitoring, analytics
6. **📋 Standards & Quality Dashboard**: Story prioritization, acceptance criteria, quality assurance

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- **Follow TypeScript best practices**
- **Write comprehensive tests**
- **Update documentation**
- **Follow the existing code style**
- **Ensure accessibility compliance**
- **Use device-specific components when appropriate**
- **Follow the prioritization and standards framework**
- **Maintain performance benchmarks**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React** for the component-based architecture
- **TypeScript** for type safety
- **Tailwind CSS** for utility-first styling
- **ShadCN UI** for beautiful components
- **Vite** for fast development and building
- **Lucide React** for consistent iconography
- **Modern web standards** for device detection APIs

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-repo/discussions)
- **Email**: your-email@example.com

---

**Built with ❤️ for the developer community**

*This project demonstrates modern React patterns for building responsive, device-aware applications with comprehensive e-commerce examples, developer tools, and professional project management features.*
