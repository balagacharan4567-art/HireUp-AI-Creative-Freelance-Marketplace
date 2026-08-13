export const CATEGORIES = [
  {
    id: 'video-editing',
    title: 'Video Editors',
    iconName: 'Video',
    description: 'YouTube edits, cinematic vlogs, reels, commercial cuts, & pacing masters.',
    count: '3.4k+ Talent',
    badge: 'Popular',
    gradient: 'from-purple-500/20 to-indigo-500/20',
    borderColor: 'group-hover:border-purple-500/50',
    accentColor: 'text-purple-400',
    tags: ['Reels & Shorts', 'Color Grading', 'Documentary', 'Vlogs']
  },
  {
    id: 'graphic-design',
    title: 'Graphic Designers',
    iconName: 'Palette',
    description: 'Brand identity, UI assets, merch design, thumbnails & visual storytelling.',
    count: '4.8k+ Talent',
    badge: 'High Demand',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'group-hover:border-blue-500/50',
    accentColor: 'text-blue-400',
    tags: ['Branding', 'Social Media', 'UI/UX', 'Illustration']
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics Artists',
    iconName: 'Sparkles',
    description: 'Title intros, 2D/3D kinetic typography, logo animation & overlay FX.',
    count: '2.1k+ Talent',
    badge: 'Trending',
    gradient: 'from-pink-500/20 to-purple-500/20',
    borderColor: 'group-hover:border-pink-500/50',
    accentColor: 'text-pink-400',
    tags: ['After Effects', 'Kinetic Type', 'Logo FX', 'Explainers']
  },
  {
    id: 'cinematography',
    title: 'Cinematographers',
    iconName: 'Camera',
    description: 'Director of photography, camera ops, music video shoots & film visuals.',
    count: '1.6k+ Talent',
    badge: 'Pro Verified',
    gradient: 'from-amber-500/20 to-orange-500/20',
    borderColor: 'group-hover:border-amber-500/50',
    accentColor: 'text-amber-400',
    tags: ['Music Videos', 'Short Films', 'Commercials', 'Lighting']
  },
  {
    id: 'photography',
    title: 'Photographers',
    iconName: 'Image',
    description: 'Portraiture, product stills, event captures, editorial & streetwear shoots.',
    count: '2.9k+ Talent',
    badge: 'Creative',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    borderColor: 'group-hover:border-emerald-500/50',
    accentColor: 'text-emerald-400',
    tags: ['Fashion', 'Product', 'Events', 'High Retouch']
  },
  {
    id: 'animation',
    title: 'Animators',
    iconName: 'Clapperboard',
    description: '2D frame-by-frame, 3D character animation, anime style & stop motion.',
    count: '1.8k+ Talent',
    badge: 'Top Rated',
    gradient: 'from-violet-500/20 to-purple-500/20',
    borderColor: 'group-hover:border-violet-500/50',
    accentColor: 'text-violet-400',
    tags: ['Blender', '2D Frame', 'Character Rig', 'Anime']
  },
  {
    id: 'poster-designers',
    title: 'Poster Designers',
    iconName: 'Layers',
    description: 'Movie key art, event flyers, album covers, gig posters & key visuals.',
    count: '1.2k+ Talent',
    badge: 'Hot Gigs',
    gradient: 'from-rose-500/20 to-red-500/20',
    borderColor: 'group-hover:border-rose-500/50',
    accentColor: 'text-rose-400',
    tags: ['Album Covers', 'Movie Posters', 'Event Flyers', 'Photoshop']
  },
  {
    id: 'content-creators',
    title: 'Content Creators',
    iconName: 'Tv',
    description: 'UGC videos, brand ambassador shorts, host commentary & viral hooks.',
    count: '3.9k+ Talent',
    badge: 'Fast Delivery',
    gradient: 'from-cyan-500/20 to-blue-500/20',
    borderColor: 'group-hover:border-cyan-500/50',
    accentColor: 'text-cyan-400',
    tags: ['UGC Ads', 'TikTok Hooks', 'Product Reviews', 'Voiceover']
  }
];

