import React from 'react';
import styles from './Spinner.module.css';

type SpinnerProps = {
  theme?: 'ai' | 'crypto';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'circle' | 'dots';
  className?: string;
};

export const Spinner = ({
  theme = 'ai',
  size = 'md',
  variant = 'circle',
  className = '',
}: SpinnerProps) => {
  const sizeMap = {
    sm: '1.5rem',
    md: '2rem',
    lg: '3rem'
  };

  return (
    <div 
      className={`${styles.spinner} ${styles[theme]} ${className}`}
      style={{ '--size': sizeMap[size] } as React.CSSProperties}
    >
      {variant === 'circle' ? (
        <div className={styles.circle} />
      ) : (
        <div className={styles.dots}>
          <div className={styles.dot} />
          <div className={styles.dot} />
          <div className={styles.dot} />
        </div>
      )}
    </div>
  );
};