import React from 'react';
import styles from './Badge.module.css';
import { FaBitcoin, FaRobot, FaChartLine } from 'react-icons/fa';

type BadgeProps = {
  children: React.ReactNode;
  theme?: 'ai' | 'crypto' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'outline' | 'solid';
  icon?: 'bitcoin' | 'ai' | 'chart' | React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export const Badge = ({
  children,
  theme = 'ai',
  size = 'md',
  variant = 'outline',
  icon,
  className = '',
  onClick,
}: BadgeProps) => {
  const getIcon = () => {
    if (!icon) return null;
    if (typeof icon === 'string') {
      switch (icon) {
        case 'bitcoin': return <FaBitcoin className={styles.icon} />;
        case 'ai': return <FaRobot className={styles.icon} />;
        case 'chart': return <FaChartLine className={styles.icon} />;
        default: return null;
      }
    }
    return <span className={styles.icon}>{icon}</span>;
  };

  return (
    <span
      className={`${styles.badge} ${styles[theme]} ${styles[size]} ${styles[variant]} ${
        onClick ? styles.clickable : ''
      } ${className}`}
      onClick={onClick}
    >
      {getIcon()}
      {children}
    </span>
  );
};