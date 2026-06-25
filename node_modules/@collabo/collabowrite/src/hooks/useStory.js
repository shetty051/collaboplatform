import { useState } from 'react';
import useAuth from './useAuth';

export default function useStory() {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_BASE_URL;

  const createStory = async (title, content, genre) => {
    setLoading(true);
    setError(null);
    try {
      // Backend expects 'title' and 'description' currently.
      // We append genre to description for now or format it inside the payload.
      const payload = {
        title,
        description: `Genre: ${genre}\n\n${content}`
      };

      const res = await fetch(`${API_URL}/stories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to create story');
      }

      return { success: true, story: data.data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return { createStory, loading, error };
}
