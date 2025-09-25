import React, { useState } from 'react';
import { BarChart3, Send, Clock, Database, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CodeEditor } from '../components/CodeEditor';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { complexityAPI } from '../services/api';

interface ComplexityAnalysis {
  timeComplexity: string;
  spaceComplexity: string;
  optimizations: string[];
}

export const Complexity: React.FC = () => {
  const [code, setCode] = useState('');
  const [analysis, setAnalysis] = useState<ComplexityAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyzeComplexity = async () => {
    if (!code.trim()) return;
    
    setLoading(true);
    setError('');
    
    const result = await complexityAPI.analyzeComplexity(code);
    
    if (result.error) {
      setError(result.error);
    } else if (result.data) {
      setAnalysis(result.data);
    }
    
    setLoading(false);
  };

  const complexityData = analysis ? [
    { name: 'Time Complexity', value: analysis.timeComplexity },
    { name: 'Space Complexity', value: analysis.spaceComplexity }
  ] : [];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center space-x-3">
            <BarChart3 className="h-8 w-8 text-purple-500" />
            <span>Complexity Analysis</span>
          </h1>
          <p className="mt-2 text-gray-600">
            Analyze time and space complexity of your algorithms with optimization suggestions.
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
                placeholder="Paste your algorithm code here for complexity analysis..."
              />
              {error && (
                <p className="text-red-600 text-sm">{error}</p>
              )}
              <Button 
                onClick={handleAnalyzeComplexity} 
                disabled={loading || !code.trim()}
                className="w-full"
              >
                <Send className="mr-2 h-4 w-4" />
                {loading ? 'Analyzing...' : 'Analyze Complexity'}
              </Button>
            </CardContent>
          </Card>

          {/* Analysis Results */}
          <div className="space-y-6">
            {analysis && (
              <>
                {/* Complexity Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle>Complexity Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                      <Clock className="h-6 w-6 text-blue-500" />
                      <div>
                        <h4 className="font-medium text-gray-900">Time Complexity</h4>
                        <p className="text-lg font-mono text-blue-600">{analysis.timeComplexity}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                      <Database className="h-6 w-6 text-green-500" />
                      <div>
                        <h4 className="font-medium text-gray-900">Space Complexity</h4>
                        <p className="text-lg font-mono text-green-600">{analysis.spaceComplexity}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Optimizations */}
                {analysis.optimizations.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5" />
                        <span>Optimization Suggestions</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {analysis.optimizations.map((optimization, index) => (
                          <div key={index} className="p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                            <p className="text-gray-700">{optimization}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}

            {!analysis && !loading && (
              <Card>
                <CardContent className="text-center py-12 text-gray-500">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Complexity analysis results will appear here</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};