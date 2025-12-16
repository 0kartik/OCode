import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { ProblemInput } from '../types';

interface ProblemFormProps {
  onSubmit: (input: ProblemInput) => void;
  loading: boolean;
}

const LANGUAGES = [
  'Python',
  'JavaScript',
  'TypeScript',
  'Java',
  'C++',
  'C#',
  'Go',
  'Rust',
  'Ruby',
  'Swift',
];

export default function ProblemForm({ onSubmit, loading }: ProblemFormProps) {
  const [problem, setProblem] = useState('');
  const [language, setLanguage] = useState('Python');
  const [optimizationPriority, setOptimizationPriority] = useState<'time' | 'space' | 'readability'>('time');
  const [useCase, setUseCase] = useState<'interview' | 'learning' | 'production'>('interview');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem.trim()) return;

    onSubmit({
      problem: problem.trim(),
      language,
      optimizationPriority,
      useCase,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
      <div>
        <label htmlFor="problem" className="block text-sm font-medium text-gray-900 mb-2">
          Problem Description
        </label>
        <textarea
          id="problem"
          rows={6}
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="Describe your coding problem... e.g., 'Write a function to find the longest palindromic substring in a given string'"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          required
          disabled={loading}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="language" className="block text-sm font-medium text-gray-900 mb-2">
            Programming Language
          </label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={loading}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="useCase" className="block text-sm font-medium text-gray-900 mb-2">
            Use Case
          </label>
          <select
            id="useCase"
            value={useCase}
            onChange={(e) => setUseCase(e.target.value as 'interview' | 'learning' | 'production')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={loading}
          >
            <option value="interview">Interview</option>
            <option value="learning">Learning</option>
            <option value="production">Production</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-3">
          Optimization Priority
        </label>
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { value: 'time', label: 'Time Efficiency', desc: 'Faster execution' },
            { value: 'space', label: 'Space Efficiency', desc: 'Lower memory' },
            { value: 'readability', label: 'Clean Code', desc: 'More maintainable' },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setOptimizationPriority(option.value as 'time' | 'space' | 'readability')}
              disabled={loading}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                optimizationPriority === option.value
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium text-gray-900">{option.label}</div>
              <div className="text-sm text-gray-600 mt-1">{option.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !problem.trim()}
        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Generating Solution...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Solution
          </>
        )}
      </button>
    </form>
  );
}
