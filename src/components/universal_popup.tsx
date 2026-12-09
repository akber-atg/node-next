"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./universal_popup.module.css";

interface UniversalPopUpProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subTitle?: string;
  description?: string;
  imageUrl?: string;
  cssTheme?: string;
  btnText?: string;
  btnUrl?: string;
  popupKey: string;
}

export default function UniversalPopUp({
  isOpen,
  onClose,
  title,
  subTitle,
  description,
  popupKey,
  btnText,
  btnUrl,
  imageUrl,
  cssTheme = "luxury", // default theme
}: UniversalPopUpProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isClosing, setIsClosing] = useState(false);

  // Trigger the exit animation first, then notify parent to close
  const triggerClose = () => {
    if (isClosing) return;
    setIsClosing(true);

    // Wait 400ms for the flyLeftOut animation to finish
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 400);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        setIsClosing(false);
        dialog.showModal();
        localStorage.setItem(popupKey, "true");
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, popupKey]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      triggerClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        triggerClose();
      }}
      onClick={handleBackdropClick}
      className={`${styles.dialog} ${isClosing ? styles.closing : ""}`}
    >
      <div className={styles.content}>
        <button onClick={triggerClose} className={styles.closeBtn} aria-label="Close dialog">
          &times;
        </button>

        {imageUrl && (
          <div className={styles.leftColumn}>
            <img src={imageUrl} alt={title || "Popup image"} />
          </div>
        )}

        <div className={styles.rightColumn}>
          <div className={styles.header}>
            <h2>{title}</h2>
            {subTitle && <h4 className={styles.subTitle}>{subTitle}</h4>}
          </div>

          <div className={styles.body}>
            <p>{description}</p>
          </div>

          {btnText && btnUrl && (
            <div className={styles.footer}>
              <a href={btnUrl} className={styles.actionBtn}>
                {btnText}
              </a>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
