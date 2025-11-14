export const samplePosts = [
  {
    id: 1,
    isSample: true,
    author: {
      name: 'Priya Sharma',
      username: '@priya_s',
      avatar: '👩‍💼',
      verified: true
    },
    content: 'Great community meeting today! 🎉 Discussed plans for the new playground. So excited to see it come to life! #CommunityFirst',
    image: null,
    timestamp: '2 hours ago',
    likes: 124,
    comments: 18,
    shares: 5,
    liked: false,
    category: 'Community',
    type: 'text'
  },
  {
    id: 2,
    isSample: true,
    author: {
      name: 'Rahul Patel',
      username: '@rahul_p',
      avatar: '👨‍🔧',
      verified: false
    },
    content: 'Just finished fixing the community garden fence. Fresh vegetables coming soon! 🌱🥕',
    image: 'gradient-1',
    timestamp: '5 hours ago',
    likes: 89,
    comments: 12,
    shares: 3,
    liked: true,
    category: 'Garden',
    type: 'image'
  },
  {
    id: 3,
    isSample: true,
    author: {
      name: 'Anjali Reddy',
      username: '@anjali_r',
      avatar: '👩‍🎓',
      verified: true
    },
    content: 'Yoga session every morning at 6 AM in the community park! All ages welcome. Join us for a healthy start! 🧘‍♀️',
    image: 'gradient-2',
    timestamp: '1 day ago',
    likes: 234,
    comments: 45,
    shares: 12,
    liked: false,
    category: 'Health',
    type: 'image'
  }
];

export const postCategories = [
  'All',
  'Community',
  'Events',
  'Health',
  'Garden',
  'Safety',
  'Education',
  'Entertainment'
];
