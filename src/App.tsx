import React, { Suspense } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from './components/ui/Toaster';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { Analytics } from '@vercel/analytics/react';
import AppRoutes from './routes/AppRoutes';
import { ToastProvider } from './contexts/ToastContext';
import LoadingSpinner from './components/LoadingSpinner';
import { usePageTracking, usePerformanceMonitoring } from './hooks/useAnalytics';

// Loading component
const LoadingFallback: React.FC = () => (
  <LoadingSpinner 
    size="lg" 
    fullScreen 
    message="Loading CyberCaution Resources..." 
  />
);

// Component that uses the theme context
function AppContent() {
  const { darkMode, toggleDarkMode } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState<boolean>(false);
  
  // Track page views and performance
  usePageTracking();
  usePerformanceMonitoring();

  return (
    <ErrorBoundary>
      <ToastProvider>
        <Suspense fallback={<LoadingFallback />}>
          <AppRoutes
            toggleDarkMode={toggleDarkMode}
            darkMode={darkMode}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />
        </Suspense>
        <Toaster />
      </ToastProvider>
    </ErrorBoundary>
  );
}

// Main App component
function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
      <Analytics />
    </ThemeProvider>
  );
}

export default App;