import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemForm from './components/ProblemForm';
import SolutionDisplay from './components/SolutionDisplay';
import type { ProblemInput, CodeSolution } from './types';

function App() {
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState<CodeSolution | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (input: ProblemInput) => {
    setLoading(true);
    setError(null);
    setSolution(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-solution`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        throw new Error('Failed to generate solution');
      }

      const data = await response.json();
      setSolution(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {!solution ? (
        <>
          <Hero />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <ProblemForm onSubmit={handleSubmit} loading={loading} />
            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800">{error}</p>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button
            onClick={() => setSolution(null)}
            className="mb-6 text-blue-600 hover:text-blue-700 font-medium"
          >
            ← New Problem
          </button>
          <SolutionDisplay solution={solution} />
        </div>
      )}
    </div>
  );
}

export default App;
