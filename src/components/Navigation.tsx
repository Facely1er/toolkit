import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Gauge, 
  Lightbulb, 
  Rocket, 
  BookOpen, 
  Building2, 
  User, 
  Moon, 
  SunMoon, 
  Menu, 
  X,
  ClipboardList,
  Wrench,
  Headphones,
  ChevronDown,
  Layers,
  DollarSign,
  MessageSquare
} from 'lucide-react';
import { Button } from './ui/Button';
import { INTERNAL_ROUTES } from '../utils/navigation';
import { useTheme } from '../contexts/ThemeContext';

interface NavigationProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

interface NavItem {
  name: string;
  path: string;
  isActive?: (pathname: string) => boolean;
  icon: React.FC<any>;
  external: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ 
  mobileMenuOpen, 
  setMobileMenuOpen 
}) => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const darkMode = theme === 'dark';

  const navItems: NavItem[] = [
    { 
      name: 'Home', 
      path: '/',
      icon: Home, 
      external: false
    },
    { 
      name: 'Toolkit', 
      path: '/toolkit',
      icon: Wrench, 
      external: false
    },
    { 
      name: 'Documentation', 
      path: '/documentation',
      icon: BookOpen,
      external: false
    },
    { 
      name: 'Guides', 
      path: '/guides',
      icon: BookOpen,
      external: false
    },
    { 
      name: 'Support', 
      path: '/support',
      icon: Headphones,
      external: false
    }
  ];

  const handleMobileInternalClick = () => {
    setMobileMenuOpen(false);
  };

  const navigate = (path: string) => {
    window.location.href = path;
  };

  return (
    <nav className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border/50">
      <div className="container mx-auto">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center flex-shrink-0">
            <button 
              onClick={() => navigate(INTERNAL_ROUTES.HOME)} 
              className="flex items-center group cursor-pointer hover:opacity-80 transition-opacity"
              type="button"
            >
              <img 
                src="/cybercaution.png" 
                alt="CyberCaution Logo" 
                className="h-16 w-16 transform group-hover:scale-110 transition-transform" 
              />
              <div className="ml-2">
                <span className="text-xl font-bold text-foreground hidden md:block">CyberCaution™</span>
                <span className="text-xs text-muted-foreground hidden md:block">by ERMITS</span>
              </div>
            </button>
          </div>
          
          {/* Centered Navigation Items */}
          <div className="hidden sm:flex sm:justify-center sm:space-x-1">
            {navItems.map(item => (
              <Link 
                key={item.name}
                to={item.path} 
                className={`flex items-center transition-colors duration-200 px-3 py-2 text-sm font-medium rounded-md ${
                  location.pathname === item.path || (item.isActive && item.isActive(location.pathname))
                    ? 'text-primary bg-primary/5' 
                    : 'text-foreground hover:text-primary hover:bg-muted whitespace-nowrap'
                }`}
              >
                {item.icon && <item.icon className="h-4 w-4 mr-2" />}
                {item.name}
              </Link>
            ))}
          </div>
          
          {/* Right Actions */}
          <div className="flex items-center flex-shrink-0">
            <button
              onClick={toggleTheme}
              className="p-1 rounded-md text-foreground hover:text-primary transition-colors duration-200 mr-2"
              aria-label="Toggle dark mode"
              type="button"
            >
              {darkMode ? (
                <SunMoon className="h-5 w-5 hover:rotate-12 transition-transform" />
              ) : (
                <Moon className="h-5 w-5 hover:rotate-12 transition-transform" />
              )}
            </button>
            <a href="https://cybercaution.com/login" target="_blank" rel="noopener noreferrer">
              <Button variant="orange" className="ml-2 flex items-center" size="sm">
                <User className="mr-1 h-4 w-4" />
                Account
              </Button>
            </a>
            <button
              type="button"
              className="sm:hidden ml-4 inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="block h-6 w-6 transition-transform transform duration-200 rotate-90" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6 transition-transform transform duration-200" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div 
        className={`sm:hidden bg-card border-b border-border transition-all duration-300 ease-in-out overflow-hidden z-40 ${
          mobileMenuOpen ? 'max-h-[600px]' : 'max-h-0'
        }`}
      >
        <div className="container mx-auto py-2 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center px-3 py-2 text-base font-medium rounded-md ${
                location.pathname === item.path || (item.isActive && item.isActive(location.pathname))
                  ? 'text-primary bg-primary/5 dark:bg-primary/10' 
                  : 'text-foreground hover:bg-muted'
              }`}
              onClick={handleMobileInternalClick}
            >
              {item.icon && <item.icon className="h-4 w-4 mr-2" />}
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;