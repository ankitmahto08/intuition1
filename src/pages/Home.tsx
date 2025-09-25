import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Lightbulb, FileText, Bug, BarChart3, TestTube, ArrowRight } from 'lucide-react';
import { FeatureCard } from '../components/FeatureCard';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const features = [
    {
      icon: Lightbulb,
      title: 'Stepwise Hints',
      description: 'Get progressive hints from general ideas to complete solutions',
      path: '/hints'
    },
    {
      icon: FileText,
      title: 'Code Explanation',
      description: 'Upload code and get detailed step-by-step explanations',
      path: '/explain'
    },
    {
      icon: Bug,
      title: 'Bug Detection',
      description: 'Find bugs in your code and get intelligent fix suggestions',
      path: '/bugs'
    },
    {
      icon: BarChart3,
      title: 'Complexity Analysis',
      description: 'Analyze time and space complexity with optimization tips',
      path: '/complexity'
    },
    {
      icon: TestTube,
      title: 'Test Case Generation',
      description: 'Automatically generate comprehensive test cases for your problems',
      path: '/testcases'
    }
  ];

  const handleFeatureClick = (path: string) => {
    if (user) {
      navigate(path);
    } else {
      navigate('/signin');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Build Your Coding
              <span className="text-blue-600 block">Intuition</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Improve your programming skills with AI-powered hints, explanations, bug detection, 
              complexity analysis, and automatic test case generation.
            </p>
            {!user && (
              <div className="flex justify-center space-x-4">
                <Button size="lg" onClick={() => navigate('/signup')}>
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => navigate('/signin')}>
                  Sign In
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Learning Tools</h2>
          <p className="text-lg text-gray-600">
            Everything you need to develop strong coding intuition and problem-solving skills
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              onClick={() => handleFeatureClick(feature.path)}
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Level Up?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Join thousands of developers who are improving their coding skills every day
            </p>
            {!user && (
              <Button size="lg" onClick={() => navigate('/signup')}>
                Start Learning Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};