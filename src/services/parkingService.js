import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Get auth token from localStorage - using consistent key with authService
const getAuthToken = () => {
  return localStorage.getItem('cj_token');
};

// Configure axios instance with auth header
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle 401 errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth data and redirect to login
      localStorage.removeItem('cj_token');
      localStorage.removeItem('cj_user');
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Parking Service
const parkingService = {
  /**
   * List all parking spots with filters
   * @param {Object} filters - Filter options
   * @returns {Promise} API response
   */
  listParkingSpots: async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      
      if (filters.locality) params.append('locality', filters.locality);
      if (filters.area) params.append('area', filters.area);
      if (filters.region) params.append('region', filters.region);
      if (filters.district) params.append('district', filters.district);
      if (filters.state) params.append('state', filters.state);
      if (filters.country) params.append('country', filters.country);
      if (filters.min_price !== undefined && filters.min_price !== null) {
        params.append('min_price', filters.min_price);
      }
      if (filters.max_price !== undefined && filters.max_price !== null) {
        params.append('max_price', filters.max_price);
      }
      if (filters.available_only !== undefined) {
        params.append('available_only', filters.available_only);
      }
      if (filters.skip !== undefined) params.append('skip', filters.skip);
      if (filters.limit !== undefined) params.append('limit', filters.limit);

      const response = await apiClient.get(`/parking/list?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching parking spots:', error);
      throw error;
    }
  },

  /**
   * Get a specific parking spot by ID
   * @param {string} parkingId - Parking spot ID
   * @returns {Promise} API response
   */
  getParkingSpot: async (parkingId) => {
    try {
      const response = await apiClient.get(`/parking/${parkingId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching parking spot:', error);
      throw error;
    }
  },

  /**
   * Get user's parking spots
   * @param {string} userId - User ID
   * @returns {Promise} API response
   */
  getUserParkingSpots: async (userId) => {
    try {
      const response = await apiClient.get(`/parking/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user parking spots:', error);
      throw error;
    }
  },

  /**
   * Create a new parking spot
   * @param {Object} parkingData - Parking spot data
   * @returns {Promise} API response
   */
  createParkingSpot: async (parkingData) => {
    try {
      const response = await apiClient.post('/parking/create', parkingData);
      return response.data;
    } catch (error) {
      console.error('Error creating parking spot:', error);
      throw error;
    }
  },

  /**
   * Update a parking spot
   * @param {string} parkingId - Parking spot ID
   * @param {Object} updateData - Updated data
   * @returns {Promise} API response
   */
  updateParkingSpot: async (parkingId, updateData) => {
    try {
      const response = await apiClient.put(`/parking/${parkingId}`, updateData);
      return response.data;
    } catch (error) {
      console.error('Error updating parking spot:', error);
      throw error;
    }
  },

  /**
   * Delete a parking spot
   * @param {string} parkingId - Parking spot ID
   * @returns {Promise} API response
   */
  deleteParkingSpot: async (parkingId) => {
    try {
      const response = await apiClient.delete(`/parking/${parkingId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting parking spot:', error);
      throw error;
    }
  },

  /**
   * Create a booking
   * @param {Object} bookingData - Booking data
   * @returns {Promise} API response
   */
  createBooking: async (bookingData) => {
    try {
      const response = await apiClient.post('/parking/booking/create', bookingData);
      return response.data;
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  },

  /**
   * Get user's bookings
   * @param {string} userId - User ID
   * @returns {Promise} API response
   */
  getUserBookings: async (userId) => {
    try {
      const response = await apiClient.get(`/parking/bookings/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching bookings:', error);
      throw error;
    }
  },

  /**
   * Get parking statistics for owner
   * @param {string} userId - Owner's user ID
   * @returns {Promise} API response
   */
  getParkingStats: async (userId) => {
    try {
      const response = await apiClient.get(`/parking/stats/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching parking stats:', error);
      throw error;
    }
  },

  /**
   * Upload parking spot images to Backblaze B2 Storage
   * @param {FileList|Array} files - Image files to upload (max 8)
   * @param {string} spotId - Optional parking spot ID
   * @returns {Promise} API response with image URLs
   */
  uploadImages: async (files, spotId = null) => {
    try {
      const formData = new FormData();
      
      // Validate file count
      const fileArray = Array.from(files);
      if (fileArray.length === 0) {
        throw new Error('No files selected');
      }
      if (fileArray.length > 8) {
        throw new Error('Maximum 8 images allowed');
      }
      
      // Validate file types and sizes
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      
      fileArray.forEach((file, index) => {
        if (!validTypes.includes(file.type)) {
          throw new Error(`File ${index + 1} is not a valid image format (JPG, PNG, GIF only)`);
        }
        if (file.size > maxSize) {
          throw new Error(`File ${index + 1} exceeds 10MB limit`);
        }
        formData.append('files', file);
      });
      
      // Add spot_id if provided
      if (spotId) {
        formData.append('spot_id', spotId);
      }

      const response = await apiClient.post('/parking/upload-images', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      return response.data;
    } catch (error) {
      console.error('Error uploading images:', error);
      throw error;
    }
  },

  /**
   * Delete a parking spot image from Backblaze B2 Storage
   * @param {string} imageUrl - Full public URL of the image to delete
   * @returns {Promise} API response
   */
  deleteImage: async (imageUrl) => {
    try {
      if (!imageUrl) {
        throw new Error('Image URL is required');
      }
      
      const response = await apiClient.delete('/parking/delete-image', {
        params: { image_url: imageUrl }
      });
      return response.data;
    } catch (error) {
      console.error('Error deleting image:', error);
      throw error;
    }
  },
};

export default parkingService;
