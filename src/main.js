const videos = [
  {
    id: 1,
    title: 'Learn React Hooks in 10 Minutes',
    channel: 'Web Dev Academy',
    views: '245K views',
    uploadedAt: '2 days ago',
    duration: '10:23',
    thumbnail: 'play',
    thumbnailImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'W',
  },
  {
    id: 2,
    title: 'Building Responsive Websites with Tailwind CSS',
    channel: 'CSS Masters',
    views: '182K views',
    uploadedAt: '1 week ago',
    duration: '24:15',
    thumbnail: 'diamond',
    thumbnailImage: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'C',
  },
  {
    id: 3,
    title: 'JavaScript ES6 Features Explained',
    channel: 'Code Warriors',
    views: '521K views',
    uploadedAt: '2 weeks ago',
    duration: '31:42',
    thumbnail: 'bolt',
    thumbnailImage: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'C',
  },
  {
    id: 4,
    title: 'Full Stack Web Development Tutorial',
    channel: 'DevMasters Pro',
    views: '1.2M views',
    uploadedAt: '3 weeks ago',
    duration: '2:15:30',
    thumbnail: 'block',
    thumbnailImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'D',
  },
  {
    id: 5,
    title: 'Node.js Backend API Development',
    channel: 'Backend Bytes',
    views: '356K views',
    uploadedAt: '1 month ago',
    duration: '1:45:20',
    thumbnail: 'bar',
    thumbnailImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'B',
  },
  {
    id: 6,
    title: 'React State Management with Redux',
    channel: 'React Guru',
    views: '428K views',
    uploadedAt: '3 days ago',
    duration: '42:18',
    thumbnail: 'gem',
    thumbnailImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'R',
  },
  {
    id: 7,
    title: 'Web Design UI/UX Best Practices',
    channel: 'Design Studio',
    views: '312K views',
    uploadedAt: '5 days ago',
    duration: '28:50',
    thumbnail: 'circle',
    thumbnailImage: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'D',
  },
  {
    id: 8,
    title: 'TypeScript for JavaScript Developers',
    channel: 'Type Masters',
    views: '267K views',
    uploadedAt: '1 week ago',
    duration: '38:45',
    thumbnail: 'block',
    thumbnailImage: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'T',
  },
  {
    id: 9,
    title: 'Database Design and SQL Mastery',
    channel: 'Data Experts',
    views: '189K views',
    uploadedAt: '2 weeks ago',
    duration: '55:12',
    thumbnail: 'rectangle',
    thumbnailImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'D',
  },
  {
    id: 10,
    title: 'Web Performance Optimization Guide',
    channel: 'Speed Hackers',
    views: '298K views',
    uploadedAt: '4 days ago',
    duration: '33:25',
    thumbnail: 'diamond',
    thumbnailImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'S',
  },
  {
    id: 11,
    title: 'Git and GitHub Workflow Mastery',
    channel: 'Version Control Pro',
    views: '412K views',
    uploadedAt: '6 days ago',
    duration: '29:15',
    thumbnail: 'gem',
    thumbnailImage: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'V',
  },
  {
    id: 12,
    title: 'Testing and Debugging React Apps',
    channel: 'Quality Assurance Team',
    views: '356K views',
    uploadedAt: '1 week ago',
    duration: '41:30',
    thumbnail: 'play',
    thumbnailImage: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
    channelAvatar: 'Q',
  },
];

const sections = [
  { title: 'Recommended For You', range: [0, 3] },
  { title: 'Because You Watched', range: [3, 6] },
  { title: 'Trending Now', range: [6, 9] },
  { title: 'Latest Uploads', range: [9, 12] },
];

const trendingSearches = [
  'React tutorials',
  'Web development',
  'JavaScript tips',
  'CSS design',
  'Node.js projects',
  'Frontend libraries',
];

const state = {
  darkMode: readStoredDarkMode(),
  selectedVideo: null,
  sidebarCollapsed: false,
  searchInput: '',
  showSuggestions: false,
};

const app = document.querySelector('#root');

function readStoredDarkMode() {
  const saved = localStorage.getItem('darkMode');
  return saved === null ? true : JSON.parse(saved);
}

function persistDarkMode() {
  localStorage.setItem('darkMode', JSON.stringify(state.darkMode));
  document.documentElement.classList.toggle('dark', state.darkMode);
}

