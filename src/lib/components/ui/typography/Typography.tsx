"use client"
import React from 'react';
import styles from './Typography.module.css';

type TypographyVariant = 
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'p' | 'span' | 'div' | 'code' | 'label';

type TypographySize = 
  | 'normal' | 'large' | 'small' | 'xsmall';

type TypographyTheme = 
  | 'default' | 'trading' | 'crypto' | 'ai'
  | 'success' | 'error' | 'warning';

interface TypographyProps {
  variant?: TypographyVariant;
  size?: TypographySize;
  theme?: TypographyTheme;
  className?: string;
  children: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  transform?: 'none' | 'uppercase' | 'capitalize';
  weight?: 'normal' | 'medium' | 'bold' | 'light';
  noMargin?: boolean;
  style?: React.CSSProperties;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'p',
  size = 'normal',
  theme = 'default',
  className = '',
  children,
  align = 'left',
  transform = 'none',
  weight = 'normal',
  noMargin = false,
  style,
}) => {
  // Classes CSS
  const sizeClass = size !== 'normal' ? styles[`p${size.charAt(0).toUpperCase() + size.slice(1)}`] : '';
  const themeClass = theme !== 'default' ? styles[theme] : '';
  const alignClass = align !== 'left' ? styles[`text${align.charAt(0).toUpperCase() + align.slice(1)}`] : '';
  const transformClass = transform !== 'none' ? styles[`text${transform.charAt(0).toUpperCase() + transform.slice(1)}`] : '';
  const weightClass = weight !== 'normal' ? styles[`text${weight.charAt(0).toUpperCase() + weight.slice(1)}`] : '';
  const marginClass = noMargin ? styles.noMargin : '';

  const combinedClasses = [
    styles.text,
    variant === 'p' ? sizeClass : '',
    themeClass,
    alignClass,
    transformClass,
    weightClass,
    marginClass,
    className
  ].filter(Boolean).join(' ');

  // Éléments HTML valides
  const validElements = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'div', 'code', 'label'];
  const Component = validElements.includes(variant) ? variant : 'p';

  return (
    <Component 
      className={combinedClasses}
      style={style}
    >
      {children}
    </Component>
  );
};
