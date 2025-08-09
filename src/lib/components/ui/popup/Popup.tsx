"use client";
import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import styles from "./Popup.module.css";
import { FiX } from "react-icons/fi";

interface PopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  variant?: "default" | "trading" | "crypto" | "ai";
  className?: string;
}

export const Popup: React.FC<PopupProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  variant = "default",
  className = "",
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Empêche le scroll quand le popup est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Ferme avec la touche Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Ferme au clic en dehors
  const handleClickOutside = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const variantClass =
    variant !== "default"
      ? styles[`popup${variant.charAt(0).toUpperCase() + variant.slice(1)}`]
      : "";

  return ReactDOM.createPortal(
    <div
      className={`${styles.popupOverlay} ${styles.open}`}
      ref={overlayRef}
      onClick={handleClickOutside}
    >
      <div className={`${styles.popupContainer} ${variantClass} ${className}`}>
        <div className={styles.popupHeader}>
          <h2 className={styles.popupTitle}>{title}</h2>
          <button
            className={styles.popupCloseButton}
            onClick={onClose}
            aria-label="Fermer"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className={styles.popupContent}>{children}</div>

        {footer && <div className={styles.popupFooter}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
};

export default Popup;
