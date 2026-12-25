import { useEffect, useState } from "react";

export interface PersonWithRating {
  person_id: string | number;
  name: string;
  profile: string | null;
  image_url: string | null;
  total_rating: number;
  evaluator_count: number;
  category_name: string | null;
}

interface PersonsApiResponse {
  persons: PersonWithRating[];
}

export function usePersons(endpoint = "/api/person/topratings") {
  const [persons, setPersons] = useState<PersonWithRating[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPersons() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(endpoint, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const data: PersonsApiResponse = await res.json();
        setPersons(Array.isArray(data.persons) ? data.persons : []);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError(err instanceof Error ? err.message : "Failed to load persons");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPersons();

    return () => controller.abort();
  }, [endpoint]);

  return { persons, loading, error };
}
