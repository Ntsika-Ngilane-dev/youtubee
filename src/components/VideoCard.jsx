import { useState } from 'react';

export default function VideoCard({ video, darkMode }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden rounded-lg mb-3 bg-gray-800 aspect-video">
        <div
          className={`w-full h-full ${
            darkMode ? 'bg-yt-dark-secondary' : 'bg-gray-200'
          } flex items-center justify-center transition-transform ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        >
          {video.thumbnail}
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
          {video.duration}
        </div>

        {/* Play Button Overlay on Hover */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
            <button className="text-5xl text-white opacity-80 hover:opacity-100 transition-opacity">
              ▶️
            </button>
          </div>
        )}
      </div>

      {/* Video Info */}
      <div className="flex gap-3">
        {/* Channel Avatar */}
        <div className="w-10 h-10 rounded-full bg-yt-red flex items-center justify-center flex-shrink-0 text-white font-bold">
          {video.channelAvatar}
        </div>

        {/* Video Metadata */}
        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-sm line-clamp-2 ${
              darkMode ? 'text-gray-100' : 'text-gray-900'
            } group-hover:text-yt-red transition-colors`}
          >
            {video.title}
          </h3>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {video.channel}
          </p>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {video.views} • {video.uploadedAt}
          </p>
        </div>
      </div>
    </div>
  );
}
