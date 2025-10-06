import React from 'react';
import { AlertTriangle, RefreshCw, Home, ArrowLeft } from 'lucide-react';
import { Button } from './ui/Button';

interface ErrorFallbackProps {
  error?: Error;
  resetError?: () => void;
  showDetails?: boolean;
}

const ErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  resetError,
  showDetails = false
}) => {
  const handleRefresh = () => {
    if (resetError) {
      resetError();
    } else {
      window.location.reload();
    }
  };

  const handleGoHome = () => {
    window.location.href = '/toolkit';
  };

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="max-w-md w-full text-center">
        <div className="bg-red-100 dark:bg-red-900/20 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          <AlertTriangle className="h-12 w-12 text-red-600 dark:text-red-400" />
        </div>
        
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Oops! Something went wrong
        </h1>
        
        <p className="text-muted-foreground mb-8">
          We encountered an unexpected error. This has been automatically reported to our team.
        </p>

        {showDetails && error && (
          <details className="mb-6 text-left">
            <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground mb-2">
              Error Details
            </summary>
            <div className="bg-muted/30 p-3 rounded-lg text-xs font-mono break-all">
              <div className="text-red-600 dark:text-red-400 font-bold mb-2">
                {error.name}: {error.message}
              </div>
              {error.stack && (
                <pre className="whitespace-pre-wrap text-muted-foreground">
                  {error.stack}
                </pre>
              )}
            </div>
          </details>
        )}

        <div className="space-y-3">
          <Button 
            onClick={handleRefresh}
            className="w-full"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
          
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={handleGoBack}
              className="flex-1"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back
            </Button>
            
            <Button 
              variant="outline" 
              onClick={handleGoHome}
              className="flex-1"
            >
              <Home className="mr-2 h-4 w-4" />
              Home
            </Button>
          </div>
        </div>

        <div className="mt-8 text-xs text-muted-foreground">
          <p>Need help? Contact our support team at</p>
          <a 
            href="mailto:support@cybercaution.com" 
            className="text-primary hover:underline"
          >
            support@cybercaution.com
          </a>
        </div>
      </div>
    </div>
  );
};

export default ErrorFallback;