import React, { ReactNode } from 'react';
import styles from './Panel.module.css';
import { IconType } from 'react-icons';

interface PanelProps {
  title?: string;
  icon?: IconType;
  variant?: 'default' | 'trading' | 'crypto' | 'ai';
  children: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  className?: string;
  glowEffect?: boolean;
  gridEffect?: boolean;
}

export const Panel: React.FC<PanelProps> = ({
  title,
  icon: Icon,
  variant = 'default',
  children,
  actions,
  footer,
  className = '',
  glowEffect = false,
  gridEffect = false,
}) => {
  const variantClass = variant !== 'default' ? styles[`panel${variant.charAt(0).toUpperCase() + variant.slice(1)}`] : '';
  const glowClass = glowEffect ? styles.panelGlow : '';
  const gridClass = gridEffect ? styles.panelGrid : '';

  return (
    <div className={`${styles.panel} ${variantClass} ${glowClass} ${gridClass} ${className}`}>
      {(title || Icon || actions) && (
        <div className={styles.panelHeader}>
          {(title || Icon) && (
            <h3 className={styles.panelTitle}>
              {Icon && <Icon className={styles.panelIcon} size={20} />}
              {title}
            </h3>
          )}
          {actions && <div className={styles.panelActions}>{actions}</div>}
        </div>
      )}
      
      <div className={styles.panelContent}>
        {children}
      </div>
      
      {footer && <div className={styles.panelFooter}>{footer}</div>}
    </div>
  );
};

export default Panel;