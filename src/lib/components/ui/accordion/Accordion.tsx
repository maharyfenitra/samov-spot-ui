"use client"
import React, { useState } from 'react';
import styles from './Accordion.module.css';
import { FaChevronDown } from 'react-icons/fa';

type AccordionProps = {
  title: string;
  children: React.ReactNode;
  theme?: 'ai' | 'crypto';
  defaultOpen?: boolean;
};

export const Accordion = ({
  title,
  children,
  theme = 'ai',
  defaultOpen = false,
}: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`${styles.accordion} ${theme === 'crypto' ? styles.crypto : ''}`}>
      <div 
        className={styles.header}
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className={styles.title}>{title}</h3>
        <FaChevronDown 
          className={`${styles.icon} ${isOpen ? styles.open : ''}`} 
          size={14}
        />
      </div>
      <div className={`${styles.content} ${isOpen ? styles.open : ''}`}>
        <div className={styles.contentInner}>
          {children}
        </div>
      </div>
    </div>
  );
};