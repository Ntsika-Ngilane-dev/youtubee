import { useState } from 'react';

export default function Sidebar({ darkMode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 1, icon: '🏠', label: 'Home' },
    { id: 2, icon: '📺', label: 'Shorts' },
    { id: 3, icon: '🔔', label: 'Subscriptions' },
    { id: 4, icon: '📚', label: 'Library' },
    { id: 5, icon: '⏱️', label: 'History' },
  ];

  return (
    <div
      className={`${
        isCollapsed ? 'w-20' : 'w-64'
      } ${
        darkMode ? 'bg-yt-dark' : 'bg-white'
      } border-r ${
        darkMode ? 'border-yt-dark-secondary' : 'border-gray-200'
      } p-3 overflow-y-auto transition-all duration-300 flex flex-col h-screen fixed left-0 top-16 z-40`}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`mb-4 p-2 rounded-lg ${
          darkMode ? 'hover:bg-yt-dark-secondary' : 'hover:bg-gray-100'
        } transition-colors`}
        title="Toggle sidebar"
      >
        {isCollapsed ? '→' : '←'}
      </button>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg ${
              darkMode ? 'hover:bg-yt-dark-secondary' : 'hover:bg-gray-100'
            } transition-colors text-sm font-medium ${
              darkMode ? 'text-gray-100' : 'text-gray-800'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {!isCollapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
    </div>
  );
}
