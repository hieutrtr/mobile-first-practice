# Device Detection and Responsive Wrapper System

A comprehensive solution for building adaptive user interfaces that automatically detect device characteristics and load optimized components for each device type.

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
│   │   └── badge.tsx
│   └── DeviceInfo.tsx         # Device information display
├── contexts/
│   └── DeviceProvider.tsx     # Device detection context
├── hooks/
│   └── useDeviceType.ts       # Enhanced device hook
├── lib/
│   └── utils.ts               # Utility functions
├── types/
│   └── device.ts              # TypeScript interfaces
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

### Performance Optimizations
- **Memoized device context** to prevent unnecessary re-renders
- **Debounced resize events** for smooth performance
- **Type-safe device detection** with TypeScript
- **Efficient device type calculation**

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

### Device-Specific Styling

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
- **No runtime dependencies** for device detection

### Performance Characteristics
- **Device detection**: < 1ms
- **Context updates**: Debounced to 300ms
- **Memory usage**: Minimal overhead
- **Re-renders**: Optimized with memoization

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

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React** for the component-based architecture
- **TypeScript** for type safety
- **Tailwind CSS** for utility-first styling
- **ShadCN UI** for beautiful components
- **Vite** for fast development and building

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-repo/discussions)
- **Email**: your-email@example.com

---

**Built with ❤️ for the developer community**

*This project demonstrates modern React patterns for building responsive, device-aware applications.*
