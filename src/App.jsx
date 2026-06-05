import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import VideoGrid from './components/VideoGrid';
import VideoPlayer from './components/VideoPlayer';
import './App.css';

/**
 * App Component - The Root of Everything
 * 
 * This is the main component that holds all the app state and orchestrates
 * everything else. Think of it as the conductor of an orchestra - all the other
 * components are musicians, and this one tells them when to play and what to play.
 * 
 * Key Responsibilities:
 * 1. Managing dark mode state and persisting it to localStorage
 * 2. Keeping track of which video the user clicked on (if any)
 * 3. Deciding whether to show the video grid or the video player
 * 4. Passing state and callbacks down to child components
 */
function App() {
  // Dark Mode State Management
  // This uses a function inside useState to run only once on mount (optimization)
  // It checks if there's a saved preference in localStorage, otherwise defaults to true (dark mode on)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  // Video Selection State
  // When user clicks a video, this stores the video object
  // When null, we show the grid. When it has a video, we show the player
  const [selectedVideo, setSelectedVideo] = useState(null);

  /**
   * Effect Hook - Syncs Dark Mode with Browser Storage & DOM
   * 
   * This runs every time darkMode changes and does two things:
   * 1. Saves the current dark mode preference to localStorage so it survives page refreshes
   * 2. Adds/removes the 'dark' class to the HTML element so Tailwind knows to apply dark styles
   * 
   * How Tailwind sees it:
   * - Dark mode ON → adds 'dark' class → Tailwind applies dark styles
   * - Dark mode OFF → removes 'dark' class → Tailwind applies light styles
   */
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]); // This effect runs whenever darkMode changes

  /**
   * Toggle Dark Mode Handler
   * Simple function that flips dark mode on/off
   * Gets called by the TopNavbar component when user clicks the sun/moon button
   */
  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  /**
   * Main JSX
   * 
   * The layout is:
   * 1. TopNavbar - Always visible at the top (has search, dark mode toggle, profile)
   * 2. Sidebar - Always visible on the left (has navigation menu)
   * 3. Main Content Area - Either the video grid OR the video player (conditional)
   * 
   * Conditional Rendering:
   * - If selectedVideo is NOT null → show VideoPlayer with the clicked video
   * - If selectedVideo IS null → show VideoGrid with all videos
   */
  return (
    <div className={darkMode ? 'dark' : ''}>
      {/* Top Navigation Bar - Always visible */}
      <TopNavbar 
        darkMode={darkMode} 
        onToggleDarkMode={handleToggleDarkMode} 
      />

      {/* Left Sidebar Navigation - Always visible */}
      <Sidebar darkMode={darkMode} />

      {/* Main Content Area - Shows either grid OR player depending on state */}
      {selectedVideo ? (
        // If user clicked a video, show the video player page
        <VideoPlayer 
          video={selectedVideo} 
          darkMode={darkMode} 
          onBack={() => setSelectedVideo(null)} // Back button sets selectedVideo to null
        />
      ) : (
        // If no video is selected, show the grid of all videos
        <VideoGrid 
          darkMode={darkMode} 
          onVideoClick={setSelectedVideo} // When user clicks a video, store it in selectedVideo
        />
      )}
    </div>
  );
}

export default App;
