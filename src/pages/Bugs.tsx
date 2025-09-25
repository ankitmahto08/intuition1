import React, { useState } from 'react';
import { Bug, Send, AlertTriangle, CheckCircle } from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { bugsAPI } from '../services/api';

interface BugReport {
  line: number;
  issue: string;
  fix: string;
}

export const Bugs: React.FC = () => {
  const [code, setCode] = useState('');
  const [bugs, setBugs] = useState<BugReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFindBugs = async () => {
    if (!code.trim()) return;
    
    setLoading(true);
    setError('');
    
    const result = await bugsAPI.findBugs(code);
    
    if (result.error) {
      setError(result.error);
    } else if (result.data) {
      setBugs(result.data.bugs);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center space-x-3">
            <Bug className="h-8 w-8 text-red-500" />
            <span>Bug Detection & Fixes</span>
          </h1>
          <p className="mt-2 text-gray-600">
            Find potential bugs in your code and get intelligent fix suggestions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle>Code Input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <CodeEditor
                value={code}
                onChange={setCode}
                placeholder="Paste your code here for bug analysis..."
              />
              {error && (
                <p className="text-red-600 text-sm">{error}</p>
              )}
              <Button 
                onClick={handleFindBugs} 
                disabled={loading || !code.trim()}
                className="w-full"
              >
                <Send className="mr-2 h-4 w-4" />
                {loading ? 'Analyzing Code...' : 'Find Bugs'}
              </Button>
            </CardContent>
          </Card>

          {/* Bug Report Section */}
          <Card>
            <CardHeader>
              <CardTitle>Bug Report</CardTitle>
            </CardHeader>
            <CardContent>
              {bugs.length > 0 ? (
                <div className="space-y-4">
                  {bugs.map((bug, index) => (
                    <div key={index} className="border rounded-lg p-4 bg-red-50 border-red-200">
                      <div className="flex items-start space-x-3">
                        <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium">
                              Line {bug.line}
                            </span>
                          </div>
                          <h4 className="font-medium text-red-900 mb-2">Issue:</h4>
                          <p className="text-red-800 mb-3">{bug.issue}</p>
                          
                          <div className="bg-green-50 border border-green-200 rounded-md p-3">
                            <div className="flex items-start space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <div>
                                <h5 className="font-medium text-green-900 mb-1">Suggested Fix:</h5>
                                <p className="text-green-800 text-sm">{bug.fix}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  {loading ? (
                    <div>
                      <Bug className="h-12 w-12 mx-auto mb-4 text-gray-300 animate-pulse" />
                      <p>Analyzing your code for potential bugs...</p>
                    </div>
                  ) : (
                    <div>
                      <Bug className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Bug analysis results will appear here</p>
                    </div>
                  )}
                </div>
              )}
              
              {bugs.length === 0 && !loading && code && (
                <div className="text-center py-8 text-green-600">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4" />
                  <p className="font-medium">Great! No obvious bugs detected in your code.</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Remember to test thoroughly and consider edge cases.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};