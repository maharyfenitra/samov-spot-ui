import React, { CSSProperties, ReactNode } from 'react';
import styles from './Grid.module.css';

type GridProps = {
  children: ReactNode;
  columns?: number;
  theme?: 'ai' | 'crypto';
  className?: string;
  style?: CSSProperties;
};

export const Grid = ({
  children,
  columns = 12,
  theme = 'ai',
  className = '',
  style = {},
}: GridProps) => {
  const themeClass = theme === 'ai' ? styles['grid-ai'] : styles['grid-crypto'];

  return (
    <div
      className={`${styles['grid-container']} ${themeClass} ${className}`}
      style={{
        ...style,
        '--grid-columns': columns,
      } as CSSProperties}
    >
      {children}
    </div>
  );
};

type GridItemProps = {
  children: ReactNode;
  span?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  className?: string;
  style?: CSSProperties;
};

export const GridItem = ({
  children,
  span,
  sm,
  md,
  lg,
  xl,
  className = '',
  style = {},
}: GridItemProps) => {
  const responsiveStyle = {
    '--sm-span': sm ?? span,
    '--md-span': md ?? sm ?? span,
    '--lg-span': lg ?? md ?? sm ?? span,
    '--xl-span': xl ?? lg ?? md ?? sm ?? span,
  };

  return (
    <div
      className={`${styles['grid-item']} ${className}`}
      style={responsiveStyle as CSSProperties}
    >
      {children}
    </div>
  );
};