function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);

  if (options.className) node.className = options.className;
  if (options.text !== undefined) node.textContent = options.text;
  if (options.html !== undefined) node.innerHTML = options.html;
  if (options.attrs) {
    Object.entries(options.attrs).forEach(([key, value]) => {
      node.setAttribute(key, value);
    });
  }
  if (options.events) {
    Object.entries(options.events).forEach(([eventName, handler]) => {
      node.addEventListener(eventName, handler);
    });
  }

  children.forEach((child) => node.append(child));
  return node;
}

function icon(name, className = '') {
  return el('span', {
    className: `icon icon-${name} ${className}`.trim(),
    attrs: { 'aria-hidden': 'true' },
  });
}

function render() {
  persistDarkMode();
  app.replaceChildren(renderNavbar(), renderSidebar(), state.selectedVideo ? renderPlayer() : renderGrid());
}

function renderNavbar() {
  const filteredSuggestions = trendingSearches.filter((search) =>
    search.toLowerCase().includes(state.searchInput.toLowerCase()),
  );

  const input = el('input', {
    className: 'search-input',
    attrs: {
      type: 'text',
      placeholder: 'Search',
      value: state.searchInput,
      autocomplete: 'off',
      'aria-label': 'Search videos',
    },
    events: {
      input: (event) => {
        state.searchInput = event.target.value;
        state.showSuggestions = state.searchInput.length > 0;
        render();
        document.querySelector('.search-input')?.focus();
      },
      focus: () => {
        state.showSuggestions = state.searchInput.length > 0;
        render();
        document.querySelector('.search-input')?.focus();
      },
    },
  });

  const suggestions =
    state.showSuggestions && filteredSuggestions.length
      ? el(
          'div',
          { className: 'search-suggestions' },
          filteredSuggestions.map((suggestion) =>
            el(
              'button',
              {
                className: 'suggestion-button',
                attrs: { type: 'button' },
                events: {
                  mousedown: (event) => event.preventDefault(),
                  click: () => {
                    state.searchInput = suggestion;
                    state.showSuggestions = false;
                    render();
                  },
                },
              },
              [icon('circle'), el('span', { text: suggestion })],
            ),
          ),
        )
      : null;

  const searchBox = el('div', { className: 'search-shell' }, [
    el('div', { className: 'search-row' }, [
      input,
      el('button', { className: 'search-button', attrs: { type: 'button', 'aria-label': 'Search' } }, [
        icon('search'),
      ]),
    ]),
  ]);

  if (suggestions) searchBox.append(suggestions);

  return el('header', { className: 'top-navbar' }, [
    el('button', { className: 'brand', attrs: { type: 'button', 'aria-label': 'FakeTube home' } }, [
      icon('play', 'brand-icon'),
      el('span', { text: 'FakeTube' }),
    ]),
    searchBox,
    el('div', { className: 'nav-actions' }, [
      el(
        'button',
        {
          className: 'icon-button',
          attrs: { type: 'button', title: 'Toggle dark mode', 'aria-label': 'Toggle dark mode' },
          events: {
            click: () => {
              state.darkMode = !state.darkMode;
              render();
            },
          },
        },
        [icon(state.darkMode ? 'sun' : 'moon')],
      ),
      el(
        'button',
        {
          className: 'icon-button',
          attrs: { type: 'button', title: 'Notifications', 'aria-label': 'Notifications' },
        },
        [icon('diamond')],
      ),
      el('button', { className: 'avatar-button', attrs: { type: 'button', title: 'Profile' }, text: 'A' }),
    ]),
  ]);
}

