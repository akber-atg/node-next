import React, { useEffect, useState } from "react";
import styles from "./ImageRotator.module.css";

interface RotatorImage {
  id: string;
  image: string;
  alt: string;
  title: string;
  category: string;
}

interface ImageRotatorProps {
  images: RotatorImage[];
  direction?: string;
  interval?: number;
  width?: string;
  height?: string;
}

const path ="images/rotator/"
const ImageRotator = ({
  images = [],
  direction = "left",
  interval = 3000,
  width = "100%",
  height = "22vh",
}: ImageRotatorProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

return (
  <div className={styles.container} style={{ width, height }}>
    {images.map((item, index) => (
      <div
        key={item.id}
        className={`${styles.slide} ${
          index === currentIndex ? styles.active : ""
        }`}
      >
        <img
          src={path + item.image}
          alt={item.alt}
          className={styles.image}
        />

        <div className={styles.titleOverlay}>
          <h2>{item.title}</h2>
        </div>
      </div>
    ))}
  </div>
);
};

export default ImageRotator;
