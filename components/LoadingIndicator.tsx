
import React, { useState, useEffect } from 'react';
import { LOADING_MESSAGES } from '../constants';
import SpinnerIcon from './icons/SpinnerIcon';

const LoadingIndicator: React.FC = () => {
  const [message, setMessage] = useState(LOADING_MESSAGES[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage((prevMessage) => {
        const currentIndex = LOADING_MESSAGES.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % LOADING_MESSAGES.length;
        return LOADING_MESSAGES[nextIndex];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-800 rounded-lg shadow-xl">
      <SpinnerIcon className="w-16 h-16 text-blue-500 animate-spin" />
      <p className="mt-6 text-xl font-semibold text-gray-200">{message}</p>
      <p className="mt-2 text-sm text-gray-400">Video generation can take a few minutes.</p>
    </div>
  );
};

export default LoadingIndicator;
