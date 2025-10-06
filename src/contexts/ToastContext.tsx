import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Toast types
export interface Toast {
  id: string;
  title: string;
  description?: string;
  type?: 'default' | 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

// Action types
type ToastAction = 
  | { type: 'ADD_TOAST'; payload: Toast }
  | { type: 'REMOVE_TOAST'; payload: { id: string } }
  | { type: 'CLEAR_ALL' };

// State type
interface ToastState {
  toasts: Toast[];
}

// Initial state
const initialState: ToastState = {
  toasts: []
};

// Reducer
const toastReducer = (state: ToastState, action: ToastAction): ToastState => {
  switch (action.type) {
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [...state.toasts, action.payload]
      };
    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter(toast => toast.id !== action.payload.id)
      };
    case 'CLEAR_ALL':
      return {
        ...state,
        toasts: []
      };
    default:
      return state;
  }
};

// Context
interface ToastContextType {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => string;
  removeToast: (id: string) => void;
  clearAll: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Provider component
interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(toastReducer, initialState);

  const addToast = (toastData: Omit<Toast, 'id'>): string => {
    const id = `toast-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const toast: Toast = { id, ...toastData };
    
    dispatch({ type: 'ADD_TOAST', payload: toast });
    
    // Auto-remove toast after duration
    const duration = toastData.duration || 5000;
    setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', payload: { id } });
    }, duration);
    
    return id;
  };

  const removeToast = (id: string) => {
    dispatch({ type: 'REMOVE_TOAST', payload: { id } });
  };

  const clearAll = () => {
    dispatch({ type: 'CLEAR_ALL' });
  };

  const value: ToastContextType = {
    toasts: state.toasts,
    addToast,
    removeToast,
    clearAll
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
};

// Hook to use toast
export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// Convenience methods
export const toast = {
  success: (title: string, description?: string, duration?: number) => {
    // This will be implemented by the component using the context
    console.warn('toast.success: Please use useToast hook instead');
  },
  error: (title: string, description?: string, duration?: number) => {
    console.warn('toast.error: Please use useToast hook instead');
  },
  warning: (title: string, description?: string, duration?: number) => {
    console.warn('toast.warning: Please use useToast hook instead');
  },
  info: (title: string, description?: string, duration?: number) => {
    console.warn('toast.info: Please use useToast hook instead');
  }
};