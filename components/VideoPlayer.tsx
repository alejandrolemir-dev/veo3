
import React from 'react';

interface VideoPlayerProps {
  videoUrl: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl }) => {
  return (
    <div className="w-full flex flex-col items-center gap-6">
      <video src={videoUrl} controls autoPlay loop className="w-full max-w-2xl rounded-lg shadow-2xl" />
      <a
        href={videoUrl}
        download="lemir-studio-animation.mp4"
        className="inline-block py-3 px-8 text-lg font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-800 transition-colors duration-300"
      >
        Download Video
      </a>
    </div>
  );
};

export default VideoPlayer;
