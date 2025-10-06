// src/components/layout/ToolLayout.tsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import { 
  Shield
} from 'lucide-react';

export const ToolLayout: React.FC = () => {
  return (
    <div className="relative flex h-full flex-col">
      {/* Main Content */}
      <div className="flex-1">
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );

}