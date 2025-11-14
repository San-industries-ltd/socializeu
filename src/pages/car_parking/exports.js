// Main page export
export { default } from './index';

// Component exports for reusability
export { default as ParkingHeader } from './components/ParkingHeader';
export { default as ParkingStats } from './components/ParkingStats';
export { default as ParkingSpotCard } from './components/ParkingSpotCard';
export { default as ParkingList } from './components/ParkingList';
export { default as UserParkingSpots } from './components/UserParkingSpots';
export { default as ParkingFilters } from './components/ParkingFilters';
export { default as CreateParkingModal } from './components/CreateParkingModal';

// Hooks exports
export { useParkingSpots, useUserParkingSpots } from './hooks/useParkingData';

// Data exports
export { sampleParkingSpots } from './data/sampleParkingData';
