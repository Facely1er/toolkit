import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface AccessibilityFeaturesProps {
  children: React.ReactNode;
}

const AccessibilityFeatures: React.FC<AccessibilityFeaturesProps> = ({ children }) => {
  const [announcements, setAnnouncements] = useState<string[]>([]);
  const [keyboardNavigation, setKeyboardNavigation] = useState(true);

  useEffect(() => {
    // Set up keyboard navigation
    const handleKeyboardNavigation = (event: KeyboardEvent) => {
      // Skip if user is typing in an input
      if (event.target instanceof HTMLInputElement || 
          event.target instanceof HTMLTextAreaElement ||
          event.target instanceof HTMLSelectElement) {
        return;
      }

      switch (event.key) {
        case '/':
          event.preventDefault();
          // Focus search bar if it exists
          const searchInput = document.querySelector('input[type="search"], input[placeholder*="search" i]') as HTMLInputElement;
          if (searchInput) {
            searchInput.focus();
            announce('Search focused. Start typing to search.');
          }
          break;
        case 'Escape':
          // Clear focus and close modals
          const activeElement = document.activeElement as HTMLElement;
          if (activeElement && activeElement.blur) {
            activeElement.blur();
          }
          // Close any open modals/dropdowns
          const closeButtons = document.querySelectorAll('[aria-label*="close" i], [aria-label*="dismiss" i]');
          closeButtons.forEach((button: any) => button.click?.());
          break;
        case 'h':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            // Navigate to home/toolkit
            window.location.href = '/toolkit';
          }
          break;
      }
    };

    if (keyboardNavigation) {
      document.addEventListener('keydown', handleKeyboardNavigation);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyboardNavigation);
    };
  }, [keyboardNavigation]);

  // Screen reader announcements
  const announce = (message: string) => {
    setAnnouncements(prev => [...prev, message]);
    
    // Remove announcement after it's been read
    setTimeout(() => {
      setAnnouncements(prev => prev.slice(1));
    }, 1000);
  };

  // Skip to main content link
  const SkipLink = () => (
    <a
      href="#main-content"
      className={cn(
        'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4',
        'bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium',
        'z-50 transition-all duration-200'
      )}
    >
      Skip to main content
    </a>
  );

  return (
    <>
      <SkipLink />
      
      {/* Live region for announcements */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcements.map((announcement, index) => (
          <div key={index}>{announcement}</div>
        ))}
      </div>

      {/* Main content wrapper */}
      <div id="main-content">
        {children}
      </div>

      {/* Keyboard shortcuts help */}
      <div className="sr-only" aria-label="Keyboard shortcuts available">
        Press slash (/) to focus search, Escape to close modals, Ctrl+H for home
      </div>
    </>
  );
};

export default AccessibilityFeatures;