// Sample events data for demonstration
export const sampleEvents = [
  {
    id: 'sample-1',
    title: 'Community Yoga Session',
    organizer: 'Wellness Community Group',
    event_type: 'Health & Wellness',
    location: {
      locality: 'Avinashi Road',
      area: 'Peelamedu',
      region: 'Coimbatore North',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    date: '2025-11-20',
    time: '6:00 AM - 7:30 AM',
    attendees: 45,
    max_attendees: 50,
    registration_fee: 0,
    description: 'Join us for a relaxing morning yoga session in the park. All levels welcome!',
    image: '/yoga.png',
    status: 'upcoming',
    isSample: true
  },
  {
    id: 'sample-2',
    title: 'Tech Meetup: AI & Machine Learning',
    organizer: 'Coimbatore Tech Community',
    event_type: 'Technology',
    location: {
      locality: 'RS Puram',
      area: 'Town Hall',
      region: 'Coimbatore Central',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    date: '2025-11-25',
    time: '6:00 PM - 9:00 PM',
    attendees: 120,
    max_attendees: 150,
    registration_fee: 200,
    description: 'Explore the latest trends in AI and ML with industry experts. Networking dinner included.',
    image: '/tech.png',
    status: 'upcoming',
    isSample: true
  },
  {
    id: 'sample-3',
    title: 'Annual Food Festival',
    organizer: 'Food Lovers Association',
    event_type: 'Food & Culture',
    location: {
      locality: 'Brookefields Mall',
      area: 'Saibaba Colony',
      region: 'Coimbatore South',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    date: '2025-12-05',
    time: '11:00 AM - 8:00 PM',
    attendees: 850,
    max_attendees: 1000,
    registration_fee: 50,
    description: 'Experience diverse cuisines from around the world. Live music and cooking demonstrations.',
    image: '/food.png',
    status: 'upcoming',
    isSample: true
  }
];

export const eventTypes = [
  'All Types',
  'Technology',
  'Health & Wellness',
  'Food & Culture',
  'Education',
  'Sports',
  'Arts & Music',
  'Business',
  'Social'
];
