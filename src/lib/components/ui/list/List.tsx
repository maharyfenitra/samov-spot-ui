import React from "react";
import styles from "./List.module.css";

type Item = {
  id: string;
  label: React.ReactNode;
};

type ListProps = {
  items: Item[];
  direction?: "horizontal" | "vertical";
  theme?: "ai" | "crypto";
};

export const List = ({
  items,
  direction = "horizontal",
  theme = "ai",
}: ListProps) => {
  return (
    <div
      className={`${styles.list} ${styles[direction]} ${
        theme === "crypto" ? styles.crypto : ""
      }`}
    >
      {items.map((item) => (
        <div key={item.id} className={styles.item}>
          {item.label}
        </div>
      ))}
    </div>
  );
};
