// Sample parking data for display
export const sampleParkingSpots = [
  {
    id: 'sample-1',
    location: {
      locality: 'Gandhipuram Main Road',
      area: 'Gandhipuram',
      region: 'Coimbatore Central',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    pricing: {
      hourly_rate: 18
    },
    total_spots: 2,
    available_spots: 2,
    rating: 4.5,
    description: 'Secure covered parking near shopping complex',
    image: '/indicube.png',
    isSample: true
  },
  {
    id: 'sample-2',
    location: {
      locality: 'Avinashi Road Junction',
      area: 'Peelamedu',
      region: 'Coimbatore North',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    pricing: {
      hourly_rate: 25
    },
    total_spots: 3,
    available_spots: 3,
    rating: 4.8,
    description: 'Well-lit parking with 24/7 security',
    image: '/Parsians.png',
    isSample: true
  },
  {
    id: 'sample-3',
    location: {
      locality: 'Sathy Road',
      area: 'Saravanampatti',
      region: 'Coimbatore West',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    pricing: {
      hourly_rate: 35
    },
    total_spots: 50,
    available_spots: 42,
    rating: 4.9,
    description: 'Large commercial parking facility',
    image: '/parking.png',
    isSample: true
  }
];
