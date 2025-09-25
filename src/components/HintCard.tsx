import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Lightbulb } from 'lucide-react';

interface HintCardProps {
  level: number;
  hint: string;
  isRevealed: boolean;
}

export const HintCard: React.FC<HintCardProps> = ({ level, hint, isRevealed }) => {
  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-green-100 text-green-800 border-green-200';
      case 2: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 3: return 'bg-orange-100 text-orange-800 border-orange-200';
      case 4: return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <Card className={`transition-all duration-300 ${isRevealed ? 'opacity-100' : 'opacity-50'}`}>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Lightbulb className="h-5 w-5" />
          <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(level)}`}>
            Level {level}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isRevealed ? (
          <p className="text-gray-700 leading-relaxed">{hint}</p>
        ) : (
          <p className="text-gray-400 italic">Click "Reveal Next Hint" to see this hint</p>
        )}
      </CardContent>
    </Card>
  );
};