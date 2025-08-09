"use client"
import React, { useState, useRef, useEffect } from 'react';
import styles from './DatePicker.module.css';
import { FiChevronLeft, FiChevronRight, FiCalendar } from 'react-icons/fi';

interface DatePickerProps {
  value?: Date;
  onChange: (date: Date) => void;
  variant?: 'default' | 'trading' | 'crypto' | 'ai';
  className?: string;
  minDate?: Date;
  maxDate?: Date;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  value = new Date(),
  onChange,
  variant = 'default',
  className = '',
  minDate,
  maxDate,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(value.getMonth());
  const [currentYear, setCurrentYear] = useState(value.getFullYear());
  const datePickerRef = useRef<HTMLDivElement>(null);

  // Gère le clic en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Empêche le scroll quand le picker est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const variantClass = variant !== 'default' ? styles[`datePicker${variant.charAt(0).toUpperCase() + variant.slice(1)}`] : '';

  // Génère les jours du mois
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Génère la grille des jours
  const renderDays = () => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
    const days = [];

    // Jours vides au début
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className={styles.datePickerDay}></div>);
    }

    // Jours du mois
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const isSelected = value && value.toDateString() === date.toDateString();
      const isDisabled = 
        (minDate && date < minDate) || 
        (maxDate && date > maxDate);

      days.push(
        <div
          key={`day-${day}`}
          className={`${styles.datePickerDay} ${isSelected ? styles.selected : ''} ${isDisabled ? styles.disabled : ''}`}
          onClick={() => {
            if (!isDisabled) {
              onChange(date);
              setIsOpen(false);
            }
          }}
        >
          {day}
        </div>
      );
    }

    return days;
  };

  // Change de mois
  const changeMonth = (increment: number) => {
    const newDate = new Date(currentYear, currentMonth + increment, 1);
    setCurrentMonth(newDate.getMonth());
    setCurrentYear(newDate.getFullYear());
  };

  // Formate la date pour l'affichage
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className={`${styles.datePickerContainer} ${variantClass} ${className}`} ref={datePickerRef}>
      <div 
        className={styles.datePickerInput}
        onClick={() => setIsOpen(!isOpen)}
      >
        <FiCalendar style={{ marginRight: '0.5rem' }} />
        {formatDate(value)}
      </div>
      
      <div className={`${styles.datePickerDropdown} ${isOpen ? styles.open : ''}`}>
        <div className={styles.datePickerHeader}>
          <button 
            className={styles.datePickerNavButton}
            onClick={() => changeMonth(-1)}
          >
            <FiChevronLeft />
          </button>
          
          <div className={styles.datePickerMonthYear}>
            {new Date(currentYear, currentMonth).toLocaleDateString('fr-FR', {
              month: 'long',
              year: 'numeric'
            })}
          </div>
          
          <button 
            className={styles.datePickerNavButton}
            onClick={() => changeMonth(1)}
          >
            <FiChevronRight />
          </button>
        </div>
        
        <div className={styles.datePickerDaysGrid}>
          {['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'].map(day => (
            <div key={day} className={styles.datePickerDayHeader}>{day}</div>
          ))}
          {renderDays()}
        </div>
      </div>
    </div>
  );
};

export default DatePicker;