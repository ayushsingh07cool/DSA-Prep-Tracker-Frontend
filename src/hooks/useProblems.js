import { useState, useEffect, useCallback } from 'react';
import { problemsApi } from '../api';
import toast from 'react-hot-toast';

// Hook for fetching all problems with filters
export const useProblems = (filters = {}) => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProblems = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await problemsApi.getAll(filters);
      setProblems(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    fetchProblems();
  }, [fetchProblems]);

  return { problems, loading, error, refetch: fetchProblems };
};

// Hook for a single problem
export const useProblem = (id) => {
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await problemsApi.getById(id);
        setProblem(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  return { problem, loading, error };
};

// Hook for dashboard stats
export const useDashboardStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await problemsApi.getDashboardStats();
        setStats(res.data);
      } catch (err) {
        toast.error('Failed to load stats');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return { stats, loading };
};

// Hook for revision due problems
export const useRevisionDue = () => {
  const [revisionData, setRevisionData] = useState({ due3: [], due7: [], due30: [] });
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const res = await problemsApi.getRevisionDue();
      setRevisionData(res.data);
    } catch (err) {
      toast.error('Failed to load revision queue');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return { revisionData, loading, refetch: fetch };
};
