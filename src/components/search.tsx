"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface SearchResultsProps<T> {
  endpoint: string;
  searchTerm: string;
  renderItem: (item: T) => React.ReactNode;
  onSelect: (item: T) => void;
}

function SearchResults<T>({
  endpoint,
  searchTerm,
  renderItem,
  onSelect,
}: SearchResultsProps<T>) {
  const router = useRouter();

  const [results, setResults] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${endpoint}?q=${encodeURIComponent(searchTerm)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Unable to retrieve data.");
        }

        const data: T[] = await response.json();

        setResults(data);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(fetchData, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [endpoint, searchTerm]);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  if (!results.length) return <p>No matching records found.</p>;

  return (
    <div>
      {results.map((item, index) => (
        <div
          key={index}
          onClick={() => onSelect(item)}
          style={{ cursor: "pointer" }}
        >
          {renderItem(item)}
        </div>
      ))}
    </div>

    // <div>
    //     {results.map((item, index) => (
    //         <React.Fragment key={index}>
    //             {renderItem(item)}
    //         </React.Fragment>
    //     ))}
    // </div>
  );
}

export default SearchResults;
