'use client';

interface GenerateButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

export default function GenerateButton({ onClick, isLoading, disabled = false }: GenerateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isLoading || disabled}
      className={`
        px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 
        transform hover:scale-105 active:scale-95 shadow-lg
        ${
          isLoading || disabled
            ? 'bg-gray-400 cursor-not-allowed text-white'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white hover:shadow-xl'
        }
        focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800
      `}
      aria-label={isLoading ? 'Loading new cat fact' : 'Generate new cat fact'}
    >
      <div className="flex items-center space-x-2">
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Loading...</span>
          </>
        ) : (
          <>
            <span>🎲</span>
            <span>New Cat Fact</span>
          </>
        )}
      </div>
    </button>
  );
}