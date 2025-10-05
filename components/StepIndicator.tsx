
import React from 'react';

interface StepIndicatorProps {
  step: number;
  title: string;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ step, title }) => (
  <div className="flex items-center gap-4">
    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-lg">
      {step}
    </div>
    <h2 className="text-2xl font-semibold text-gray-200">{title}</h2>
  </div>
);

export default StepIndicator;
