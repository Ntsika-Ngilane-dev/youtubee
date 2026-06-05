import VideoCard from './VideoCard';

/**
 * VideoGrid Component - The Main Content Area
 * 
 * This is the big section in the middle that shows all 12 videos organized
 * into 3 sections. It's responsive - shows different number of columns depending
 * on screen size:
 * - Mobile: 1 column
 * - Tablet: 2-3 columns
 * - Desktop: 4 columns
 * 
 * The grid has left margin to account for the sidebar
 * 
 * Props:
 * - darkMode: Boolean for current theme
 * - onVideoClick: Function passed down to VideoCard components
 */
export default function VideoGrid({ darkMode, onVideoClick }) {
  /**
   * Sample Videos Array
   * 
   * This is where all 12 videos live. Each video object contains:
   * - id: Unique identifier (important for React's key prop)
   * - title: What shows up as the video title
   * - channel: Channel name / creator name
   * - views: View count (we're just faking these)
   * - uploadedAt: When it was uploaded (e.g., "2 days ago")
   * - duration: Length of video (e.g., "10:23")
   * - thumbnail: A minimalistic symbol representing the video type
   * - channelAvatar: Usually just the first letter of channel name
   * 
   * In a real app, these would come from an API or database
   * For now, they're hardcoded sample data
   */
  const allVideos = [
    {
      id: 1,
      title: 'Learn React Hooks in 10 Minutes',
      channel: 'Web Dev Academy',
      views: '245K views',
      uploadedAt: '2 days ago',
      duration: '10:23',
      thumbnail: '▶',
      channelAvatar: 'W',
    },
    {
      id: 2,
      title: 'Building Responsive Websites with Tailwind CSS',
      channel: 'CSS Masters',
      views: '182K views',
      uploadedAt: '1 week ago',
      duration: '24:15',
      thumbnail: '◇',
      channelAvatar: 'C',
    },
    {
      id: 3,
      title: 'JavaScript ES6 Features Explained',
      channel: 'Code Warriors',
      views: '521K views',
      uploadedAt: '2 weeks ago',
      duration: '31:42',
      thumbnail: '⚡',
      channelAvatar: 'C',
    },
    {
      id: 4,
      title: 'Full Stack Web Development Tutorial',
      channel: 'DevMasters Pro',
      views: '1.2M views',
      uploadedAt: '3 weeks ago',
      duration: '2:15:30',
      thumbnail: '◈',
      channelAvatar: 'D',
    },
    {
      id: 5,
      title: 'Node.js Backend API Development',
      channel: 'Backend Bytes',
      views: '356K views',
      uploadedAt: '1 month ago',
      duration: '1:45:20',
      thumbnail: '▬',
      channelAvatar: 'B',
    },
    {
      id: 6,
      title: 'React State Management with Redux',
      channel: 'React Guru',
      views: '428K views',
      uploadedAt: '3 days ago',
      duration: '42:18',
      thumbnail: '◆',
      channelAvatar: 'R',
    },
    {
      id: 7,
      title: 'Web Design UI/UX Best Practices',
      channel: 'Design Studio',
      views: '312K views',
      uploadedAt: '5 days ago',
      duration: '28:50',
      thumbnail: '◎',
      channelAvatar: 'D',
    },
    {
      id: 8,
      title: 'TypeScript for JavaScript Developers',
      channel: 'Type Masters',
      views: '267K views',
      uploadedAt: '1 week ago',
      duration: '38:45',
      thumbnail: '◈',
      channelAvatar: 'T',
    },
    {
      id: 9,
      title: 'Database Design and SQL Mastery',
      channel: 'Data Experts',
      views: '189K views',
      uploadedAt: '2 weeks ago',
      duration: '55:12',
      thumbnail: '▭',
      channelAvatar: 'D',
    },
    {
      id: 10,
      title: 'Web Performance Optimization Guide',
      channel: 'Speed Hackers',
      views: '298K views',
      uploadedAt: '4 days ago',
      duration: '33:25',
      thumbnail: '◇',
      channelAvatar: 'S',
    },
    {
      id: 11,
      title: 'Git and GitHub Workflow Mastery',
      channel: 'Version Control Pro',
      views: '412K views',
      uploadedAt: '6 days ago',
      duration: '29:15',
      thumbnail: '◆',
      channelAvatar: 'V',
    },
    {
      id: 12,
      title: 'Testing and Debugging React Apps',
      channel: 'Quality Assurance Team',
      views: '356K views',
      uploadedAt: '1 week ago',
      duration: '41:30',
      thumbnail: '▶',
      channelAvatar: 'Q',
    },
  ];

  /**
   * Get Grid Class Function
   * 
   * Returns the responsive grid layout classes
   * This breaks down as:
   * - grid: Makes it a CSS grid
   * - grid-cols-1: 1 column on mobile (extra small screens)
   * - sm:grid-cols-2: 2 columns on small screens (tablets)
   * - md:grid-cols-2: 2 columns on medium screens
   * - lg:grid-cols-3: 3 columns on large screens
   * - xl:grid-cols-4: 4 columns on extra large (desktop)
   * - gap-4 md:gap-6: Space between items (4px on mobile, 6px on desktop)
   */
  const getGridClass = () => {
    return 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6';
  };

  return (
    // Main content container
    // ml-64 = left margin to account for sidebar (64 * 0.25rem = 16rem = 256px)
    // sm:ml-16 = on small screens, use smaller margin for collapsed sidebar
    // Transitions smoothly when sidebar collapses
    <main
      className={`${
        darkMode ? 'bg-yt-dark' : 'bg-yt-light'
      } min-h-screen p-4 md:p-6 ml-64 md:ml-64 transition-all duration-300 sm:ml-16`}
    >
      {/* SECTION 1: Recommended For You */}
      <section className="mb-8">
        {/* Section Header */}
        <div className="mb-6">
          {/* Section Title */}
          <h2
            className={`text-xl font-medium mb-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            Recommended For You
          </h2>
          {/* Red accent line under the title */}
          <div className={`h-1 w-12 ${darkMode ? 'bg-yt-red' : 'bg-yt-red'} rounded`}></div>
        </div>
        {/* Video Grid - First 4 videos */}
        <div className={getGridClass()}>
          {allVideos.slice(0, 4).map((video) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              darkMode={darkMode} 
              onVideoClick={onVideoClick} 
            />
          ))}
        </div>
      </section>

      {/* SECTION 2: Because You Watched */}
      <section className="mb-8">
        {/* Section Header */}
        <div className="mb-6">
          {/* Section Title */}
          <h2
            className={`text-xl font-medium mb-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            Because You Watched
          </h2>
          {/* Red accent line under the title */}
          <div className={`h-1 w-12 ${darkMode ? 'bg-yt-red' : 'bg-yt-red'} rounded`}></div>
        </div>
        {/* Video Grid - Videos 5-8 */}
        <div className={getGridClass()}>
          {allVideos.slice(4, 8).map((video) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              darkMode={darkMode} 
              onVideoClick={onVideoClick} 
            />
          ))}
        </div>
      </section>

      {/* SECTION 3: Trending Now */}
      <section>
        {/* Section Header */}
        <div className="mb-6">
          {/* Section Title */}
          <h2
            className={`text-xl font-medium mb-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            Trending Now
          </h2>
          {/* Red accent line under the title */}
          <div className={`h-1 w-12 ${darkMode ? 'bg-yt-red' : 'bg-yt-red'} rounded`}></div>
        </div>
        {/* Video Grid - Videos 9-12 */}
        <div className={getGridClass()}>
          {allVideos.slice(8, 12).map((video) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              darkMode={darkMode} 
              onVideoClick={onVideoClick} 
            />
          ))}
        </div>
      </section>
    </main>
  );
}