export const FEATURED_CREATORS = [
  {
    id: 'c1',
    name: 'Aarav Sharma',
    handle: '@aarav_edits',
    role: 'Cinematic Video Editor',
    location: 'Mumbai, IN',
    avatarBg: 'from-purple-600 to-indigo-700',
    avatarInitials: 'AS',
    rating: 4.98,
    reviewsCount: 142,
    hourlyRate: '$45/hr',
    badge: 'Top 1% Creator',
    bio: 'Specialized in YouTube storytelling, fast-paced retention editing, and Sound Design for top creators with over 50M total views.',
    skills: ['Premiere Pro', 'DaVinci Resolve', 'Sound Design', 'Color Grading'],
    portfolioWorks: [
      { title: 'Neon Nights Travel Vlog', category: 'Video Edit', views: '2.4M', color: 'from-purple-900 to-indigo-900' },
      { title: 'Cyberpunk Commercial Cut', category: 'Color Grade', views: '850K', color: 'from-blue-900 to-slate-900' },
      { title: 'Indie Film Teaser Trailer', category: 'Sound Design', views: '1.1M', color: 'from-violet-900 to-pink-900' }
    ]
  },
  {
    id: 'c2',
    name: 'Maya Lin',
    handle: '@mayaviz',
    role: '3D & Motion Graphics Artist',
    location: 'Vancouver, CA',
    avatarBg: 'from-pink-600 to-purple-700',
    avatarInitials: 'ML',
    rating: 5.0,
    reviewsCount: 98,
    hourlyRate: '$65/hr',
    badge: 'AI Master',
    bio: 'Crafting kinetic typography, 3D product renders, and surreal loops for tech brands and indie musicians globally.',
    skills: ['Cinema 4D', 'After Effects', 'Blender', 'Octane Render'],
    portfolioWorks: [
      { title: 'Futuristic Sneaker Render', category: '3D Animation', views: '4.1M', color: 'from-pink-900 to-purple-950' },
      { title: 'Kinetic Music Video Intros', category: 'Motion Graphic', views: '1.8M', color: 'from-cyan-900 to-indigo-950' },
      { title: 'Brand Identity Reveal', category: 'Title Design', views: '920K', color: 'from-indigo-900 to-violet-950' }
    ]
  },
  {
    id: 'c3',
    name: 'Kaelen Vance',
    handle: '@kaelen_lens',
    role: 'Director of Photography & Editor',
    location: 'Austin, TX',
    avatarBg: 'from-amber-600 to-red-700',
    avatarInitials: 'KV',
    rating: 4.95,
    reviewsCount: 84,
    hourlyRate: '$70/hr',
    badge: 'Pro Filmmaker',
    bio: 'Shot & edited over 40+ music videos for indie rock & hip hop artists. Anamorphic lens enthusiast and low-light visual artist.',
    skills: ['RED Camera', 'Lighting Rig', 'Steadicam', 'Final Cut Pro'],
    portfolioWorks: [
      { title: 'Midnight City Music Video', category: 'Cinematography', views: '3.5M', color: 'from-amber-950 to-orange-900' },
      { title: 'Streetwear Autumn Lookbook', category: 'Commercial', views: '640K', color: 'from-red-950 to-amber-900' },
      { title: 'Documentary on Urban Art', category: 'Film Shot', views: '1.2M', color: 'from-yellow-950 to-stone-900' }
    ]
  },
  {
    id: 'c4',
    name: 'Zoe Thorne',
    handle: '@zoethornedesign',
    role: 'Poster & Album Art Designer',
    location: 'London, UK',
    avatarBg: 'from-emerald-600 to-teal-700',
    avatarInitials: 'ZT',
    rating: 4.97,
    reviewsCount: 116,
    hourlyRate: '$50/hr',
    badge: 'Rising Star',
    bio: 'Vintage aesthetics, dark surrealism, and bold typography. Designed official artwork for Spotify playlists and festival posters.',
    skills: ['Photoshop', 'Illustrator', 'Mixed Media', 'Typography'],
    portfolioWorks: [
      { title: 'Electric Festival Poster 2026', category: 'Key Art', views: '500K', color: 'from-emerald-950 to-teal-900' },
      { title: 'Vinyl Cover for "Echoes"', category: 'Album Cover', views: '1.4M', color: 'from-cyan-950 to-blue-900' },
      { title: 'Retro Sci-Fi Film Key Art', category: 'Poster Design', views: '780K', color: 'from-teal-950 to-green-900' }
    ]
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Showcase Your Work',
    subtitle: 'Create a High-Impact Profile',
    description: 'Build a sleek dark-mode portfolio in minutes. Upload video reels, designs, photos, or motion clips to show your true creative style.',
    iconName: 'UserCheck',
    tag: 'For Creators',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    number: '02',
    title: 'Smart AI Matching',
    subtitle: 'Get Matched, Not Overwhelmed',
    description: 'Our creative AI matches creator skillsets directly with client project specs, eliminating low-quality client spam and wage bidding.',
    iconName: 'Zap',
    tag: 'Instant Discovery',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    number: '03',
    title: 'Collaborate Seamlessly',
    subtitle: 'Built-in Proofing & Feedback',
    description: 'Review video frames, comment directly on design drafts, and track project revisions without jumping between 5 different apps.',
    iconName: 'MessageSquareCheck',
    tag: 'Zero Friction',
    color: 'from-pink-500 to-purple-500'
  },
  {
    number: '04',
    title: 'Get Paid & Scale',
    subtitle: 'Protected Escrow & Growth',
    description: 'Clients deposit funds before work begins. Get paid on time, earn badges, build client trust, and scale your creative business.',
    iconName: 'ShieldCheck',
    tag: 'Guaranteed Payouts',
    color: 'from-emerald-500 to-teal-500'
  }
];

