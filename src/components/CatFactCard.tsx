'use client';

import { useState, useEffect } from 'react';

interface CatFactCardProps {
  fact: string;
  isLoading: boolean;
}

export default function CatFactCard({ fact, isLoading }: CatFactCardProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  // Trigger animation when fact changes
  useEffect(() => {
    if (fact && !isLoading) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [fact, isLoading]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 min-h-[200px] flex items-center justify-center transition-all duration-300 hover:shadow-xl">
        {isLoading ? (
          <div className="flex flex-col items-center space-y-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Fetching a new cat fact...
            </p>
          </div>
        ) : fact ? (
          <div className={`text-center ${isAnimating ? 'animate-slide-up' : ''}`}>
            <div className="text-4xl mb-4 animate-bounce-gentle">🐱</div>
            <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
              {fact}
            </p>
          </div>
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-4">🐾</div>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">
              Welcome to Cat Fact Generator!
            </p>
            <p className="text-gray-500 dark:text-gray-500">
              Click the button below to discover amazing cat facts
            </p>
          </div>
        )}
      </div>
    </div>
  );
}