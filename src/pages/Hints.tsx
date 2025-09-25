import React, { useState } from 'react';
import { Lightbulb, Send } from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { HintCard } from '../components/HintCard';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { hintsAPI } from '../services/api';

export const Hints: React.FC = () => {
  const [problem, setProblem] = useState('');
  const [hints, setHints] = useState<string[]>([]);
  const [revealedLevel, setRevealedLevel] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateHints = async () => {
    if (!problem.trim()) return;
    
    setLoading(true);
    setError('');
    
    const result = await hintsAPI.generateHints(problem);
    
    if (result.error) {
      setError(result.error);
    } else if (result.data) {
      setHints(result.data.hints);
      setRevealedLevel(0);
    }
    
    setLoading(false);
  };

  const revealNextHint = () => {
    if (revealedLevel < hints.length) {
      setRevealedLevel(revealedLevel + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center space-x-3">
            <Lightbulb className="h-8 w-8 text-yellow-500" />
            <span>Stepwise Hints</span>
          </h1>
          <p className="mt-2 text-gray-600">
            Get progressive hints for your coding problems, from general guidance to complete solutions.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Problem Description</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <CodeEditor
              value={problem}
              onChange={setProblem}
              placeholder="Describe your coding problem here... (e.g., 'Find the maximum sum of a contiguous subarray')"
            />
            {error && (
              <p className="text-red-600 text-sm">{error}</p>
            )}
            <Button 
              onClick={handleGenerateHints} 
              disabled={loading || !problem.trim()}
              className="w-full"
            >
              <Send className="mr-2 h-4 w-4" />
              {loading ? 'Generating Hints...' : 'Generate Hints'}
            </Button>
          </CardContent>
        </Card>

        {hints.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Progressive Hints</h2>
              {revealedLevel < hints.length && (
                <Button onClick={revealNextHint}>
                  Reveal Next Hint ({revealedLevel + 1}/{hints.length})
                </Button>
              )}
            </div>
            
            <div className="space-y-4">
              {hints.map((hint, index) => (
                <HintCard
                  key={index}
                  level={index + 1}
                  hint={hint}
                  isRevealed={index < revealedLevel}
                />
              ))}
            </div>
            
            {revealedLevel === hints.length && (
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <p className="text-green-800 font-medium">
                  🎉 All hints revealed! You now have a complete solution approach.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};