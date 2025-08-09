"use client"
import React, { ReactNode } from 'react';
import styles from './PageTitle.module.css';
import { FiChevronLeft } from 'react-icons/fi';
import { useRouter } from 'next/navigation';

interface PageTitleProps {
  label: string;
  showBackButton?: boolean;
  variant?: 'default' | 'trading' | 'crypto' | 'ai';
  subtitle?: string;
  className?: string;
  children?: ReactNode;
  actions?: ReactNode;
}

export const PageTitle: React.FC<PageTitleProps> = ({
  label,
  showBackButton = false,
  variant = 'default',
  subtitle,
  className = '',
  children,
  actions,
}) => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const variantClass = variant !== 'default' ? styles[`pageTitle${variant.charAt(0).toUpperCase() + variant.slice(1)}`] : '';

  return (
    <div className={`${styles.pageTitleContainer} ${variantClass} ${className}`}>
      {showBackButton && (
        <div className={styles.pageTitleBackButton} onClick={handleBack}>
          <FiChevronLeft size={20} />
        </div>
      )}
      
      <div className={styles.pageTitleContent}>
        <h1 className={styles.pageTitleMain}>{label.toLocaleUpperCase()}</h1>
        {subtitle && <p className={styles.pageTitleSub}>{subtitle}</p>}
        {children}
      </div>
      
      {actions && <div className={styles.pageTitleActions}>{actions}</div>}
    </div>
  );
};

export default PageTitle;