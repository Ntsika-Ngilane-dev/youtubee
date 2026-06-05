import { useState } from 'react';

/**
 * TopNavbar Component - The Header of Everything
 * 
 * This is the sticky bar at the very top that contains:
 * - Logo on the left
 * - Search bar in the middle (with autocomplete suggestions!)
 * - Dark mode toggle, notifications, and profile on the right
 * 
 * It's "sticky" meaning it stays at the top even when you scroll down
 * Everything below it scrolls behind it, but this bar never moves
 */
export default function TopNavbar({ darkMode, onToggleDarkMode }) {
  // Search Input State - Tracks what the user is typing
  // Gets updated as user types in the search box
  const [searchInput, setSearchInput] = useState('');

  // Search Suggestions Visibility - Controls whether to show the dropdown
  // True = show suggestions, False = hide them
  const [showSuggestions, setShowSuggestions] = useState(false);

  /**
   * Trending Searches - Sample data for autocomplete
   * These are the suggestions that show up as user types
   * In a real app, these would come from a database or API
   * For now, they're just hardcoded sample searches
   */
  const trendingSearches = [
    'React tutorials',
    'Web development',
    'JavaScript tips',
    'CSS design',
    'Node.js projects',
    'Frontend libraries',
  ];

  /**
   * Filter Suggestions Based on User Input
   * 
   * This runs through the trendingSearches array and only keeps
   * items that match what the user typed (case-insensitive)
   * 
   * Example:
   * - User types "react" → shows "React tutorials"
   * - User types "CSS" → shows "CSS design"
   * - User types "xyz" → shows nothing (no matches)
   */
  const filteredSuggestions = trendingSearches.filter((search) =>
    search.toLowerCase().includes(searchInput.toLowerCase())
  );

  /**
   * Handle Search Input Change
   * Called every time user types a character in the search box
   * 
   * It does two things:
   * 1. Updates the searchInput state with what user typed
   * 2. Shows suggestions if user typed something, hides if empty
   */
  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  /**
   * Handle Search Suggestion Click
   * When user clicks one of the search suggestions
   * 
   * It does two things:
   * 1. Sets the search input to the clicked suggestion
   * 2. Hides the dropdown (so it's clean)
   */
  const handleSearchSubmit = (value) => {
    setSearchInput(value);
    setShowSuggestions(false);
  };

  return (
    // Sticky header container - stays at top when scrolling
    // Has z-50 so it appears above everything else (highest layer)
    // Has h-14 for fixed height (56px)
    <div
      className={`${
        darkMode ? 'bg-yt-dark' : 'bg-white'
      } border-b ${
        darkMode ? 'border-gray-700' : 'border-gray-300'
      } px-4 py-3 flex items-center justify-between sticky top-0 z-50 h-14`}
    >
      {/* Logo Section - Left Side */}
      <div className={`text-2xl font-bold flex-shrink-0 ${darkMode ? 'text-white' : 'text-black'}`}>
        <span className="text-yt-red">▶</span>
        <span>FakeTube</span>
      </div>

      {/* Search Bar Section - Middle (takes up most space) */}
      <div className="flex-1 max-w-2xl mx-8 relative">
        <div className="flex items-center">
          {/* Search Input Field */}
          <input
            type="text"
            value={searchInput}
            onChange={handleSearchChange}
            onFocus={() => setShowSuggestions(searchInput.length > 0)} // Show suggestions when focused (if there's text)
            placeholder="Search"
            className={`w-full px-4 py-2 rounded-l-full border ${
              darkMode
                ? 'bg-yt-dark-secondary border-gray-700 text-white placeholder-gray-500'
                : 'bg-white border-gray-300 text-black placeholder-gray-600'
            } focus:outline-none focus:border-yt-red transition-colors text-sm`}
          />
          {/* Search Button */}
          <button className={`px-6 py-2 rounded-r-full ${
            darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
          } transition-colors`}>
            🔍
          </button>
        </div>

        {/* Search Suggestions Dropdown - Shows below search bar */}
        {/* Only visible if: suggestions array has items AND user is searching */}
        {showSuggestions && filteredSuggestions.length > 0 && (
          <div
            className={`absolute top-full left-0 right-0 mt-1 rounded-lg shadow-2xl z-50 w-full ${
              darkMode ? 'bg-yt-dark-secondary' : 'bg-white'
            } border ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}
          >
            {/* Map through filtered suggestions and create a clickable button for each */}
            {filteredSuggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSearchSubmit(suggestion)}
                className={`w-full text-left px-4 py-3 hover:${
                  darkMode ? 'bg-gray-700' : 'bg-gray-100'
                } ${
                  darkMode ? 'text-gray-200' : 'text-gray-900'
                } transition-colors first:rounded-t-lg last:rounded-b-lg text-sm`}
              >
                {/* Minimalistic icon before suggestion text */}
                <span className="mr-3">◎</span>{suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right Controls Section - Right Side */}
      <div className="flex items-center gap-6 flex-shrink-0">
        {/* Dark Mode Toggle Button */}
        {/* Clicking this calls onToggleDarkMode which flips dark mode in App.jsx */}
        <button
          onClick={onToggleDarkMode}
          className={`p-2 rounded-full transition-colors ${
            darkMode
              ? 'bg-transparent hover:bg-gray-700'
              : 'bg-transparent hover:bg-gray-200'
          }`}
          title="Toggle dark mode"
        >
          {/* Icon changes based on current mode: circle for dark, half-circle for light */}
          <span className="text-xl">{darkMode ? '◯' : '◐'}</span>
        </button>

        {/* Notifications Button */}
        {/* Just a placeholder for now - doesn't do anything but looks nice! */}
        <button 
          className={`p-2 rounded-full transition-colors ${
            darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
          }`}
          title="Notifications"
        >
          <span className="text-lg">◈</span>
        </button>

        {/* Profile Avatar Button */}
        {/* Shows just the letter "A" in a red circle */}
        {/* Clicking doesn't do anything yet - just shows a profile spot */}
        <button 
          className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold transition-colors ${
            darkMode ? 'bg-yt-red hover:bg-red-600' : 'bg-yt-red hover:bg-red-600'
          }`}
          title="Profile"
        >
          A
        </button>
      </div>
    </div>
  );
}
