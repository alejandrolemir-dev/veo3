
import React from 'react';
import { AspectRatio } from '../types';

interface AspectRatioSelectorProps {
  options: AspectRatio[];
  selected: AspectRatio;
  onSelect: (value: AspectRatio) => void;
}

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ options, selected, onSelect }) => {
  return (
    <div className="flex items-center justify-center space-x-4">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`px-6 py-2 font-semibold text-white rounded-lg transition-all duration-200
            ${selected === option
              ? 'bg-blue-600 shadow-lg ring-2 ring-blue-400'
              : 'bg-gray-700 hover:bg-gray-600'
            }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default AspectRatioSelector;
