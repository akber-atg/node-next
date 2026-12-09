
import React, { useEffect, useState } from "react";
import styles from "./ImageRotator.module.css";

const ImageRotator = ({
  images = [] as string[],
  direction = "left",
  interval = 3000,
  width = "100%",
  height = "300px"
}) => {

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

 return (
    <div
      className={styles.container}
      style={{ width, height }}
    >
      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt=""
          className={`${styles.image} ${
            index === currentIndex ? styles.active : ""
          }`}
        />
      ))}
    </div>
  );

};

export default ImageRotator;
