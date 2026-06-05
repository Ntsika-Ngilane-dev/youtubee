import { useState } from 'react';

/**
 * Sidebar Component - The Navigation Menu on the Left
 * 
 * This sidebar has two states:
 * - EXPANDED (w-64): Full width showing text labels + icons
 * - COLLAPSED (w-16): Just icons stacked vertically
 * 
 * User can toggle between these states by clicking the collapse button
 * It stays fixed on the left side so you can navigate anywhere in the app
 * 
 * The sidebar contains:
 * - A collapse/expand toggle button
 * - Navigation menu items (Home, Shorts, Subscriptions, Library, History)
 * - A "Sign In" button at the bottom
 */
export default function Sidebar({ darkMode }) {
  // Collapsed State - Tracks whether sidebar is expanded or collapsed
  // false = expanded (show everything), true = collapsed (show only icons)
  const [isCollapsed, setIsCollapsed] = useState(false);

  /**
   * Menu Items Array
   * 
   * Each item has:
   * - id: Unique identifier for rendering
   * - icon: A minimalistic symbol (□ ▬ ◈ ▭ ◎)
   * - label: The text that shows when sidebar is expanded
   * - active: Whether this item is currently selected (Home is active by default)
   * 
   * The minimalistic icons mean:
   * □ = square (Home icon)
   * ▬ = horizontal line (Shorts)
   * ◈ = diamond (Subscriptions)
   * ▭ = rectangle (Library)
   * ◎ = circle with dot (History)
   */
  const menuItems = [
    { id: 1, icon: '□', label: 'Home', active: true },
    { id: 2, icon: '▬', label: 'Shorts' },
    { id: 3, icon: '◈', label: 'Subscriptions' },
    { id: 4, icon: '▭', label: 'Library' },
    { id: 5, icon: '◎', label: 'History' },
  ];

  return (
    // Sidebar container - fixed on left side
    // Responsive: w-16 on mobile (collapsed), normal width on desktop
    // Transitions smoothly when toggling collapse state
    // z-40 puts it above content but below navbar (z-50)
    <div
      className={`${
        isCollapsed ? 'w-16' : 'w-64'
      } ${darkMode ? 'bg-yt-dark' : 'bg-white'} ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      } fixed left-0 top-14 h-screen overflow-y-auto transition-all duration-300 z-40 flex flex-col border-r`}
    >
      {/* Collapse Button - Top of sidebar */}
      {/* Clicking this toggles the isCollapsed state */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`p-3 m-2 rounded-lg transition-colors ${
          darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
        }`}
        title="Toggle sidebar"
      >
        {/* Icon changes based on collapsed state: hamburger menu or arrow */}
        <span className="text-xl">{isCollapsed ? '→' : '☰'}</span>
      </button>

      {/* Navigation Menu - Takes up middle space and grows */}
      <nav className="flex-1 space-y-1 px-2">
        {/* Map through menu items and create a button for each */}
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`w-full flex items-center gap-4 px-3 py-3 rounded-lg transition-colors ${
              // If this item is active, show it highlighted
              item.active
                ? `${
                    darkMode
                      ? 'bg-gray-700 text-white'
                      : 'bg-gray-100 text-black'
                  }`
                // If not active, show it in gray and highlight on hover
                : `${
                    darkMode
                      ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-black'
                  }`
            } text-sm font-medium`}
          >
            {/* Icon - Always shows, centered */}
            <span className="text-lg flex-shrink-0 w-6 flex justify-center">{item.icon}</span>
            {/* Label - Only shows if NOT collapsed */}
            {!isCollapsed && <span className="truncate">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Sign In Section - Bottom of sidebar */}
      {/* Only shows when sidebar is expanded (!isCollapsed) */}
      {!isCollapsed && (
        <div className={`p-4 border-t ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          {/* Helper text */}
          <p className={`text-xs mb-3 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Sign in to like videos, comment, and subscribe.
          </p>
          {/* Sign In button - Red outline, no background */}
          <button className={`w-full py-2 px-4 border rounded-full font-medium text-sm transition-colors ${
            darkMode
              ? 'border-gray-600 text-yt-red hover:bg-gray-800'
              : 'border-yt-red text-yt-red hover:bg-red-50'
          }`}>
            SIGN IN
          </button>
        </div>
      )}
    </div>
  );
}
