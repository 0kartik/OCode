import { Copy, Check, Clock, Database, Lightbulb, Scale } from 'lucide-react';
import { useState } from 'react';
import type { CodeSolution } from '../types';

interface SolutionDisplayProps {
  solution: CodeSolution;
}

export default function SolutionDisplay({ solution }: SolutionDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(solution.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Lightbulb className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Approach</h3>
        </div>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{solution.approach}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-100 p-2 rounded-lg">
            <Clock className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Complexity Analysis</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
            <Clock className="w-5 h-5 text-gray-600 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Time Complexity</div>
              <div className="text-lg font-semibold text-gray-900">{solution.timeComplexity}</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
            <Database className="w-5 h-5 text-gray-600 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Space Complexity</div>
              <div className="text-lg font-semibold text-gray-900">{solution.spaceComplexity}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Code2Icon className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Optimized Code</h3>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Code
              </>
            )}
          </button>
        </div>
        <pre className="p-6 overflow-x-auto bg-gray-900 text-gray-100">
          <code className="text-sm">{solution.code}</code>
        </pre>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-orange-100 p-2 rounded-lg">
            <Scale className="w-5 h-5 text-orange-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Trade-offs</h3>
        </div>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{solution.tradeoffs}</p>
      </div>
    </div>
  );
}

function Code2Icon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
