import React, { useState } from 'react';
import { TestTube, Send } from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { testCasesAPI } from '../services/api';

interface TestCase {
  type: string;
  input: string;
  expectedOutput: string;
  description: string;
}

export const TestCases: React.FC = () => {
  const [problem, setProblem] = useState('');
  const [code, setCode] = useState('');
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateTestCases = async () => {
    if (!problem.trim()) return;
    
    setLoading(true);
    setError('');
    
    const result = await testCasesAPI.generateTestCases(problem, code);
    
    if (result.error) {
      setError(result.error);
    } else if (result.data) {
      setTestCases(result.data.testCases);
    }
    
    setLoading(false);
  };

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'sample': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'edge': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'stress': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center space-x-3">
            <TestTube className="h-8 w-8 text-green-500" />
            <span>Test Case Generator</span>
          </h1>
          <p className="mt-2 text-gray-600">
            Automatically generate comprehensive test cases including edge cases and stress tests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Problem Description */}
          <Card>
            <CardHeader>
              <CardTitle>Problem Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <CodeEditor
                value={problem}
                onChange={setProblem}
                placeholder="Describe the problem you want to generate test cases for..."
              />
            </CardContent>
          </Card>

          {/* Optional Code Input */}
          <Card>
            <CardHeader>
              <CardTitle>Code (Optional)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <CodeEditor
                value={code}
                onChange={setCode}
                placeholder="Paste your solution code here (optional) to generate more specific test cases..."
              />
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          {error && (
            <p className="text-red-600 text-sm mb-4">{error}</p>
          )}
          <Button 
            onClick={handleGenerateTestCases} 
            disabled={loading || !problem.trim()}
            className="w-full"
          >
            <Send className="mr-2 h-4 w-4" />
            {loading ? 'Generating Test Cases...' : 'Generate Test Cases'}
          </Button>
        </div>

        {/* Test Cases Results */}
        {testCases.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Generated Test Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="p-3 text-left font-medium text-gray-900">Type</th>
                      <th className="p-3 text-left font-medium text-gray-900">Description</th>
                      <th className="p-3 text-left font-medium text-gray-900">Input</th>
                      <th className="p-3 text-left font-medium text-gray-900">Expected Output</th>
                    </tr>
                  </thead>
                  <tbody>
                    {testCases.map((testCase, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(testCase.type)}`}>
                            {testCase.type}
                          </span>
                        </td>
                        <td className="p-3 text-gray-700">{testCase.description}</td>
                        <td className="p-3">
                          <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                            {testCase.input}
                          </code>
                        </td>
                        <td className="p-3">
                          <code className="bg-green-100 px-2 py-1 rounded text-sm">
                            {testCase.expectedOutput}
                          </code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {!testCases.length && !loading && (
          <Card>
            <CardContent className="text-center py-12 text-gray-500">
              <TestTube className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Generated test cases will appear here</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};