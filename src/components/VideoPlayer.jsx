export default function VideoPlayer({ video, darkMode, onBack }) {
  return (
    <div className={`${darkMode ? 'bg-yt-dark' : 'bg-yt-light'} min-h-screen pt-14`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-yt-dark-secondary' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} sticky top-14 z-30`}>
        <div className="ml-64 sm:ml-16 px-4 md:px-6 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
              darkMode ? 'hover:bg-gray-700 text-gray-300 hover:text-white' : 'hover:bg-gray-100 text-gray-600 hover:text-black'
            }`}
          >
            <span className="text-lg">←</span>
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>
      </div>

      {/* Player Container */}
      <div className="ml-64 sm:ml-16 px-4 md:px-6 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Video Player */}
          <div className="relative overflow-hidden rounded-lg bg-gray-900 aspect-video mb-6 flex items-center justify-center">
            <div className="text-7xl">{video.thumbnail}</div>
          </div>

          {/* Video Info */}
          <div className="mb-8">
            <h1 className={`text-3xl font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {video.title}
            </h1>

            {/* Channel and Stats */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                  darkMode ? 'bg-yt-red' : 'bg-yt-red'
                }`}>
                  {video.channelAvatar}
                </div>
                <div>
                  <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {video.channel}
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {video.views} • {video.uploadedAt}
                  </p>
                </div>
              </div>

              <button className={`px-4 py-2 rounded-full font-medium transition-colors ${
                darkMode
                  ? 'bg-yt-red text-white hover:bg-red-700'
                  : 'bg-yt-red text-white hover:bg-red-700'
              }`}>
                Subscribe
              </button>
            </div>

            {/* Description */}
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-yt-dark-secondary' : 'bg-gray-100'}`}>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm leading-relaxed`}>
                This is a sample video description. In a real application, this would contain detailed information about the video content. Click the back button to return to the home page and explore more videos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
