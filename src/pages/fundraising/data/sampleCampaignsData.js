// Sample fundraising campaigns data
export const sampleCampaigns = [
  {
    id: 'sample-1',
    title: 'Medical Support for Cancer Patient',
    organizer: 'Helping Hands Foundation',
    category: 'Medical',
    location: {
      locality: 'Ganapathy',
      area: 'Kuniamuthur',
      region: 'Coimbatore West',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    goal_amount: 500000,
    raised_amount: 325000,
    supporters: 156,
    days_left: 15,
    description: 'Help us raise funds for cancer treatment of a young mother. Every contribution matters!',
    image: '/medical.png',
    status: 'active',
    isSample: true
  },
  {
    id: 'sample-2',
    title: 'Education for Underprivileged Children',
    organizer: 'Bright Future Trust',
    category: 'Education',
    location: {
      locality: 'Singanallur',
      area: 'Ondipudur',
      region: 'Coimbatore South',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    goal_amount: 200000,
    raised_amount: 180000,
    supporters: 89,
    days_left: 8,
    description: 'Providing quality education materials and resources for 50 underprivileged children.',
    image: '/education.png',
    status: 'active',
    isSample: true
  },
  {
    id: 'sample-3',
    title: 'Community Park Development',
    organizer: 'Green Coimbatore Initiative',
    category: 'Community',
    location: {
      locality: 'Saravanampatti',
      area: 'Vilankurichi',
      region: 'Coimbatore North',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    goal_amount: 1000000,
    raised_amount: 450000,
    supporters: 234,
    days_left: 30,
    description: 'Building a green park with playground facilities for our growing community.',
    image: '/park.png',
    status: 'active',
    isSample: true
  }
];

export const campaignCategories = [
  'All Categories',
  'Medical',
  'Education',
  'Community',
  'Environment',
  'Animals',
  'Emergency',
  'Social Cause'
];
