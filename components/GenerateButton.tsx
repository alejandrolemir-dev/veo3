
import React from 'react';
import SpinnerIcon from './icons/SpinnerIcon';

interface GenerateButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
}

const GenerateButton: React.FC<GenerateButtonProps> = ({ onClick, isLoading, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className="w-full flex items-center justify-center py-4 px-6 text-xl font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-800 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <SpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
          Generating...
        </>
      ) : (
        "Let's Go!"
      )}
    </button>
  );
};

export default GenerateButton;
