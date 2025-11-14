// Sample services data for demonstration
export const sampleServices = [
  {
    id: 'sample-1',
    category: 'Electronics',
    service_name: 'Electronics Repair & Maintenance',
    provider_name: 'TechFix Solutions',
    location: {
      locality: 'RS Puram',
      area: 'Lakshmi Mills',
      region: 'Coimbatore Central',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    pricing: {
      starting_price: 150,
      price_type: 'per service'
    },
    status: 'open',
    availability: {
      days: 'Mon-Sat',
      timings: '9:00 AM - 7:00 PM'
    },
    rating: 4.7,
    total_bookings: 234,
    description: 'Expert repair services for all electronic devices including TV, AC, refrigerators, and washing machines',
    image: '/electronics.png',
    services_offered: ['TV Repair', 'AC Service', 'Refrigerator Repair', 'Washing Machine Fix'],
    isSample: true
  },
  {
    id: 'sample-2',
    category: 'House Care',
    service_name: 'Home Cleaning & Maintenance',
    provider_name: 'CleanHome Services',
    location: {
      locality: 'Saibaba Colony',
      area: 'Race Course',
      region: 'Coimbatore South',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    pricing: {
      starting_price: 299,
      price_type: 'per visit'
    },
    status: 'open',
    availability: {
      days: 'Daily',
      timings: '7:00 AM - 8:00 PM'
    },
    rating: 4.9,
    total_bookings: 456,
    description: 'Professional home cleaning, deep cleaning, pest control, and home maintenance services',
    image: '/housecare.png',
    services_offered: ['Deep Cleaning', 'Pest Control', 'Plumbing', 'Electrical Work'],
    isSample: true
  },
  {
    id: 'sample-3',
    category: 'Nursery',
    service_name: 'Plant Nursery & Landscaping',
    provider_name: 'Green Garden Nursery',
    location: {
      locality: 'Thudiyalur Road',
      area: 'Vellalore',
      region: 'Coimbatore North',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    pricing: {
      starting_price: 50,
      price_type: 'per plant'
    },
    status: 'open',
    availability: {
      days: 'Mon-Sun',
      timings: '6:00 AM - 6:00 PM'
    },
    rating: 4.8,
    total_bookings: 189,
    description: 'Wide variety of indoor and outdoor plants, garden supplies, and professional landscaping services',
    image: '/nursery.png',
    services_offered: ['Indoor Plants', 'Outdoor Plants', 'Garden Design', 'Plant Care'],
    isSample: true
  },
  {
    id: 'sample-4',
    category: 'Health',
    service_name: 'Home Healthcare Services',
    provider_name: 'CareWell Health',
    location: {
      locality: 'Avinashi Road',
      area: 'Peelamedu',
      region: 'Coimbatore East',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    pricing: {
      starting_price: 500,
      price_type: 'per visit'
    },
    status: 'open',
    availability: {
      days: 'Mon-Sun',
      timings: '24/7 Available'
    },
    rating: 4.9,
    total_bookings: 567,
    description: 'Nursing care, physiotherapy, lab tests at home, and elderly care services',
    image: '/health.png',
    services_offered: ['Nursing Care', 'Physiotherapy', 'Lab Tests', 'Elderly Care'],
    isSample: true
  },
  {
    id: 'sample-5',
    category: 'Tuition',
    service_name: 'Home Tuition Services',
    provider_name: 'EduSmart Academy',
    location: {
      locality: 'Trichy Road',
      area: 'Singanallur',
      region: 'Coimbatore East',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    pricing: {
      starting_price: 400,
      price_type: 'per hour'
    },
    status: 'open',
    availability: {
      days: 'Mon-Sat',
      timings: '4:00 PM - 8:00 PM'
    },
    rating: 4.6,
    total_bookings: 321,
    description: 'Experienced tutors for all subjects from primary to competitive exams preparation',
    image: '/tuition.png',
    services_offered: ['Mathematics', 'Science', 'Languages', 'Competitive Exams'],
    isSample: true
  },
  {
    id: 'sample-6',
    category: 'Parcels',
    service_name: 'Local Courier & Delivery',
    provider_name: 'QuickShip Express',
    location: {
      locality: 'Oppanakara Street',
      area: 'Town Hall',
      region: 'Coimbatore Central',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India'
    },
    pricing: {
      starting_price: 30,
      price_type: 'per delivery'
    },
    status: 'open',
    availability: {
      days: 'Mon-Sat',
      timings: '8:00 AM - 8:00 PM'
    },
    rating: 4.5,
    total_bookings: 1234,
    description: 'Fast and reliable local delivery, document courier, and parcel services within city',
    image: '/parcels.png',
    services_offered: ['Same-Day Delivery', 'Document Courier', 'Package Delivery', 'Bulk Orders'],
    isSample: true
  }
];

export const serviceCategories = [
  { id: 'all', name: 'All Services', icon: '🔧' },
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'housecare', name: 'House Care', icon: '🏠' },
  { id: 'nursery', name: 'Nursery', icon: '🌿' },
  { id: 'health', name: 'Health', icon: '⚕️' },
  { id: 'tuition', name: 'Tuition', icon: '📚' },
  { id: 'parcels', name: 'Parcels', icon: '📦' }
];
