"use client"
import React, { useState, useRef, useEffect } from 'react';
import styles from './MenuButton.module.css';
import { 
  FiMoreVertical, 
  FiEdit, 
  FiTrash2,
  FiCopy,
  FiShare2,
  FiDownload
} from 'react-icons/fi';

interface MenuItem {
  label: string;
  icon?: React.ReactNode;
  action: () => void;
  danger?: boolean;
}

interface MenuButtonProps {
  items: MenuItem[];
  variant?: 'default' | 'trading' | 'crypto' | 'ai';
  className?: string;
  triggerIcon?: React.ReactNode;
}

export const MenuButton: React.FC<MenuButtonProps> = ({
  items,
  variant = 'default',
  className = '',
  triggerIcon = <FiMoreVertical />,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleClickOutside = (event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const variantClass = variant !== 'default' ? styles[`menuButton${variant.charAt(0).toUpperCase() + variant.slice(1)}`] : '';

  return (
    <div className={`${styles.menuButtonContainer} ${variantClass} ${className}`} ref={menuRef}>
      <button 
        className={styles.menuButtonTrigger}
        onClick={toggleMenu}
        aria-label="Menu actions"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {triggerIcon}
      </button>
      
      <div className={`${styles.menuButtonDropdown} ${isOpen ? styles.open : ''}`}>
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <div 
              className={`${styles.menuButtonItem} ${item.danger ? styles.danger : ''}`}
              onClick={() => {
                item.action();
                setIsOpen(false);
              }}
              role="button"
              tabIndex={0}
            >
              {item.icon || getDefaultIcon(item.label)}
              <span>{item.label}</span>
            </div>
            {index < items.length - 1 && <div className={styles.menuButtonDivider} />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

// Fonction pour obtenir une icône par défaut selon le label
const getDefaultIcon = (label: string) => {
  switch (label.toLowerCase()) {
    case 'edit':
      return <FiEdit size={16} />;
    case 'delete':
      return <FiTrash2 size={16} />;
    case 'copy':
      return <FiCopy size={16} />;
    case 'share':
      return <FiShare2 size={16} />;
    case 'download':
      return <FiDownload size={16} />;
    default:
      return null;
  }
};

export default MenuButton;