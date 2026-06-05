import { useState } from 'react';

/**
 * VideoCard Component - Individual Video Item
 * 
 * This is one video card that shows up in the grid.
 * Each card displays:
 * - A thumbnail (which scales up on hover - fancy!)
 * - A play button that appears when you hover
 * - Video title (can be 2 lines max)
 * - Channel name
 * - View count and upload time
 * - Video duration badge
 * 
 * The whole card is clickable - click anywhere on it and it opens the video player
 * 
 * Props:
 * - video: Object with title, channel, views, uploadedAt, duration, thumbnail, channelAvatar
 * - darkMode: Boolean indicating if dark mode is on
 * - onVideoClick: Function to call when user clicks this video
 */
export default function VideoCard({ video, darkMode, onVideoClick }) {
  // Hover State - Tracks whether user is hovering over this card
  // Used to show/hide the play button overlay
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="cursor-pointer group w-full"
      onMouseEnter={() => setIsHovered(true)} // Mouse enters = set hover to true
      onMouseLeave={() => setIsHovered(false)} // Mouse leaves = set hover to false
      onClick={() => onVideoClick(video)} // Entire card is clickable
    >
      {/* Thumbnail Container - The video preview area */}
      <div className="relative overflow-hidden rounded-lg mb-3 bg-gray-800 aspect-video w-full">
        {/* Thumbnail Display - This is where the video preview would be */}
        {/* Currently showing a minimalistic icon, but in real app this would be an image */}
        <div
          className={`w-full h-full ${
            darkMode ? 'bg-gray-800' : 'bg-gray-300'
          } flex items-center justify-center text-6xl transition-transform duration-200 ${
            isHovered ? 'scale-105' : 'scale-100' // Scale up 5% on hover (smooth zoom effect)
          }`}
        >
          {video.thumbnail}
        </div>

        {/* Duration Badge - Shows in bottom-right corner */}
        {/* This badge tells you how long the video is (e.g. 10:23) */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded font-medium">
          {video.duration}
        </div>

        {/* Play Button Overlay - Only shows on hover */}
        {/* The big white play button that appears when you hover over the video */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 transition-all duration-200">
            {/* White circle with play button inside */}
            <div className="w-12 h-12 rounded-full bg-white bg-opacity-90 flex items-center justify-center">
              <span className="text-2xl ml-1">▶</span>
            </div>
          </div>
        )}
      </div>

      {/* Video Info Section - Below the thumbnail */}
      {/* This contains all the text info about the video */}
      <div className="flex gap-3 w-full">
        {/* Channel Avatar - Small circle with first letter of channel name */}
        <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-sm ${
          darkMode ? 'bg-yt-red' : 'bg-yt-red'
        }`}>
          {video.channelAvatar}
        </div>

        {/* Metadata Section - Title, channel, views, etc. */}
        <div className="flex-1 min-w-0">
          {/* Video Title */}
          {/* Truncated to 2 lines max using line-clamp-2 */}
          {/* Turns red on hover (group-hover) */}
          <h3 className={`font-medium text-sm line-clamp-2 ${
            darkMode ? 'text-gray-100' : 'text-gray-900'
          } group-hover:text-yt-red transition-colors`}>
            {video.title}
          </h3>

          {/* Channel Name */}
          {/* Smaller text, grayed out */}
          {/* Clickable (but doesn't do anything in this version) */}
          <p className={`text-xs mt-1 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          } hover:text-gray-300 cursor-pointer`}>
            {video.channel}
          </p>

          {/* Stats Line */}
          {/* Shows view count and upload time (e.g. "245K views • 2 days ago") */}
          {/* Even smaller text, grayed out */}
          <p className={`text-xs ${
            darkMode ? 'text-gray-500' : 'text-gray-600'
          }`}>
            {video.views} • {video.uploadedAt}
          </p>
        </div>
      </div>
    </div>
  );
}
