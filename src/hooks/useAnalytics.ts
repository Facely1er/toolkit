import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { analytics, trackPageView } from '../utils/analytics';

// Hook for automatic page view tracking
export function usePageTracking() {
  const location = useLocation();

  useEffect(() => {
    // Track page view on route change
    trackPageView(location.pathname + location.search);
  }, [location]);
}

// Hook for tool usage tracking
export function useToolTracking(toolId: string) {
  useEffect(() => {
    // Track tool initialization
    analytics.trackToolUsage(toolId, 'Tool Opened');

    // Track tool session duration
    const startTime = Date.now();
    return () => {
      const duration = Date.now() - startTime;
      analytics.trackToolUsage(toolId, 'Tool Session', { duration });
    };
  }, [toolId]);

  const trackAction = (action: string, metadata?: any) => {
    analytics.trackToolUsage(toolId, action, metadata);
  };

  return { trackAction };
}

// Hook for performance monitoring
export function usePerformanceMonitoring() {
  useEffect(() => {
    // Monitor and report performance issues
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'navigation') {
          const navigation = entry as PerformanceNavigationTiming;
          
          // Track slow page loads (> 3 seconds)
          if (navigation.loadEventEnd - navigation.fetchStart > 3000) {
            analytics.trackEvent({
              category: 'Performance',
              action: 'Slow Page Load',
              value: Math.round(navigation.loadEventEnd - navigation.fetchStart),
              customParameters: {
                url: window.location.pathname,
                connection: (navigator as any).connection?.effectiveType
              }
            });
          }
        }
      });
    });

    observer.observe({ entryTypes: ['navigation'] });

    return () => observer.disconnect();
  }, []);
}