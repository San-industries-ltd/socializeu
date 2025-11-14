import { useState, useEffect } from 'react';
// import fundraisingService from '../../../services/fundraisingService'; // Uncomment when API is ready

export const useCampaigns = (filters) => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCampaigns = async () => {
    setLoading(true);
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setCampaigns([]);
      
    } catch (err) {
      console.error('Error fetching campaigns:', err);
      if (err.response?.status === 404) {
        setError('No campaigns found. Showing sample data.');
      } else {
        setError('Unable to load campaigns. Showing sample data.');
      }
      setCampaigns([]);
    } finally {
      setLoading(false);
    }
  };

  return { campaigns, loading, error, fetchCampaigns };
};

export const useUserCampaigns = (isAuthenticated) => {
  const [userCampaigns, setUserCampaigns] = useState([]);
  const [userCampaignsLoading, setUserCampaignsLoading] = useState(false);

  const fetchUserCampaigns = async () => {
    if (!isAuthenticated) {
      setUserCampaigns([]);
      return;
    }

    setUserCampaignsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setUserCampaigns([]);
      
    } catch (err) {
      console.error('Error fetching user campaigns:', err);
      setUserCampaigns([]);
    } finally {
      setUserCampaignsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchUserCampaigns();
    }
  }, [isAuthenticated]);

  return { userCampaigns, userCampaignsLoading, fetchUserCampaigns };
};
