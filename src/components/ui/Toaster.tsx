import React from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useToast, Toast as ToastType } from '../../contexts/ToastContext';

type ToastProps = ToastType & { 
  onClose: (id: string) => void; 
};

const Toast: React.FC<ToastProps> = ({
  id,
  title,
  description,
  type = 'default',
  onClose
}) => {
  const getTypeClasses = () => {
    switch (type) {
      case 'success':
        return 'bg-secure-green/90 text-white';
      case 'error':
        return 'bg-critical-red/90 text-white';
      case 'warning':
        return 'bg-warning-amber/90 text-warning-foreground';
      case 'info':
        return 'bg-electric-blue/90 text-white';
      default:
        return 'bg-electric-blue/90 text-white';
    }
  };

  return (
    <div
      className={cn(
        'relative rounded-lg shadow-lg p-4 mb-3 animate-in slide-in-from-right',
        getTypeClasses()
      )}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-sm">{title}</h3>
          {description && (
            <p className="text-xs mt-1">{description}</p>
          )}
        </div>
        <button
          onClick={() => onClose(id)}
          className="ml-4 p-1 rounded-full hover:bg-white/20 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

const Toaster: React.FC = () => {
  const { toasts, removeToast } = useToast();

  const handleClose = (id: string) => {
    removeToast(id);
  };

  return (
    <div className="fixed top-4 right-4 z-50 w-72">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={handleClose}
        />
      ))}
    </div>
  );
};

// Global toast instance for direct usage
let globalToastInstance: any = null;

// Toast function that can be imported directly
export const toast = {
  success: (title: string, description?: string) => {
    if (globalToastInstance) {
      globalToastInstance.addToast({
        type: 'success',
        title,
        description
      });
    }
  },
  error: (title: string, description?: string) => {
    if (globalToastInstance) {
      globalToastInstance.addToast({
        type: 'error',
        title,
        description
      });
    }
  },
  warning: (title: string, description?: string) => {
    if (globalToastInstance) {
      globalToastInstance.addToast({
        type: 'warning',
        title,
        description
      });
    }
  },
  info: (title: string, description?: string) => {
    if (globalToastInstance) {
      globalToastInstance.addToast({
        type: 'info',
        title,
        description
      });
    }
  },
  default: (title: string, description?: string) => {
    if (globalToastInstance) {
      globalToastInstance.addToast({
        type: 'default',
        title,
        description
      });
    }
  }
};

// Component to register the global toast instance
export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const toastContext = useToast();

  React.useEffect(() => {
    globalToastInstance = toastContext;
  }, [toastContext]);

  return <>{children}</>;
};

// Export both named and default
export { Toaster };
export default Toaster;