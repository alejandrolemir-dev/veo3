
import React from 'react';

interface AnimationPromptProps {
  value: string;
  onChange: (value: string) => void;
}

const AnimationPrompt: React.FC<AnimationPromptProps> = ({ value, onChange }) => (
  <div className="w-full">
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Describe how you want to animate the image. For example: 'make characters head explode and water rushes out,' or 'Slowly zoom in on the person's face and make them smile.'"
      className="w-full p-4 text-md text-gray-200 bg-gray-800 border-2 border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 h-32 resize-none"
    />
  </div>
);

export default AnimationPrompt;
