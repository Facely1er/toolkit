import React from 'react';
import { AlertCircle, CheckCircle2, Info, XCircle, AlertTriangle } from 'lucide-react';

// Alert variants configuration
const alertVariants = {
  default: {
    container: "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700",
    icon: Info,
    iconColor: "text-gray-500 dark:text-gray-400",
    title: "text-gray-900 dark:text-white",
    description: "text-gray-700 dark:text-gray-300"
  },
  info: {
    container: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
    icon: Info,
    iconColor: "text-blue-500 dark:text-blue-400",
    title: "text-blue-900 dark:text-blue-200",
    description: "text-blue-700 dark:text-blue-300"
  },
  success: {
    container: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
    icon: CheckCircle2,
    iconColor: "text-green-500 dark:text-green-400",
    title: "text-green-900 dark:text-green-200",
    description: "text-green-700 dark:text-green-300"
  },
  warning: {
    container: "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",
    icon: AlertTriangle,
    iconColor: "text-yellow-500 dark:text-yellow-400",
    title: "text-yellow-900 dark:text-yellow-200",
    description: "text-yellow-700 dark:text-yellow-300"
  },
  error: {
    container: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
    icon: XCircle,
    iconColor: "text-red-500 dark:text-red-400",
    title: "text-red-900 dark:text-red-200",
    description: "text-red-700 dark:text-red-300"
  },
  destructive: {
    container: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
    icon: AlertCircle,
    iconColor: "text-red-500 dark:text-red-400",
    title: "text-red-900 dark:text-red-200",
    description: "text-red-700 dark:text-red-300"
  }
};

// Main Alert component
export const Alert = ({ 
  children, 
  variant = "default", 
  className = "",
  showIcon = true,
  onDismiss
}) => {
  const variantStyles = alertVariants[variant] || alertVariants.default;
  const Icon = variantStyles.icon;

  return (
    <div className={`relative rounded-lg border p-4 ${variantStyles.container} ${className}`}>
      {showIcon && (
        <Icon className={`absolute left-4 top-4 h-5 w-5 ${variantStyles.iconColor}`} />
      )}
      <div className={showIcon ? "pl-8" : ""}>
        {children}
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className={`absolute right-4 top-4 rounded-lg p-1 hover:bg-black/5 dark:hover:bg-white/5 transition-colors ${variantStyles.title}`}
          aria-label="Dismiss alert"
        >
          <XCircle className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

// AlertTitle component
const AlertTitle = ({ children, className = "", variant = "default" }) => {
  const variantStyles = alertVariants[variant] || alertVariants.default;
  
  return (
    <h5 className={`mb-1 font-medium leading-none tracking-tight ${variantStyles.title} ${className}`}>
      {children}
    </h5>
  );
};

// AlertDescription component
export const AlertDescription = ({ children, className = "", variant = "default" }) => {
  const variantStyles = alertVariants[variant] || alertVariants.default;
  
  return (
    <div className={`text-sm ${variantStyles.description} ${className}`}>
      {children}
    </div>
  );
};

// Example usage component
const AlertExamples = () => {
  return (
    <div className="space-y-4 p-6">
      <Alert variant="default">
        <AlertTitle variant="default">Default Alert</AlertTitle>
        <AlertDescription variant="default">
          This is a default alert with neutral styling.
        </AlertDescription>
      </Alert>

      <Alert variant="info">
        <AlertTitle variant="info">Information</AlertTitle>
        <AlertDescription variant="info">
          This alert provides informational content to the user.
        </AlertDescription>
      </Alert>

      <Alert variant="success">
        <AlertTitle variant="success">Success!</AlertTitle>
        <AlertDescription variant="success">
          Your operation completed successfully.
        </AlertDescription>
      </Alert>

      <Alert variant="warning">
        <AlertTitle variant="warning">Warning</AlertTitle>
        <AlertDescription variant="warning">
          Please review this important information.
        </AlertDescription>
      </Alert>

      <Alert variant="error" onDismiss={() => console.log('Dismissed')}>
        <AlertTitle variant="error">Error</AlertTitle>
        <AlertDescription variant="error">
          An error occurred while processing your request.
        </AlertDescription>
      </Alert>
    </div>
  );
};

// Export all components
