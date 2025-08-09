"use client"
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import styles from './Header.module.css';
import { FiMenu, FiX,
  FiTrendingUp,
  FiDollarSign,
  FiCpu,
  FiActivity,
  FiBarChart2 } from 'react-icons/fi';
import { FaBitcoin, FaRobot } from 'react-icons/fa';
import { WalletConnect } from './WalletConnect';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  console.log(pathname)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

 const navItems = [
  { path: '/dashboard', name: 'Dashboard', icon: <FiTrendingUp /> }, // Statistiques principales
  { path: '/strategies', name: 'Strategy', icon: <FaRobot /> },        // Icône "bot" pour représenter une stratégie
  { path: '/data-feed', name: 'Data Feed', icon: <FiBarChart2 /> },  // Données / charts
  { path: '/backtest', name: 'Backtest', icon:  <FiCpu />},      // Peut rester Bitcoin si backtest crypto
  { path: '/live-strategy', name: 'Live Strategy', icon:<FiActivity />  },// Traitement en temps réel
  
 
];
  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <FiCpu className={styles.logoIcon} />
          <span>SamovAI</span>
        </Link>

        <nav className={`${styles.navLinks} ${mobileMenuOpen ? styles.open : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`${styles.navLink} ${
                pathname === item.path ? styles.activeLink : ''
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span style={{ marginRight: '8px' }}>{item.icon}</span>
              {item.name}
            </Link>
          ))}
          <WalletConnect/>
        </nav>

        <button className={styles.mobileMenuButton} onClick={toggleMobileMenu}>
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