export const WHY_HIREUP_FEATURES = [
  {
    title: 'Built for Gen-Z Creators',
    description: 'Say goodbye to outdated 2000s freelance portals. HireUp is visually vibrant, fast, and crafted around modern creative workflows.',
    iconName: 'Sparkle',
    accent: 'border-purple-500/30 bg-purple-500/10 text-purple-400'
  },
  {
    title: 'Fair Compensation Guarantee',
    description: 'We ban lowball requests and unrealistic budgets. Every gig on HireUp respects your technical creative effort and market value.',
    iconName: 'DollarSign',
    accent: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
  },
  {
    title: 'AI Portfolio Tagging',
    description: 'Upload your raw video cuts or poster renders—our AI automatically extracts color palettes, style tags, and video pacing.',
    iconName: 'Cpu',
    accent: 'border-blue-500/30 bg-blue-500/10 text-blue-400'
  },
  {
    title: 'Verified Client Profiles',
    description: 'HireUp screens brands, YouTubers, agencies, and musicians before they post gigs to ensure safe & professional communication.',
    iconName: 'CheckCircle2',
    accent: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400'
  },
  {
    title: 'Direct Video & Asset Proofing',
    description: 'Clients point-and-click directly on specific video timestamps or design canvas layers to give clear, constructive notes.',
    iconName: 'Layers',
    accent: 'border-pink-500/30 bg-pink-500/10 text-pink-400'
  },
  {
    title: 'Creative Community Hub',
    description: 'Join creator masterclasses, share asset presets, find co-creators for joint projects, and build lifelong creative networks.',
    iconName: 'Users',
    accent: 'border-amber-500/30 bg-amber-500/10 text-amber-400'
  }
];

export const STATS = [
  { value: '12,500+', label: 'Verified Young Creators' },
  { value: '$4.2M+', label: 'Earned by Creatives' },
  { value: '99.2%', label: 'On-Time Project Delivery' },
  { value: '45 Min', label: 'Avg. AI Client Matching' }
];
