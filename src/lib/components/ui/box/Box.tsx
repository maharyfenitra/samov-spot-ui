"use client"
import React from 'react';
import styles from './Box.module.css';
import { IconType } from 'react-icons';

interface BoxProps {
  children: React.ReactNode;
  title?: string;
  icon?: IconType;
  variant?: 'default' | 'trading' | 'crypto' | 'ai';
  className?: string;
  hoverEffect?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

export const Box: React.FC<BoxProps> = ({
  children,
  title,
  icon: Icon,
  variant = 'default',
  className = '',
  hoverEffect = true,
  padding = 'md',
}) => {
  const paddingClass = {
    sm: styles['box-padding-sm'],
    md: styles['box-padding-md'],
    lg: styles['box-padding-lg'],
  }[padding];

  const boxClasses = [
    styles.box,
    variant !== 'default' ? styles[variant] : '',
    paddingClass,
    hoverEffect ? styles['box-hover'] : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={boxClasses}>
      <div className={styles['box-background']} />
      
      {(title || Icon) && (
        <div className={styles['box-header']}>
          {title && (
            <h3 className={styles['box-title']}>
              {Icon && <Icon className={styles['box-icon']} />}
              {title}
            </h3>
          )}
        </div>
      )}
      
      <div className={styles['box-content']}>
        {children}
      </div>
    </div>
  );
};
