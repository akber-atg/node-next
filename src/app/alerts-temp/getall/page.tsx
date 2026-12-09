
"use client";

import styles from "./alerts.module.css";
import { useEffect, useState } from "react";

interface Alert {
  id: number;
  title: string;
  details: string;
  category: string;
  start_date: string;
  end_date: string;
  url: string;
}

export default function GetAll() {
  const [alertData, setAlertData] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  console.log("Component mounted");
  console.log("Current origin:", window.location.origin);

  async function fetchData() {
      const params = new URLSearchParams({
    category: "Soccer"

  });


    try {
      const response = await fetch(`/api/alert?${params.toString()}`);

      console.log("Response status:", response.status);

      const result = await response.json();
      console.log("Result:", result);

      setAlertData(result.data ?? []);
    } catch (error) {
      console.error("Fetch failed:", error);
    } finally {
      setLoading(false);
    }
  }

  fetchData();
}, []);

  return (
    <div className={styles.wrapper}>
      <h2>All Alerts</h2>

      <div className={styles.alertsContainer}>
        {loading ? (
          <p>Loading alerts...</p>
        ) : alertData.length > 0 ? (
          alertData.map((alert) => (
            <div key={alert.id} className={styles.alertItem}>
              <h3>{alert.title}</h3>
              <p>{alert.details}</p>
              <p>{alert.category}</p>
              <p>{alert.start_date}</p>
              <p>{alert.end_date}</p>
            </div>
          ))
        ) : (
          <p>No alerts available.</p>
        )}
      </div>
    </div>
  );
}
