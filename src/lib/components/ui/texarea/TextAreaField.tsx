"use client"
import React, { useState } from 'react';
import styles from './TextArea.module.css';

interface TextAreaProps {
  name: string;
  label?: string;
  defaultValue: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  maxLength?: number;
  rows?: number;
  id?: string
}

export const TextAreaField: React.FC<TextAreaProps> = ({
  name,
  label,
  defaultValue,
  onChange,
  placeholder,
  error,
  disabled = false,
  className = '',
  maxLength,
  rows = 4,
}) => {
  const [isFocused, setIsFocused] = useState(false);


  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <div className={`${styles.textAreaGroup} ${className} ${isFocused?"focus":""}`}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
          {maxLength && (
            <span className={`${styles.counter} ${error ? styles.counterError : ''}`}>
              {defaultValue.length}/{maxLength}
            </span>
          )}
        </label>
      )}
      
      <textarea
        id={name}
        name={name}
        defaultValue={defaultValue}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        className={`${styles.textArea} ${error ? styles.textAreaError : ''}`}
        
      />
      
      {error && <p className={styles.errorMessage}>{error}</p>}
    </div>
  );
};
