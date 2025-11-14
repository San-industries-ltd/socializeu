import { useState, useEffect } from 'react';
import parkingService from '../../../services/parkingService';

export const useParkingSpots = (filters) => {
  const [parkingSpots, setParkingSpots] = useState([]);
  const [parkingStats, setParkingStats] = useState({ totalAvailable: 0, totalReserved: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchParkingSpots = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Build filter object - only include non-empty values
      const filterParams = {
        available_only: filters.available_only,
        limit: 50
      };
      
      if (filters.country && filters.country.trim()) filterParams.country = filters.country;
      if (filters.state && filters.state.trim()) filterParams.state = filters.state;
      if (filters.region && filters.region.trim()) filterParams.region = filters.region;
      if (filters.area && filters.area.trim()) filterParams.area = filters.area;
      if (filters.locality && filters.locality.trim()) filterParams.locality = filters.locality;
      if (filters.min_price && filters.min_price !== '') filterParams.min_price = parseFloat(filters.min_price);
      if (filters.max_price && filters.max_price !== '') filterParams.max_price = parseFloat(filters.max_price);
      
      const response = await parkingService.listParkingSpots(filterParams);
      const spots = response.results || [];
      setParkingSpots(spots);
      
      // Calculate stats from fetched data
      const available = spots.filter(s => (s.available_spots || 0) > 0).reduce((acc, s) => acc + (s.available_spots || 0), 0);
      const total = spots.reduce((acc, s) => acc + (s.total_spots || 0), 0);
      setParkingStats({
        totalAvailable: available,
        totalReserved: total - available
      });
    } catch (err) {
      console.error('Error fetching parking spots:', err);
      
      // Check if it's a network error or server error
      if (err.response) {
        if (err.response.status === 500) {
          setError('The parking service is temporarily unavailable. Please try again later.');
        } else if (err.response.status === 404) {
          setError('Parking service endpoint not found.');
        } else {
          setError(`Server error: ${err.response.data?.detail || 'Unknown error'}`);
        }
      } else if (err.request) {
        setError('Cannot connect to parking service. Please check if the backend server is running.');
      } else {
        setError('Failed to load parking spots. Please try again.');
      }
      
      setParkingSpots([]);
      setParkingStats({ totalAvailable: 0, totalReserved: 0 });
    } finally {
      setLoading(false);
    }
  };

  return {
    parkingSpots,
    parkingStats,
    loading,
    error,
    fetchParkingSpots
  };
};

export const useUserParkingSpots = (isAuthenticated) => {
  const [userParkingSpots, setUserParkingSpots] = useState([]);
  const [userSpotsLoading, setUserSpotsLoading] = useState(false);

  const fetchUserParkingSpots = async () => {
    try {
      setUserSpotsLoading(true);
      const userId = localStorage.getItem('user_id');
      if (!userId) return;
      
      const response = await parkingService.getUserParkingSpots(userId);
      setUserParkingSpots(response.spots || []);
    } catch (err) {
      console.error('Error fetching user parking spots:', err);
      setUserParkingSpots([]);
    } finally {
      setUserSpotsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchUserParkingSpots();
    }
  }, [isAuthenticated]);

  return {
    userParkingSpots,
    userSpotsLoading,
    fetchUserParkingSpots
  };
};
