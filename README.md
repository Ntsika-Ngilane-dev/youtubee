# 🎥 FakeTube - YouTube Homepage Clone

A fully functional YouTube homepage clone built with modern web technologies. Features a responsive video grid, dark mode with persistence, collapsible sidebar navigation, and real-time search suggestions.

---

## ✨ Key Features

- **Dark Mode Toggle** with persistent preference
- **Real-time Search** with autocomplete suggestions
- **Collapsible Sidebar** with smooth transitions
- **Responsive Video Grid** (mobile/tablet/desktop)
- **Hover Effects** with play button overlay
- **Video Metadata** (channel, views, duration, upload time)

---

## 🛠️ Built With

- **React 19.2.6** - UI component library
- **Vite 8.0.14** - Build tool & dev server
- **Tailwind CSS v3** - Utility-first styling
- **JavaScript ES6+** - Application logic

---

## 📁 Project Structure

```
FakeTube/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Navigation menu
│   │   ├── TopNavbar.jsx        # Search + dark mode
│   │   ├── VideoCard.jsx        # Video card component
│   │   └── VideoGrid.jsx        # Main content area
│   ├── App.jsx                  # Root component
│   ├── index.css                # Global styles
│   └── main.jsx                 # Entry point
├── tailwind.config.js           # Tailwind config
├── postcss.config.js            # PostCSS config
└── DEPLOYMENT_GUIDE.md          # Deploy instructions
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173/)
npm run dev

# Build for production
npm run build
```

---

## 🎯 Features Overview

### Dark Mode
- Toggle with ☀️/🌙 button
- Persists in localStorage
- Smooth color transitions

### Search
- Real-time filtering
- 6 trending suggestions
- Case-insensitive matching

### Sidebar
- 5 menu items (Home, Shorts, Subscriptions, Library, History)
- Collapse to icons only
- Smooth width transitions

### Video Grid
- Responsive: 1 col (mobile) → 4 cols (desktop)
- 3 sections: Recommended, Watched, Trending
- 12 sample videos with metadata

---

## 📊 Component Details

| Component | Purpose | Features |
|-----------|---------|----------|
| **App.jsx** | Root component | Dark mode state + localStorage |
| **TopNavbar** | Search & controls | Search suggestions, dark toggle |
| **Sidebar** | Navigation | Collapsible menu with 5 items |
| **VideoCard** | Video display | Hover effects, metadata |
| **VideoGrid** | Content area | Responsive grid, 3 sections |

---

## 🎨 Customization

Edit `tailwind.config.js` to change colors:
```javascript
colors: {
  'yt-red': '#FF0000',
  'yt-dark': '#0f0f0f',
}
```

Edit `src/components/VideoGrid.jsx` to add/modify videos.

---

## 📱 Responsive Breakpoints

- **Mobile** (<640px): 1 column
- **Tablet** (640-1024px): 2-3 columns
- **Desktop** (>1024px): 4 columns

---

## ✅ Testing Checklist

- [ ] Dark mode persists after page refresh
- [ ] Search suggestions filter in real-time
- [ ] Sidebar collapses and expands smoothly
- [ ] Video grid responsive on all sizes
- [ ] Hover effects show on video cards
- [ ] No console errors (F12)

---

## 🚀 Deployment

See **DEPLOYMENT_GUIDE.md** for:
- Netlify drag-and-drop setup
- GitHub + Netlify integration
- Build configuration
- Troubleshooting

---

## 🎬 Video Recording

See **LOOM_GUIDE.md** for:
- Complete recording script with timings
- Pro tips for quality recording
- Loom platform setup

---

## 📚 Learning Concepts

- React Hooks (useState, useEffect)
- Component composition
- Responsive design with Tailwind
- Browser localStorage API
- Real-time filtering

---

Made with ❤️ using React, Vite, and Tailwind CSS.
