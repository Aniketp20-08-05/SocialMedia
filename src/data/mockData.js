export const currentUser = {
  id: 'u1',
  name: 'Aniket Parmar',
  handle: '@aniket_prodigy',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
  bio: 'Full Stack Developer | Building the future of social interaction.',
  followers: 1240,
  following: 560,
  postsCount: 42
};

export const initialPosts = [
  {
    id: 'p1',
    user: {
      id: 'u2',
      name: 'Sarah Chen',
      handle: '@sarahcodes',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
    },
    content: "Just finished building a new feature with Framer Motion. The animations are so smooth! 🚀 #webdev #javascript #react",
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    likes: 124,
    comments: [
      { id: 'c1', user: 'u1', text: 'Looks amazing, Sarah!' },
      { id: 'c2', user: 'u3', text: 'Which library did you use for the drag-and-drop?' }
    ],
    timestamp: '2h ago',
    isLiked: false
  },
  {
    id: 'p2',
    user: {
      id: 'u3',
      name: 'Marcus Wright',
      handle: '@mwright_design',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop'
    },
    content: "Design is not just what it looks like and feels like. Design is how it works. - Steve Jobs",
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?w=800&q=80',
    likes: 89,
    comments: [],
    timestamp: '5h ago',
    isLiked: true
  },
  {
    id: 'p3',
    user: {
      id: 'u4',
      name: 'Elena Rodriguez',
      handle: '@elena_pixels',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop'
    },
    content: "Sunset at the Golden Gate Bridge was breathtaking today. 🌅 #photography #travel #goldengate",
    image: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800&q=80',
    likes: 256,
    comments: [
      { id: 'c3', user: 'u1', text: 'Beautiful shot!' }
    ],
    timestamp: '1d ago',
    isLiked: false
  }
];

export const trendingTopics = [
  { name: '#ReactJS', posts: '12.5k' },
  { name: '#WebDesign', posts: '8.2k' },
  { name: '#OpenSource', posts: '5.1k' },
  { name: '#JavaScript', posts: '15.3k' },
  { name: '#Productivity', posts: '3.4k' }
];

export const suggestedUsers = [
  {
    id: 'u5',
    name: 'David Miller',
    handle: '@davidm',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop'
  },
  {
    id: 'u6',
    name: 'Sophia Lee',
    handle: '@sophia_tech',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop'
  }
];
