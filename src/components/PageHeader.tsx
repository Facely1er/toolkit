import React from 'react';
import { cn } from '@/lib/utils';
import Breadcrumbs from './Breadcrumbs';

interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: {
    text: string;
    icon?: React.ComponentType<{ className?: string }>;
  };
  gradient?: string;
  children?: React.ReactNode;
  showBreadcrumbs?: boolean;
  breadcrumbItems?: Array<{
    label: string;
    href?: string;
    icon?: React.ComponentType<{ className?: string }>;
  }>;
  className?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  badge,
  gradient = "from-primary/10 to-accent/10",
  children,
  showBreadcrumbs = true,
  breadcrumbItems,
  className
}) => {
  return (
    <div className={cn("bg-gradient-to-br", gradient, "py-16", className)}>
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          {showBreadcrumbs && (
            <div className="mb-6">
              <Breadcrumbs items={breadcrumbItems} />
            </div>
          )}
          
          <div className="text-center">
            {badge && (
              <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                {badge.icon && <badge.icon className="w-4 h-4 mr-2" />}
                {badge.text}
              </div>
            )}
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              {title}
            </h1>
            
            {description && (
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                {description}
              </p>
            )}
            
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageHeader;