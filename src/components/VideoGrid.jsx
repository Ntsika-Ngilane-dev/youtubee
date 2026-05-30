import VideoCard from './VideoCard';

export default function VideoGrid({ darkMode }) {
  const allVideos = [
    {
      id: 1,
      title: 'Learn React Hooks in 10 Minutes',
      channel: 'Web Dev Academy',
      views: '245K views',
      uploadedAt: '2 days ago',
      duration: '10:23',
      thumbnail: '🎬',
      channelAvatar: 'W',
    },
    {
      id: 2,
      title: 'Building Responsive Websites with Tailwind CSS',
      channel: 'CSS Masters',
      views: '182K views',
      uploadedAt: '1 week ago',
      duration: '24:15',
      thumbnail: '🎨',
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
      thumbnail: '🚀',
      channelAvatar: 'D',
    },
    {
      id: 5,
      title: 'Node.js Backend API Development',
      channel: 'Backend Bytes',
      views: '356K views',
      uploadedAt: '1 month ago',
      duration: '1:45:20',
      thumbnail: '🔧',
      channelAvatar: 'B',
    },
    {
      id: 6,
      title: 'React State Management with Redux',
      channel: 'React Guru',
      views: '428K views',
      uploadedAt: '3 days ago',
      duration: '42:18',
      thumbnail: '💾',
      channelAvatar: 'R',
    },
    {
      id: 7,
      title: 'Web Design UI/UX Best Practices',
      channel: 'Design Studio',
      views: '312K views',
      uploadedAt: '5 days ago',
      duration: '28:50',
      thumbnail: '🎭',
      channelAvatar: 'D',
    },
    {
      id: 8,
      title: 'TypeScript for JavaScript Developers',
      channel: 'Type Masters',
      views: '267K views',
      uploadedAt: '1 week ago',
      duration: '38:45',
      thumbnail: '📝',
      channelAvatar: 'T',
    },
    {
      id: 9,
      title: 'Database Design and SQL Mastery',
      channel: 'Data Experts',
      views: '189K views',
      uploadedAt: '2 weeks ago',
      duration: '55:12',
      thumbnail: '🗄️',
      channelAvatar: 'D',
    },
    {
      id: 10,
      title: 'Web Performance Optimization Guide',
      channel: 'Speed Hackers',
      views: '298K views',
      uploadedAt: '4 days ago',
      duration: '33:25',
      thumbnail: '⚙️',
      channelAvatar: 'S',
    },
    {
      id: 11,
      title: 'Git and GitHub Workflow Mastery',
      channel: 'Version Control Pro',
      views: '412K views',
      uploadedAt: '6 days ago',
      duration: '29:15',
      thumbnail: '🔀',
      channelAvatar: 'V',
    },
    {
      id: 12,
      title: 'Testing and Debugging React Apps',
      channel: 'Quality Assurance Team',
      views: '356K views',
      uploadedAt: '1 week ago',
      duration: '41:30',
      thumbnail: '🧪',
      channelAvatar: 'Q',
    },
  ];

  const getGridClass = () => {
    return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4';
  };

  return (
    <main
      className={`${
        darkMode ? 'bg-yt-dark' : 'bg-yt-light'
      } min-h-screen p-6 ml-20 mt-16 transition-colors`}
    >
      {/* Recommended Section */}
      <section className="mb-12">
        <h2
          className={`text-2xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          Recommended For You
        </h2>
        <div className={getGridClass()}>
          {allVideos.slice(0, 4).map((video) => (
            <VideoCard key={video.id} video={video} darkMode={darkMode} />
          ))}
        </div>
      </section>

      {/* Because You Watched Section */}
      <section className="mb-12">
        <h2
          className={`text-2xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          Because You Watched
        </h2>
        <div className={getGridClass()}>
          {allVideos.slice(4, 8).map((video) => (
            <VideoCard key={video.id} video={video} darkMode={darkMode} />
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section>
        <h2
          className={`text-2xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
        >
          Trending Now
        </h2>
        <div className={getGridClass()}>
          {allVideos.slice(8, 12).map((video) => (
            <VideoCard key={video.id} video={video} darkMode={darkMode} />
          ))}
        </div>
      </section>
    </main>
  );
}
