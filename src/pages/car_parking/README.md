# Car Parking Module

This module contains all components, hooks, and data related to the Car Parking feature.

## Structure

```
car_parking/
├── index.jsx                    # Main page component
├── exports.js                   # Centralized exports for all components
├── components/                  # Reusable UI components
│   ├── ParkingHeader.jsx       # Page header with navigation
│   ├── ParkingStats.jsx        # Availability statistics display
│   ├── ParkingSpotCard.jsx     # Individual parking spot card
│   ├── ParkingList.jsx         # List of parking spots
│   ├── UserParkingSpots.jsx    # User's personal parking spots
│   ├── ParkingFilters.jsx      # Filter controls for parking search
│   └── CreateParkingModal.jsx  # Modal for creating new parking spot
├── hooks/                       # Custom React hooks
│   └── useParkingData.js       # Hooks for fetching parking data
└── data/                        # Static data and constants
    └── sampleParkingData.js    # Sample parking spots for demo
```

## Components

### ParkingHeader
Header component with back navigation and "List Your Spot" button.

**Props:**
- `onCreateClick`: Function to handle create parking spot click

### ParkingStats
Displays real-time parking availability statistics.

**Props:**
- `stats`: Object with `totalAvailable` and `totalReserved`
- `loading`: Boolean indicating loading state

### ParkingSpotCard
Individual parking spot display card with location, pricing, and booking.

**Props:**
- `spot`: Parking spot object
- `isSample`: Boolean to indicate if it's sample data

### ParkingList
Container for displaying list of parking spots.

**Props:**
- `spots`: Array of parking spots from API
- `sampleSpots`: Array of sample parking spots
- `loading`: Boolean indicating loading state
- `error`: Error message string
- `showSamples`: Boolean to show sample data

### UserParkingSpots
Displays user's own parking spots with management options.

**Props:**
- `spots`: Array of user's parking spots
- `loading`: Boolean indicating loading state
- `isAuthenticated`: Boolean for authentication status
- `onCreateClick`: Function to handle create new spot

### ParkingFilters
Filter controls for searching parking spots by location and price.

**Props:**
- `filters`: Object with filter values
- `onFilterChange`: Function to handle filter changes
- `onApplyFilters`: Function to apply filters
- `loading`: Boolean indicating loading state

### CreateParkingModal
Multi-step modal for creating a new parking spot listing.

**Props:**
- `isOpen`: Boolean to control modal visibility
- `onClose`: Function to close modal
- `currentStep`: Number indicating current step
- `setCurrentStep`: Function to change step

## Hooks

### useParkingSpots(filters)
Manages parking spots data fetching and state.

**Returns:**
- `parkingSpots`: Array of parking spots
- `parkingStats`: Object with availability statistics
- `loading`: Boolean indicating loading state
- `error`: Error message string
- `fetchParkingSpots`: Function to refetch data

### useUserParkingSpots(isAuthenticated)
Manages user's personal parking spots.

**Returns:**
- `userParkingSpots`: Array of user's parking spots
- `userSpotsLoading`: Boolean indicating loading state
- `fetchUserParkingSpots`: Function to refetch user spots

## Usage

Import the main component:
```javascript
import CarParkingPage from './pages/car_parking';
```

Or import individual components:
```javascript
import { 
  ParkingHeader, 
  ParkingSpotCard,
  useParkingSpots 
} from './pages/car_parking/exports';
```

## Integration Points

### API Integration
The module integrates with the backend through `parkingService` from `services/parkingService.js`:
- `listParkingSpots(filters)`: Fetch parking spots with filters
- `getUserParkingSpots(userId)`: Fetch user's parking spots

### Authentication
Uses `useAuth` context from `contexts/AuthContext.jsx` for authentication state.

### Routing
Uses React Router's `useNavigate` for navigation.

## Adding New Features

To add new functionality:

1. **New Component**: Create in `components/` directory
2. **New Hook**: Create in `hooks/` directory
3. **New Data**: Add to `data/` directory
4. **Export**: Add to `exports.js` for easy importing

## Future Enhancements

- Real-time booking system
- Payment integration
- Parking spot reviews and ratings
- Advanced search filters (amenities, vehicle type, etc.)
- Map view for parking spots
- Booking history and management
- Push notifications for bookings
