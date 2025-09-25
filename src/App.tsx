import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Hints } from './pages/Hints';
import { Explain } from './pages/Explain';
import { Bugs } from './pages/Bugs';
import { Complexity } from './pages/Complexity';
import { TestCases } from './pages/TestCases';
import { SignIn } from './pages/Auth/SignIn';
import { SignUp } from './pages/Auth/SignUp';
import { NotFound } from './pages/NotFound';
import { useAuth } from './hooks/useAuth';

const queryClient = new QueryClient();

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/signin" replace />;
  }
  
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/hints" element={
              <ProtectedRoute>
                <Hints />
              </ProtectedRoute>
            } />
            <Route path="/explain" element={
              <ProtectedRoute>
                <Explain />
              </ProtectedRoute>
            } />
            <Route path="/bugs" element={
              <ProtectedRoute>
                <Bugs />
              </ProtectedRoute>
            } />
            <Route path="/complexity" element={
              <ProtectedRoute>
                <Complexity />
              </ProtectedRoute>
            } />
            <Route path="/testcases" element={
              <ProtectedRoute>
                <TestCases />
              </ProtectedRoute>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;