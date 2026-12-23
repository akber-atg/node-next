"use client";

import React, { useEffect, useState } from "react";
import styles from "./search.module.css";

interface SearchResultsProps<T> {
  endpoint: string;
  searchTerm: string;
  renderItem: (item: T) => React.ReactNode;
  onSelect: (item: T) => void;
}

function SearchResults<T>({ endpoint, searchTerm, renderItem, onSelect }: SearchResultsProps<T>) {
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

        const response = await fetch(`${endpoint}?q=${encodeURIComponent(searchTerm)}`, { signal: controller.signal });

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

  if (!searchTerm.trim()) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.dropdown}>
        {loading && <p className={styles.status}>Loading...</p>}
        {error && <p className={styles.status}>{error}</p>}
        {!loading &&
          !error &&
          results.map((item, index) => (
            <div key={index} className={styles.item} onClick={() => onSelect(item)}>
              {renderItem(item)}
            </div>
          ))}
      </div>
    </div>
  );
}

export default SearchResults;
