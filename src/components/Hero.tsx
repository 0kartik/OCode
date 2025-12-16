import { Zap, Target, BookOpen } from 'lucide-react';

export default function Hero() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Stop Guessing. Start Optimizing.
        </h2>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Get deterministic, optimized code solutions with clear explanations.
          No confusion. No alternatives. Just the right approach for your constraints.
        </p>

        <div className="grid sm:grid-cols-3 gap-8 mt-12">
          <div className="flex flex-col items-center">
            <div className="bg-blue-100 p-4 rounded-full mb-4">
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Optimized</h3>
            <p className="text-sm text-gray-600">
              Solutions tailored to your specific optimization goals
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-green-100 p-4 rounded-full mb-4">
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Deterministic</h3>
            <p className="text-sm text-gray-600">
              Same input always produces the same output
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-purple-100 p-4 rounded-full mb-4">
              <BookOpen className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Explainable</h3>
            <p className="text-sm text-gray-600">
              Understand the why behind every decision
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
