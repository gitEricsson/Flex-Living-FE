import { useState, useEffect } from 'react';
import { reviewsApi } from '@/lib/api/reviews';

export function useProperties() {
  const [properties, setProperties] = useState<
    Array<{ id: string; name: string }>
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        // Add this endpoint to your API
        const response = await reviewsApi.getProperties();
        setProperties(response.data.properties);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to fetch properties'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  return { properties, loading, error };
}
