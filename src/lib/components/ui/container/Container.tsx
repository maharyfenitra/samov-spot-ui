"use client"
import React from 'react';
import styles from './Container.module.css';

type ContainerSize = 
  | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'fluid';

type ContainerVariant = 
  | 'default' | 'trading' | 'crypto' | 'ai';

type ContainerEffect = 
  | 'none' | 'glass' | 'grid';

interface ContainerProps {
  size?: ContainerSize;
  variant?: ContainerVariant;
  effect?: ContainerEffect;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Container: React.FC<ContainerProps> = ({
  size = 'md',
  variant = 'default',
  effect = 'none',
  className = '',
  children,
  style,
}) => {
  const sizeClass = size !== 'fluid' ? styles[`container-${size}`] : styles['container-fluid'];
  const variantClass = variant !== 'default' ? styles[`container-${variant}`] : '';
  const effectClass = effect !== 'none' ? styles[`container-${effect}`] : '';

  const combinedClasses = [
    styles.container,
    sizeClass,
    variantClass,
    effectClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={combinedClasses}
      style={style}
    >
      {children}
    </div>
  );
};
