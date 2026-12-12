import { useCallback, useEffect, useState } from 'react';
import axiosClient from './axios';

// Loads the problem list once; shared by the homepage, the admin dashboard and the admin tables.
export const useProblems = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProblems = useCallback(async () => {
    try {
      const { data } = await axiosClient.get('/userProblem/fetchAll');
      setProblems(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      console.error('Error fetching problems:', err);
      setError(err.response?.data?.message || 'Failed to load problems');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProblems();
  }, [fetchProblems]);

  return { problems, setProblems, loading, error, reload: fetchProblems };
};
