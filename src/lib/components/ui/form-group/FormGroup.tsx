"use client"
import React from 'react';
import styles from './FormGroup.module.css';
import { Label } from '../label';

interface FormGroupProps {
  children: React.ReactNode;
  label?: string;
  htmlFor?: string;
  required?: boolean;
  error?: string;
  variant?: 'default' | 'trading' | 'crypto' | 'ai';
  inline?: boolean;
  disabled?: boolean;
  className?: string;
}

export const FormGroup: React.FC<FormGroupProps> = ({
  children,
  label,
  htmlFor,
  required = false,
  error,
  variant = 'default',
  inline = false,
  disabled = false,
  className = '',
}) => {
  const variantClass = variant !== 'default' ? styles[`formGroup${variant.charAt(0).toUpperCase() + variant.slice(1)}`] : '';
  const inlineClass = inline ? styles.formGroupInline : '';
  const disabledClass = disabled ? styles.formGroupDisabled : '';

  return (
    <div className={`${styles.formGroup} ${variantClass} ${inlineClass} ${disabledClass} ${className}`}>
      {label && (
        <Label 
          htmlFor={htmlFor as string} 
          className={`${styles.formGroupLabel} ${inline ? styles.formGroupLabelInline : ''} ${required ? styles.formGroupRequired : ''}`}
        >
          {label}
        </Label>
      )}
      {children}
      {error && <div className={styles.formGroupError}>{error}</div>}
    </div>
  );
};
