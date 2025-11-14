# Services Module

This module contains all components, hooks, and data related to the Services feature.

## Structure

```
services/
├── index.jsx                    # Main page component
├── exports.js                   # Centralized exports
├── components/                  # Reusable UI components
│   ├── ServicesHeader.jsx      # Page header with navigation
│   ├── ServicesStats.jsx       # Service availability statistics
│   ├── ServiceCard.jsx         # Individual service card
│   ├── ServicesList.jsx        # List of services
│   ├── UserServices.jsx        # User's personal services
│   └── ServicesFilters.jsx     # Filter controls
├── hooks/                       # Custom React hooks
│   └── useServicesData.js      # Hooks for fetching services data
└── data/                        # Static data and constants
    └── sampleServicesData.js   # Sample services for demo
```

## Service Categories

The module supports the following service categories:
- 🔧 All Services
- 📱 Electronics (Repair & Maintenance)
- 🏠 House Care (Cleaning, Plumbing, etc.)
- 🌿 Nursery (Plants & Landscaping)
- ⚕️ Health (Healthcare at home)
- 📚 Tuition (Home tutoring)
- 📦 Parcels (Courier & Delivery)

## Sample Services Data

Each service includes:
- **Service Name**: Name of the service
- **Provider Name**: Business/individual offering the service
- **Category**: Type of service
- **Location**: Full address hierarchy (Country → State → District → Region → Area → Locality)
- **Pricing**: Starting price and price type (per service/visit/hour/delivery)
- **Status**: open/closed
- **Availability**: Days and timings
- **Rating**: Customer rating (out of 5)
- **Total Bookings**: Number of bookings received
- **Description**: Service description
- **Services Offered**: List of specific services offered

## Components

### ServicesHeader
Header component with back navigation and "List Your Service" button.

### ServicesStats
Displays real-time service availability statistics (Open vs Closed).

### ServiceCard
Individual service display card with two variants:
- **Featured** (isSample=true): Full card with gradient background, all details
- **Regular** (isSample=false): Compact card for API data

Shows: Category badge, service name, provider, location, availability (days/timings), rating, bookings, pricing, and booking button.

### ServicesList
Container for displaying list of services with loading/error states.

### UserServices
Displays user's own services with management options (edit, status).

### ServicesFilters
Filter controls for searching services by:
- Category
- Country
- State
- Region
- Area
- Price range
- Status (open only checkbox)

## Key Differences from Car Parking

- **Status**: "open/closed" instead of "available spots"
- **Availability**: Days + Timings instead of just slots
- **Pricing**: "per service/visit/hour" instead of hourly parking rate
- **Categories**: Multiple service categories with icons
- **Services Offered**: List of specific services provided

## Usage

Import the main component:
```javascript
import ServicesPage from './pages/services';
```

Or import individual components:
```javascript
import { 
  ServicesHeader, 
  ServiceCard,
  useServices 
} from './pages/services/exports';
```

## Integration Points

### API Integration
The module is ready to integrate with backend through `servicesService`:
- `listServices(filters)`: Fetch services with filters
- `getUserServices(userId)`: Fetch user's services

### Authentication
Uses `useAuth` context from `contexts/AuthContext.jsx` for authentication state.

### Routing
Uses React Router's `useNavigate` for navigation.

## Future Enhancements

- Service booking system with date/time selection
- Payment integration
- Service reviews and ratings
- Advanced search (by amenities, certifications)
- Service provider profiles
- Booking history and management
- Real-time availability updates
- Push notifications for bookings
