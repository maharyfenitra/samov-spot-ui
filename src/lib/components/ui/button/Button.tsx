"use client"
import React from 'react';
import styles from './Button.module.css';
import { IconType } from 'react-icons';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: IconType;
  className?: string;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon: Icon,
  className = '',
  fullWidth = false,
}) => {
  const variantClass = styles[variant] || styles.primary;
  const sizeClass = size === 'small' ? styles.small : size === 'large' ? styles.large : '';
  const loadingClass = loading ? styles.loading : '';
  const widthClass = fullWidth ? { width: '100%' } : {};

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${styles.button} ${variantClass} ${sizeClass} ${loadingClass} ${className}`}
      style={widthClass}
    >
      {Icon && !loading && (
        <span className={styles.icon}>
          <Icon size={size === 'large' ? 20 : size === 'small' ? 14 : 16} />
        </span>
      )}
      {!loading ? children : null}
    </button>
  );
};
