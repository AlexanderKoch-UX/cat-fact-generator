'use client';

import { useState, useCallback } from 'react';
import { fetchCatFact, type CatFact } from '@/lib/api';
import CatFactCard from '@/components/CatFactCard';
import GenerateButton from '@/components/GenerateButton';
import ErrorMessage from '@/components/ErrorMessage';

export default function Home() {
  const [catFact, setCatFact] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleGenerateFact = useCallback(async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const fact: CatFact = await fetchCatFact();
      setCatFact(fact.text);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      console.error('Error generating cat fact:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleRetry = useCallback(() => {
    setError('');
    handleGenerateFact();
  }, [handleGenerateFact]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4 animate-fade-in">
            🐱 Cat Fact Generator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Discover fascinating and fun facts about our feline friends. 
            Each click reveals a new amazing cat fact!
          </p>
        </header>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Error Message */}
          {error && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}

          {/* Cat Fact Card */}
          {!error && (
            <CatFactCard fact={catFact} isLoading={isLoading} />
          )}

          {/* Generate Button */}
          <div className="text-center">
            <GenerateButton 
              onClick={handleGenerateFact} 
              isLoading={isLoading}
              disabled={!!error}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400">
          <p className="text-sm">
            Cat facts provided by{' '}
            <a 
              href="https://cat-fact.herokuapp.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Cat Facts API
            </a>
          </p>
          <div className="mt-4 space-x-4 text-xs">
            <span>🍪 DSGVO-konform</span>
            <span>♿ Barrierefrei</span>
            <span>⚡ Optimiert für Performance</span>
          </div>
        </footer>
      </div>
    </main>
  );
}