function renderSidebar() {
  const menuItems = [
    { id: 1, icon: 'home', label: 'Home', active: true },
    { id: 2, icon: 'bar', label: 'Shorts' },
    { id: 3, icon: 'diamond', label: 'Subscriptions' },
    { id: 4, icon: 'rectangle', label: 'Library' },
    { id: 5, icon: 'circle', label: 'History' },
  ];

  const navItems = menuItems.map((item) =>
    el(
      'button',
      {
        className: `sidebar-link ${item.active ? 'active' : ''}`,
        attrs: { type: 'button', title: item.label },
      },
      [icon(item.icon), state.sidebarCollapsed ? null : el('span', { text: item.label })].filter(Boolean),
    ),
  );

  return el('aside', { className: `sidebar ${state.sidebarCollapsed ? 'collapsed' : ''}` }, [
    el(
      'button',
      {
        className: 'collapse-button',
        attrs: { type: 'button', title: 'Toggle sidebar', 'aria-label': 'Toggle sidebar' },
        events: {
          click: () => {
            state.sidebarCollapsed = !state.sidebarCollapsed;
            render();
          },
        },
      },
      [icon(state.sidebarCollapsed ? 'arrow-right' : 'menu')],
    ),
    el('nav', { className: 'sidebar-nav', attrs: { 'aria-label': 'Primary navigation' } }, navItems),
    state.sidebarCollapsed
      ? null
      : el('div', { className: 'signin-panel' }, [
          el('p', { text: 'Sign in to like videos, comment, and subscribe.' }),
          el('button', { className: 'signin-button', attrs: { type: 'button' }, text: 'SIGN IN' }),
        ]),
  ].filter(Boolean));
}

function renderGrid() {
  return el(
    'main',
    { className: `content ${state.sidebarCollapsed ? 'sidebar-is-collapsed' : ''}` },
    sections.map((section) => {
      const [start, end] = section.range;
      return el('section', { className: 'video-section' }, [
        el('div', { className: 'section-heading' }, [
          el('h2', { text: section.title }),
          el('div', { className: 'accent-line' }),
        ]),
        el('div', { className: 'video-grid' }, videos.slice(start, end).map(renderVideoCard)),
      ]);
    }),
  );
}

function renderVideoCard(video) {
  return el(
    'article',
    {
      className: 'video-card',
      attrs: { tabindex: '0' },
      events: {
        click: () => {
          state.selectedVideo = video;
          window.scrollTo({ top: 0, behavior: 'smooth' });
          render();
        },
        keydown: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            state.selectedVideo = video;
            window.scrollTo({ top: 0, behavior: 'smooth' });
            render();
          }
        },
      },
    },
    [
      el('div', { className: 'thumbnail' }, [
        el('img', {
          className: 'thumbnail-art',
          attrs: { src: video.thumbnailImage, alt: '', loading: 'lazy' },
        }),
        el('span', { className: 'duration-badge', text: video.duration }),
        el('div', { className: 'play-overlay' }, [el('span', { className: 'play-disc' }, [icon('play')])]),
      ]),
      el('div', { className: 'video-meta' }, [
        el('div', { className: 'channel-avatar', text: video.channelAvatar }),
        el('div', { className: 'video-copy' }, [
          el('h3', { text: video.title }),
          el('p', { className: 'channel-name', text: video.channel }),
          el('p', { className: 'video-stats', text: `${video.views} - ${video.uploadedAt}` }),
        ]),
      ]),
    ],
  );
}

function renderPlayer() {
  const video = state.selectedVideo;

  return el('main', { className: `player-page ${state.sidebarCollapsed ? 'sidebar-is-collapsed' : ''}` }, [
    el('div', { className: 'player-toolbar' }, [
      el(
        'button',
        {
          className: 'back-button',
          attrs: { type: 'button' },
          events: {
            click: () => {
              state.selectedVideo = null;
              render();
            },
          },
        },
        [icon('arrow-left'), el('span', { text: 'Back' })],
      ),
    ]),
    el('div', { className: 'player-content' }, [
      el('div', { className: 'big-player' }, [
        el('img', { className: 'big-player-art', attrs: { src: video.thumbnailImage, alt: '' } }),
        el('span', { className: 'big-play-disc' }, [icon('play')]),
      ]),
      el('section', { className: 'watch-info' }, [
        el('h1', { text: video.title }),
        el('div', { className: 'watch-row' }, [
          el('div', { className: 'watch-channel' }, [
            el('div', { className: 'large-avatar', text: video.channelAvatar }),
            el('div', {}, [
              el('p', { className: 'watch-channel-name', text: video.channel }),
              el('p', { className: 'watch-stats', text: `${video.views} - ${video.uploadedAt}` }),
            ]),
          ]),
          el('button', { className: 'subscribe-button', attrs: { type: 'button' }, text: 'Subscribe' }),
        ]),
        el('div', { className: 'description-box' }, [
          el('p', {
            text:
              'This is a sample video description. In a real application, this would contain detailed information about the video content. Click the back button to return to the home page and explore more videos.',
          }),
        ]),
      ]),
    ]),
  ]);
}

render();
