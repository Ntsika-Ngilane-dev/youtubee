import { useState } from 'react';

export default function TopNavbar({ darkMode, onToggleDarkMode }) {
  const [searchInput, setSearchInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const trendingSearches = [
    'React tutorials',
    'Web development',
    'JavaScript tips',
    'CSS design',
    'Node.js projects',
    'Frontend libraries',
  ];

  const filteredSuggestions = trendingSearches.filter((search) =>
    search.toLowerCase().includes(searchInput.toLowerCase())
  );

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
    setShowSuggestions(true);
  };

  const handleSearchSubmit = (value) => {
    setSearchInput(value);
    setShowSuggestions(false);
  };

  return (
    <div
      className={`${
        darkMode ? 'bg-yt-dark' : 'bg-white'
      } border-b ${
        darkMode ? 'border-yt-dark-secondary' : 'border-gray-200'
      } px-6 py-3 flex items-center justify-between sticky top-0 z-50`}
    >
      {/* Logo */}
      <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
        <span className="text-yt-red">FakeTube</span>
      </div>

      {/* Search Bar with Suggestions */}
      <div className="flex-1 max-w-md mx-8 relative">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={searchInput}
            onChange={handleSearchChange}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Search"
            className={`w-full px-4 py-2 rounded-full border ${
              darkMode
                ? 'bg-yt-dark-secondary border-gray-600 text-white placeholder-gray-400'
                : 'bg-gray-100 border-gray-300 text-black placeholder-gray-500'
            } focus:outline-none focus:border-yt-red transition-colors`}
          />
          <button className="text-yt-red text-xl">🔍</button>
        </div>

        {/* Search Suggestions Dropdown */}
        {showSuggestions && filteredSuggestions.length > 0 && (
          <div
            className={`absolute top-full left-0 right-0 mt-2 rounded-lg shadow-lg z-50 ${
              darkMode ? 'bg-yt-dark-secondary' : 'bg-white'
            } border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
          >
            {filteredSuggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSearchSubmit(suggestion)}
                className={`w-full text-left px-4 py-2 hover:${
                  darkMode ? 'bg-yt-dark' : 'bg-gray-50'
                } ${
                  darkMode ? 'text-gray-200' : 'text-gray-700'
                } transition-colors first:rounded-t-lg last:rounded-b-lg`}
              >
                🔍 {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className={`text-xl ${darkMode ? 'text-white' : 'text-black'}`} title="Notifications">
          🔔
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          className={`text-xl p-2 rounded-full transition-colors ${
            darkMode
              ? 'bg-yt-dark-secondary hover:bg-gray-700'
              : 'bg-gray-100 hover:bg-gray-200'
          }`}
          title="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        {/* Profile Avatar */}
        <button className="text-2xl" title="Profile">
          👤
        </button>
      </div>
    </div>
  );
}
