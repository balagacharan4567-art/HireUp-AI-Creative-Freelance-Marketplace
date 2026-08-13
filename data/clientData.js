export const INITIAL_CLIENT_PROFILE = {
  name: 'NeuralCraft Studio',
  type: 'Creative Technology Startup',
  verified: true,
  avatar: 'NC',
  avatarBg: 'from-cyan-600 to-blue-700',
  location: 'San Francisco, CA',
  joinedDate: 'Jan 2025',
  projectsCompleted: 12,
  creatorsHired: 18,
  totalSpent: '$24,500',
  avgRatingGiven: 4.9,
  bio: 'We are a fast-growing creative AI startup building next-gen visual tools. We regularly hire top young video editors, 3D artists, UI designers, and motion graphics talent on HireUp.',
  industry: 'Creative Tech & AI'
};

export const INITIAL_CLIENT_JOBS = [
  {
    id: 'cjob-1',
    title: 'Brand Identity & Web UI Visual System',
    category: 'Graphic Design',
    budget: '$3,500',
    budgetType: 'Fixed Price',
    applicationsCount: 12,
    status: 'Reviewing Applicants',
    postedTime: '2 days ago',
    deadline: '2 Weeks',
    hiredCreator: null,
    escrowStatus: 'Pending Hire',
    description: 'Complete brand identity suite and Figma UI system for our flagship AI platform.',
    skills: ['Figma', 'Brand Identity', 'UI/UX', 'Vector Illustration'],
    levelPreference: 'Level 3 — Pro Visual Creator'
  },
  {
    id: 'cjob-2',
    title: 'YouTube Retention Video Editor',
    category: 'Video Editing',
    budget: '$1,200',
    budgetType: 'Fixed Price',
    applicationsCount: 8,
    status: 'Hiring',
    postedTime: '1 day ago',
    deadline: '4 Days',
    hiredCreator: null,
    escrowStatus: 'Pending Hire',
    description: 'Fast-paced editor needed for 15-minute product breakdown video with kinetic captions & sound design.',
    skills: ['Premiere Pro', 'DaVinci Resolve', 'Sound Design'],
    levelPreference: 'Level 3 — Pro Visual Creator'
  },
  {
    id: 'cjob-3',
    title: '3D Product Animation for Launch Teaser',
    category: '3D Design',
    budget: '$2,800',
    budgetType: 'Fixed Price',
    applicationsCount: 5,
    status: 'Active',
    postedTime: '3 days ago',
    deadline: '10 Days',
    hiredCreator: null,
    escrowStatus: 'Pending Hire',
    description: '15-second high-energy 3D product render with Blender textures & cyberpunk neon typography.',
    skills: ['Blender', 'Cinema 4D', 'Octane Render'],
    levelPreference: 'Level 4 — Master Creator'
  }
];

export const AI_RECOMMENDED_CREATORS = [
  {
    id: 'rec-1',
    name: 'Alex Rivera',
    handle: '@alex_creates',
    avatarBg: 'from-purple-600 to-indigo-700',
    avatarInitials: 'AR',
    level: 3,
    levelTitle: 'Pro Visual Creator',
    role: 'Senior Video Editor & Motion Artist',
    rating: 4.98,
    reviewsCount: 22,
    completedGigs: 18,
    hourlyRate: '$55/hr',
    aiMatch: 98,
    aiMatchLabel: 'AI Match — Prototype',
    portfolioViews: '2.4M Views',
    skills: ['Video Editing', 'Motion Graphics', 'Color Grading', 'Sound Design'],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    bio: 'Gen-Z creative editor specializing in YouTube retention editing, kinetic typography, and DaVinci color grading.',
    verified: true
  },
  {
    id: 'rec-2',
    name: 'Maya Chen',
    handle: '@mayaviz',
    avatarBg: 'from-pink-600 to-purple-700',
    avatarInitials: 'MC',
    level: 2,
    levelTitle: 'Rising Artist',
    role: '3D & Motion Designer',
    rating: 4.92,
    reviewsCount: 14,
    completedGigs: 11,
    hourlyRate: '$45/hr',
    aiMatch: 94,
    aiMatchLabel: 'AI Match — Prototype',
    portfolioViews: '1.8M Views',
    skills: ['3D Design', 'Motion Graphics', 'Key Art'],
    tools: ['Blender', 'After Effects', 'Photoshop'],
    bio: 'Crafting surreal 3D product renders, kinetic title loops, and dark aesthetic visuals.',
    verified: true
  },
  {
    id: 'rec-3',
    name: 'Rohan Mehta',
    handle: '@rohan_dop',
    avatarBg: 'from-amber-600 to-red-700',
    avatarInitials: 'RM',
    level: 4,
    levelTitle: 'Master Creator',
    role: 'Director of Photography & Colorist',
    rating: 5.0,
    reviewsCount: 38,
    completedGigs: 29,
    hourlyRate: '$75/hr',
    aiMatch: 91,
    aiMatchLabel: 'AI Match — Prototype',
    portfolioViews: '4.2M Views',
    skills: ['Cinematography', 'Lighting', 'Color Grading'],
    tools: ['RED Camera', 'DaVinci Resolve', 'Lightroom'],
    bio: 'Filmmaker and DOP with 5+ years experience shooting music videos, indie films, and commercial key shots.',
    verified: true
  },
  {
    id: 'rec-4',
    name: 'Sara Wilson',
    handle: '@saraw_design',
    avatarBg: 'from-emerald-600 to-teal-700',
    avatarInitials: 'SW',
    level: 1,
    levelTitle: 'Novice Creator',
    role: 'Junior Poster & Graphic Designer',
    rating: 4.85,
    reviewsCount: 6,
    completedGigs: 4,
    hourlyRate: '$30/hr',
    aiMatch: 86,
    aiMatchLabel: 'AI Match — Prototype',
    portfolioViews: '350K Views',
    skills: ['Graphic Design', 'Poster Design', 'Social Media Assets'],
    tools: ['Photoshop', 'Illustrator', 'Figma'],
    bio: 'Enthusiastic young designer building portfolio experience on HireUp. Quick turnarounds & high passion!',
    verified: true
  }
];

export const INITIAL_MESSAGES = [
  {
    id: 'm1',
    creatorName: 'Alex Rivera',
    creatorAvatarBg: 'from-purple-600 to-indigo-700',
    creatorInitials: 'AR',
    projectTitle: 'YouTube Retention Video Editor',
    lastMessage: 'I can deliver the first draft by Friday evening.',
    time: '10:42 AM',
    conversation: [
      { sender: 'client', text: 'Hi Alex! Loved your video editing portfolio reel. Can you deliver the first cut by Friday?', time: '10:30 AM' },
      { sender: 'creator', text: 'Thanks NeuralCraft team! Yes, I can deliver the first draft by Friday evening. I will focus heavily on retention pacing and custom sound design.', time: '10:42 AM' }
    ]
  },
  {
    id: 'm2',
    creatorName: 'Maya Chen',
    creatorAvatarBg: 'from-pink-600 to-purple-700',
    creatorInitials: 'MC',
    projectTitle: '3D Product Animation for Launch Teaser',
    lastMessage: 'Here is the preliminary 3D clay render test!',
    time: 'Yesterday',
    conversation: [
      { sender: 'client', text: 'Hi Maya, do you have experience with neon glass shaders in Blender?', time: 'Yesterday 3:15 PM' },
      { sender: 'creator', text: 'Here is the preliminary 3D clay render test! I set up custom glass absorption shaders.', time: 'Yesterday 4:20 PM' }
    ]
  }
];
