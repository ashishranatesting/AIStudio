export const sidebarNavigation = [
  {
    section: 'Main',
    items: [
      { label: 'Home', href: '/home', icon: 'LayoutDashboard', badge: null },
      { label: 'Discover', href: '/discover', icon: 'Compass', badge: '15' },
      { label: 'Categories', href: '/categories', icon: 'Layers', badge: null },
    ],
  },
  {
    section: 'Lifecycle',
    items: [
      { label: 'Evaluate', href: '/evaluate', icon: 'FlaskConical', badge: null },
      { label: 'Use', href: '/use', icon: 'PlayCircle', badge: null },
      { label: 'Govern', href: '/govern', icon: 'Shield', badge: null },
      { label: 'Grow', href: '/grow', icon: 'TrendingUp', badge: null },
    ],
  },
  {
    section: 'My Hub',
    items: [
      { label: 'Favorites', href: '/favorites', icon: 'Heart', badge: null },
      { label: 'Owner Dashboard', href: '/dashboard/owner', icon: 'BarChart3', badge: null },
      { label: 'Submit Agent', href: '/submit', icon: 'Plus', badge: null },
    ],
  },
  {
    section: 'Resources',
    items: [
      { label: 'Release Notes', href: '/release-notes', icon: 'ScrollText', badge: '3' },
      { label: 'Help & Support', href: '/support', icon: 'LifeBuoy', badge: null },
      { label: 'Settings', href: '/settings', icon: 'Settings', badge: null },
    ],
  },
]

export const userMenuItems = [
  { label: 'My Profile', href: '/profile', icon: 'User' },
  { label: 'My Agents', href: '/my-agents', icon: 'Bot' },
  { label: 'Preferences', href: '/settings', icon: 'Sliders' },
  { label: 'separator' },
  { label: 'Sign Out', href: '/login', icon: 'LogOut', variant: 'destructive' },
]

export const mockUser = {
  name: 'Alex Rivera',
  email: 'alex.rivera@company.internal',
  team: 'Platform Engineering',
  role: 'Developer',
  avatar: null,
  initials: 'AR',
}
