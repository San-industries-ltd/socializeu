import { useState, useEffect } from 'react';
// import eventsService from '../../../services/eventsService'; // Uncomment when API is ready

export const useEvents = (filters) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // When API is ready, uncomment this:
      // const params = {};
      // if (filters.event_type && filters.event_type !== 'All Types') params.event_type = filters.event_type;
      // if (filters.country) params.country = filters.country;
      // if (filters.state) params.state = filters.state;
      // if (filters.date_from) params.date_from = filters.date_from;
      // if (filters.date_to) params.date_to = filters.date_to;
      // if (filters.free_only) params.free_only = true;
      
      // const response = await eventsService.listEvents(params);
      // setEvents(response.data || []);
      
      // Temporary: simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setEvents([]);
      
    } catch (err) {
      console.error('Error fetching events:', err);
      if (err.response?.status === 404) {
        setError('No events found. Showing sample data.');
      } else {
        setError('Unable to load events. Showing sample data.');
      }
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  return { events, loading, error, fetchEvents };
};

export const useUserEvents = (isAuthenticated) => {
  const [userEvents, setUserEvents] = useState([]);
  const [userEventsLoading, setUserEventsLoading] = useState(false);

  const fetchUserEvents = async () => {
    if (!isAuthenticated) {
      setUserEvents([]);
      return;
    }

    setUserEventsLoading(true);
    
    try {
      // When API is ready, uncomment this:
      // const user = JSON.parse(localStorage.getItem('cj_user'));
      // if (user?.id) {
      //   const response = await eventsService.getUserEvents(user.id);
      //   setUserEvents(response.data || []);
      // }
      
      await new Promise(resolve => setTimeout(resolve, 500));
      setUserEvents([]);
      
    } catch (err) {
      console.error('Error fetching user events:', err);
      setUserEvents([]);
    } finally {
      setUserEventsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchUserEvents();
    }
  }, [isAuthenticated]);

  return { userEvents, userEventsLoading, fetchUserEvents };
};
