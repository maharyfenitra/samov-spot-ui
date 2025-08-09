import React from "react";
import styles from "./Separator.module.css";

type SeparatorProps = {
  label?: string;
  theme?: "ai" | "crypto";
};

export const Separator = ({ 
  label, 
  theme = "ai" 
}: SeparatorProps) => {
  const themeClass = theme === "ai" ? styles.aiTheme : styles.cryptoTheme;

  return (
    <div className={`${styles.separator} ${themeClass}`}>
      <div className={styles.line} />
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.line} />
    </div>
  );
};