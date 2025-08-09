"use client"
import React from 'react';
import styles from './Label.module.css';
import { IconType } from 'react-icons';

interface LabelProps {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
  disabled?: boolean;
  icon?: IconType;
  counter?: {
    current: number;
    max?: number;
    error?: boolean;
  };
  variant?: 'default' | 'trading' | 'crypto' | 'ai';
  className?: string;
}

export const Label: React.FC<LabelProps> = ({
  htmlFor,
  children,
  required = false,
  disabled = false,
  icon: Icon,
  counter,
  variant = 'default',
  className = '',
}) => {
  const variantClass = variant !== 'default' ? styles[variant] : '';

  return (
    <label
      htmlFor={htmlFor}
      className={`
        ${styles.label}
        ${required ? styles.required : ''}
        ${disabled ? styles.disabled : ''}
        ${Icon ? styles.withIcon : ''}
        ${variantClass}
        ${className}
      `}
    >
      {Icon && <Icon className={styles.icon} size={14} />}
      {children}
      {counter && (
        <span className={`${styles.counter} ${counter.error ? styles.counterError : ''}`}>
          {counter.current}{counter.max ? `/${counter.max}` : ''}
        </span>
      )}
    </label>
  );
};
