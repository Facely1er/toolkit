import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Wrench, Bell, Star } from 'lucide-react';
import { Button } from './ui/Button';

interface ComingSoonProps {
  toolName: string;
  description: string;
  expectedRelease?: string;
  features?: string[];
}

const ComingSoon: React.FC<ComingSoonProps> = ({
  toolName,
  description,
  expectedRelease = "Q1 2025",
  features = []
}) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        <div className="bg-primary/10 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          <Wrench className="h-12 w-12 text-primary" />
        </div>
        
        <h1 className="text-3xl font-bold text-foreground mb-4">
          {toolName}
        </h1>
        
        <p className="text-lg text-muted-foreground mb-6">
          {description}
        </p>

        <div className="bg-muted/30 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-center mb-4">
            <Clock className="h-5 w-5 text-primary mr-2" />
            <span className="font-semibold text-foreground">Expected Release: {expectedRelease}</span>
          </div>
          
          {features.length > 0 && (
            <div className="text-left max-w-md mx-auto">
              <h3 className="font-semibold text-foreground mb-3">Planned Features:</h3>
              <ul className="space-y-2">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Star className="w-4 h-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <Link to="/toolkit">
            <Button className="w-full sm:w-auto">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Toolkit
            </Button>
          </Link>
          
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="flex items-center justify-center mb-2">
              <Bell className="h-4 w-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                Get Notified When Available
              </span>
            </div>
            <p className="text-xs text-blue-700 dark:text-blue-300">
              Follow our updates or contact support to learn more about upcoming releases
            </p>
            <div className="flex gap-2 mt-3 justify-center">
              <a href="https://cybercaution.com/updates" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">
                  Subscribe to Updates
                </Button>
              </a>
              <Link to="/support">
                <Button variant="outline" size="sm">
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;