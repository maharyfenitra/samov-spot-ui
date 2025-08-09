"use client";
import React from "react";
import styles from "./InputField.module.css";
import { IconType } from "react-icons";

interface InputFieldProps {
  id?: string;
  type?: string;
  name: string;
  label?: string;
  defaultValue: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  icon?: IconType;
  min?: number | string;
  max?: number | string;
  step?: number;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  type = "text",
  name,
  label,
  defaultValue,
  onChange,
  placeholder,
  error,
  icon: Icon,
  min,
  max,
  step,
  required,
  disabled = false,
  className = "",
}) => {
  // Formater correctement la valeur par défaut pour les types date/datetime-local
  const formatDefaultValue = (value: string | number) => {
    const strValue = String(value);
    if (type === "date") {
      // Garder uniquement AAAA-MM-JJ
      return strValue.includes("T") ? strValue.split("T")[0] : strValue;
    }
    if (type === "datetime-local") {
      // Garder AAAA-MM-JJTHH:MM
      return strValue.length >= 16 ? strValue.slice(0, 16) : strValue;
    }
    return strValue;
  };

  return (
    <div className={`${styles.inputGroup} ${className}`}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label} {required && <span className={styles.required}>*</span>}
        </label>
      )}

      <div className={Icon ? styles.inputWithIcon : ""}>
        {Icon && <Icon className={styles.inputIcon} />}
        <input
          type={type}
          id={name}
          name={name}
          defaultValue={formatDefaultValue(defaultValue)}
          onChange={onChange}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          required={required}
          className={`${styles.input} ${error ? styles.inputError : ""}`}
        />
      </div>

      {error && <p className={styles.errorMessage}>{error}</p>}
    </div>
  );
};
