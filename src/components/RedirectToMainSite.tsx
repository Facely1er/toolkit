import React, { useEffect } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

interface RedirectToMainSiteProps {
  to: string;
  delay?: number;
  showMessage?: boolean;
}

const RedirectToMainSite: React.FC<RedirectToMainSiteProps> = ({ 
  to, 
  delay = 3000,
  showMessage = true 
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = to;
    }, delay);

    return () => clearTimeout(timer);
  }, [to, delay]);

  const handleImmediateRedirect = () => {
    window.location.href = to;
  };

  if (!showMessage) {
    // Immediate redirect for non-interactive cases
    useEffect(() => {
      window.location.href = to;
    }, [to]);
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md w-full text-center p-6">
        <div className="bg-primary/10 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          <ExternalLink className="h-12 w-12 text-primary" />
        </div>
        
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Redirecting to Main Site
        </h1>
        
        <p className="text-muted-foreground mb-6">
          This page is available on the main CyberCaution platform. You'll be automatically redirected in a few seconds.
        </p>

        <div className="space-y-4">
          <Button onClick={handleImmediateRedirect} className="w-full">
            <ExternalLink className="mr-2 h-4 w-4" />
            Go to Main Site Now
          </Button>
          
          <Button variant="outline" onClick={() => window.history.back()} className="w-full">
            <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
            Go Back
          </Button>
        </div>

        <div className="mt-6 text-xs text-muted-foreground">
          <p>Redirecting to: {to}</p>
        </div>
      </div>
    </div>
  );
};

export default RedirectToMainSite;