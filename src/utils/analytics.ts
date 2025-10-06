// Analytics and monitoring utilities for production

interface AnalyticsEvent {
  category: string;
  action: string;
  label?: string;
  value?: number;
  customParameters?: Record<string, any>;
}

interface PerformanceMetric {
  name: string;
  value: number;
  delta?: number;
  id?: string;
}

class Analytics {
  private static instance: Analytics;
  private isEnabled: boolean = false;
  private userId: string | null = null;
  private sessionId: string;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.isEnabled = process.env.NODE_ENV === 'production';
    this.initializeAnalytics();
  }

  static getInstance(): Analytics {
    if (!Analytics.instance) {
      Analytics.instance = new Analytics();
    }
    return Analytics.instance;
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private initializeAnalytics() {
    // Initialize analytics tracking
    if (this.isEnabled) {
      this.trackPageView(window.location.pathname);
      this.setupPerformanceMonitoring();
      this.setupErrorTracking();
    }
  }

  // Track page views
  trackPageView(path: string, title?: string) {
    if (!this.isEnabled) return;

    this.trackEvent({
      category: 'Navigation',
      action: 'Page View',
      label: path,
      customParameters: {
        page_title: title || document.title,
        page_location: window.location.href,
        session_id: this.sessionId,
        user_id: this.userId
      }
    });
  }

  // Track user interactions
  trackEvent(event: AnalyticsEvent) {
    if (!this.isEnabled) return;

    try {
      // Send to analytics service (replace with your analytics provider)
      const analyticsData = {
        ...event,
        timestamp: new Date().toISOString(),
        session_id: this.sessionId,
        user_id: this.userId,
        user_agent: navigator.userAgent,
        referrer: document.referrer,
        ...event.customParameters
      };

      // Example: Send to Google Analytics 4
      if (typeof gtag !== 'undefined') {
        gtag('event', event.action, {
          event_category: event.category,
          event_label: event.label,
          value: event.value,
          custom_parameters: event.customParameters
        });
      }

      // Example: Send to custom analytics endpoint
      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(analyticsData)
      }).catch(err => console.warn('Analytics tracking failed:', err));

    } catch (error) {
      console.warn('Analytics tracking error:', error);
    }
  }

  // Track tool usage
  trackToolUsage(toolId: string, action: string, metadata?: any) {
    this.trackEvent({
      category: 'Tool Usage',
      action: action,
      label: toolId,
      customParameters: {
        tool_id: toolId,
        ...metadata
      }
    });
  }

  // Track resource downloads
  trackDownload(resourceId: string, resourceType: string, fileName?: string) {
    this.trackEvent({
      category: 'Downloads',
      action: 'Resource Download',
      label: resourceId,
      customParameters: {
        resource_type: resourceType,
        file_name: fileName
      }
    });
  }

  // Track search queries
  trackSearch(query: string, results: number, filters?: any) {
    this.trackEvent({
      category: 'Search',
      action: 'Search Query',
      label: query,
      value: results,
      customParameters: {
        search_query: query,
        results_count: results,
        filters: filters
      }
    });
  }

  // Performance monitoring
  private setupPerformanceMonitoring() {
    // Web Vitals tracking
    if ('PerformanceObserver' in window) {
      // Largest Contentful Paint
      new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          this.trackPerformanceMetric({
            name: 'LCP',
            value: entry.startTime
          });
        });
      }).observe({ entryTypes: ['largest-contentful-paint'] });

      // First Input Delay
      new PerformanceObserver((list) => {
        list.getEntries().forEach((entry: any) => {
          this.trackPerformanceMetric({
            name: 'FID',
            value: entry.processingStart - entry.startTime
          });
        });
      }).observe({ entryTypes: ['first-input'] });

      // Cumulative Layout Shift
      new PerformanceObserver((list) => {
        let clsValue = 0;
        list.getEntries().forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        this.trackPerformanceMetric({
          name: 'CLS',
          value: clsValue
        });
      }).observe({ entryTypes: ['layout-shift'] });
    }

    // Track page load time
    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      this.trackPerformanceMetric({
        name: 'Page Load Time',
        value: navigation.loadEventEnd - navigation.fetchStart
      });
    });
  }

  private trackPerformanceMetric(metric: PerformanceMetric) {
    this.trackEvent({
      category: 'Performance',
      action: 'Web Vital',
      label: metric.name,
      value: Math.round(metric.value),
      customParameters: {
        metric_name: metric.name,
        metric_value: metric.value,
        metric_id: metric.id
      }
    });
  }

  // Error tracking
  private setupErrorTracking() {
    window.addEventListener('error', (event) => {
      this.trackError({
        message: event.error?.message || event.message,
        stack: event.error?.stack,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        type: 'javascript_error'
      });
    });

    window.addEventListener('unhandledrejection', (event) => {
      this.trackError({
        message: event.reason?.message || 'Unhandled Promise Rejection',
        stack: event.reason?.stack,
        type: 'promise_rejection'
      });
    });
  }

  private trackError(error: any) {
    this.trackEvent({
      category: 'Errors',
      action: 'JavaScript Error',
      label: error.message,
      customParameters: {
        error_message: error.message,
        error_stack: error.stack,
        error_filename: error.filename,
        error_lineno: error.lineno,
        error_colno: error.colno,
        error_type: error.type
      }
    });
  }

  // User identification
  setUserId(userId: string) {
    this.userId = userId;
  }

  // Enable/disable tracking
  setTrackingEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }
}

// Export singleton instance
export const analytics = Analytics.getInstance();

// Convenience functions
export const trackPageView = (path: string, title?: string) => 
  analytics.trackPageView(path, title);

export const trackEvent = (event: AnalyticsEvent) => 
  analytics.trackEvent(event);

export const trackToolUsage = (toolId: string, action: string, metadata?: any) => 
  analytics.trackToolUsage(toolId, action, metadata);

export const trackDownload = (resourceId: string, resourceType: string, fileName?: string) => 
  analytics.trackDownload(resourceId, resourceType, fileName);

export const trackSearch = (query: string, results: number, filters?: any) => 
  analytics.trackSearch(query, results, filters);

export default analytics;