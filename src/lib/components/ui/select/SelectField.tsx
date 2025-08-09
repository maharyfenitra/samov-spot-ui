"use client"
import React, { useEffect, useState } from 'react';
import styles from './Select.module.css';
import { FiChevronDown } from 'react-icons/fi';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  label?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: SelectOption[];
  placeholder?: string;
  defaultValue?: string;
  required?: boolean; 
  error?: string;
  disabled?: boolean;
  variant?: 'default' | 'trading' | 'crypto' | 'ai';
  className?: string;
}

export const SelectField: React.FC<SelectProps> = ({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  error,
  defaultValue,
  required = false,
  disabled = false,
  variant = 'default',
  className = '',
}) => {
  const variantClass = variant !== 'default' ? styles[`select${variant.charAt(0).toUpperCase() + variant.slice(1)}`] : '';
  const errorClass = error ? styles.selectError : '';
 
  const [selected, setSelected] = useState("");
  
  useEffect(() => {
  if (defaultValue) {
    setSelected(defaultValue);
  }
}, [defaultValue]);

  const handleChange = (e: any) => {
    setSelected(e.target.value)
    onChange(e.target.value)
  }

  return (
    <div className={`${styles.selectGroup} ${variantClass} ${errorClass} ${className}`}>
      {label && <label className={styles.selectLabel}>{label} {required && <span className={styles.required}>*</span>}</label>}
      
      <div className={styles.selectWrapper}>
        <select
          name={name}
          value={selected}
          onChange={handleChange}
          disabled={disabled}
          className={styles.selectElement}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option 
              key={option.value} 
              value={option.value}
              disabled={option.disabled}  
            >
              {option.label}
            </option>
          ))}
        </select>
        
        <FiChevronDown className={styles.selectIcon} />
      </div>
      
      {error && <div className={styles.errorMessage}>{error}</div>}
    </div>
  );
};
