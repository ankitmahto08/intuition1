import React from 'react';
import { Code2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center space-x-2">
          <Code2 className="h-6 w-6 text-blue-600" />
          <span className="text-gray-600">© 2025 Intuition Builder. Empowering developers worldwide.</span>
        </div>
      </div>
    </footer>
  );
};