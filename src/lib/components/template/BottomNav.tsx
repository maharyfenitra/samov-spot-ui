import React from 'react';
import styles from './BottomNav.module.css';
import { 
  FiHome, 
  FiBarChart2, 
  FiPieChart,
  FiCpu,
  FiDollarSign,
  FiActivity,
  FiUser,
  FiSettings,
  
  
  FiSliders,
} from 'react-icons/fi';
import { BiTransfer } from 'react-icons/bi';

import { FaBitcoin, FaRobot } from 'react-icons/fa';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

const BottomNav = () => {
  const router = useRouter();

  const navItems = [
    { path: '/', icon: <FiHome />, label: 'Accueil' },
    
    { path: '/indicators', name: 'Indicators', icon: <FiSliders />, label: 'Indicators' },  // Réglages de type sliders pour indicateurs
    { path: '/indicators-config', name: 'Indicators Config', icon: <FiSettings /> , label: 'Settings'}, // Configuration
    { path: '/tokens', name: 'Tokens', icon: <FaBitcoin /> , label: 'Tokens'}, // Configuration
    { path: '/token-pairs', name: 'Pairs', icon: <BiTransfer /> , label: 'Pairs'}, // Configuration
    { path: '/account', icon: <FiUser />, label: 'Compte' },
  ];

  return (
    <div className={styles.bottomNavGlobal}>
      <div className={styles.bottomNavGlowGlobal} />
      <div className={styles.bottomNavContainer}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`${styles.bottomNavItemGlobal} ${
              "" === item.path ? styles.bottomNavItemActiveGlobal : ''
            }`}
          >
            <span className={styles.bottomNavIconGlobal}>{item.icon}</span>
            <span className={styles.bottomNavLabelGlobal}>{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;