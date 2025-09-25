import React, { useState } from 'react';
import { FileText, Send } from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { explainAPI } from '../services/api';

export const Explain: React.FC = () => {
  const [code, setCode] = useState('');
  const [explanation, setExplanation] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleExplainCode = async () => {
    if (!code.trim()) return;
    
    setLoading(true);
    setError('');
    
    const result = await explainAPI.explainCode(code);
    
    if (result.error) {
      setError(result.error);
    } else if (result.data) {
      setExplanation(result.data.explanation);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center space-x-3">
            <FileText className="h-8 w-8 text-blue-500" />
            <span>Code Explanation</span>
          </h1>
          <p className="mt-2 text-gray-600">
            Upload or paste your code to get detailed, step-by-step explanations.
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
                placeholder="Paste your code here for explanation..."
              />
              {error && (
                <p className="text-red-600 text-sm">{error}</p>
              )}
              <Button 
                onClick={handleExplainCode} 
                disabled={loading || !code.trim()}
                className="w-full"
              >
                <Send className="mr-2 h-4 w-4" />
                {loading ? 'Analyzing Code...' : 'Explain Code'}
              </Button>
            </CardContent>
          </Card>

          {/* Explanation Section */}
          <Card>
            <CardHeader>
              <CardTitle>Step-by-Step Explanation</CardTitle>
            </CardHeader>
            <CardContent>
              {explanation.length > 0 ? (
                <div className="space-y-4">
                  {explanation.map((step, index) => (
                    <div key={index} className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                      <div className="flex items-start space-x-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        <p className="text-gray-700 leading-relaxed">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Code explanation will appear here after analysis</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};