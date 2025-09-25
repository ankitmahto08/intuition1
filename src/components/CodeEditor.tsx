import React from 'react';
import { Textarea } from './ui/Textarea';
import { Button } from './ui/Button';
import { Upload, FileText } from 'lucide-react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onFileUpload?: (content: string) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ 
  value, 
  onChange, 
  placeholder = "Paste your code here...",
  onFileUpload 
}) => {
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        onChange(content);
        onFileUpload?.(content);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-700 flex items-center space-x-2">
          <FileText className="h-4 w-4" />
          <span>Code Input</span>
        </h3>
        <div>
          <input
            type="file"
            accept=".txt,.js,.jsx,.ts,.tsx,.py,.java,.cpp,.c"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload">
            <Button variant="outline" size="sm" as="span">
              <Upload className="h-4 w-4 mr-2" />
              Upload File
            </Button>
          </label>
        </div>
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-[300px] font-mono text-sm"
      />
    </div>
  );
};