export const userProfileData = {
  id: 'user_123',
  full_name: 'Priya Sharma',
  username: '@priya_sharma',
  email: 'priya.sharma@example.com',
  avatar: '👩‍💼',
  cover_gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  bio: 'Community advocate | Tech enthusiast | Helping build better neighborhoods 🌟',
  location: 'Mumbai, Maharashtra',
  joined: 'January 2024',
  verified: true,
  stats: {
    posts: 156,
    followers: 2340,
    following: 890
  },
  badges: [
    { id: 1, name: 'Early Adopter', icon: '🌟', color: '#667eea' },
    { id: 2, name: 'Community Leader', icon: '👑', color: '#f093fb' },
    { id: 3, name: 'Helpful Neighbor', icon: '🤝', color: '#43e97b' }
  ],
  interests: [
    'Community Events',
    'Gardening',
    'Yoga',
    'Technology',
    'Education',
    'Environment'
  ]
};

export const userPosts = [
  {
    id: 1,
    type: 'post',
    content: 'Great community meeting today! 🎉 Discussed plans for the new playground.',
    image: 'gradient-1',
    timestamp: '2 hours ago',
    likes: 124,
    comments: 18,
    category: 'Community'
  },
  {
    id: 2,
    type: 'event',
    content: 'Hosting yoga session tomorrow morning at 6 AM in the community park!',
    image: 'gradient-2',
    timestamp: '1 day ago',
    likes: 234,
    comments: 45,
    category: 'Health'
  },
  {
    id: 3,
    type: 'service',
    content: 'Offering free tutoring for kids this weekend. Math and Science subjects.',
    timestamp: '3 days ago',
    likes: 89,
    comments: 23,
    category: 'Education'
  }
];

export const userActivity = [
  {
    id: 1,
    type: 'parking',
    title: 'Booked parking spot',
    description: 'Gate 2 - Spot A12',
    timestamp: '5 hours ago',
    icon: '🚗'
  },
  {
    id: 2,
    type: 'event',
    title: 'Registered for event',
    description: 'Community Tech Meetup',
    timestamp: '1 day ago',
    icon: '🎉'
  },
  {
    id: 3,
    type: 'fundraising',
    title: 'Donated to campaign',
    description: 'Medical Support Fund - ₹5,000',
    timestamp: '2 days ago',
    icon: '💰'
  }
];
