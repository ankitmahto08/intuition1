import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Code2, User, LogOut } from 'lucide-react';
import { Button } from './ui/Button';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../hooks/useAuth';

export const Navbar: React.FC = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Code2 className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Intuition Builder</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            {!loading && user ? (
              <>
                <div className="hidden md:flex items-center space-x-4">
                  <Link to="/hints" className="text-gray-700 hover:text-blue-600 transition-colors">
                    Hints
                  </Link>
                  <Link to="/explain" className="text-gray-700 hover:text-blue-600 transition-colors">
                    Explain
                  </Link>
                  <Link to="/bugs" className="text-gray-700 hover:text-blue-600 transition-colors">
                    Bug Finder
                  </Link>
                  <Link to="/complexity" className="text-gray-700 hover:text-blue-600 transition-colors">
                    Complexity
                  </Link>
                  <Link to="/testcases" className="text-gray-700 hover:text-blue-600 transition-colors">
                    Test Cases
                  </Link>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-gray-600" />
                  <span className="text-sm text-gray-700">{user.email}</span>
                  <Button variant="ghost" size="sm" onClick={handleSignOut}>
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/signin">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};