import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher';
import SoundToggle from '../ui/SoundToggle';
import styles from './Header.module.css';

const navLinks = [
  { path: '/', labelKey: 'nav.home' },
  { path: '/menu', labelKey: 'nav.menu' },
  { path: '/about', labelKey: 'nav.about' },
  { path: '/contact', labelKey: 'nav.contact' },
  { path: '/reserve', labelKey: 'nav.reserve' },
];

export default function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <motion.header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} aria-label="Neko Sushi Home">
          <svg className={styles.logoIcon} viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="19" fill="#F4A460" stroke="#C8742C" strokeWidth="1.2" />
            <circle cx="20" cy="22" r="10" fill="#FDE8D0" />
            <ellipse cx="16" cy="18" rx="2.5" ry="3" fill="#FFFBF5" />
            <ellipse cx="24" cy="18" rx="2.5" ry="3" fill="#FFFBF5" />
            <circle cx="17" cy="19" r="1.5" fill="#2C5F2C" />
            <circle cx="25" cy="19" r="1.5" fill="#2C5F2C" />
            <path d="M19 25l1 1h-2z" fill="#E8A0A0" />
            <path d="M16 26.5c.8 1 2.5 1 3.5 0" stroke="#C8742C" strokeWidth="0.6" fill="none" opacity="0.6" />
            <path d="M17 28c1.5 1.5 4 1.5 5.5 0" stroke="#C8742C" strokeWidth="0.6" fill="none" opacity="0.6" />
            <ellipse cx="20" cy="30" rx="5" ry="2.5" fill="#E8923F" opacity="0.5" />
          </svg>
          <span className={styles.logoText}>Neko Sushi</span>
        </Link>

        <nav className={styles.desktopNav}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`${styles.navLink} ${location.pathname === link.path ? styles.active : ''}`}
            >
              {t(link.labelKey)}
              {location.pathname === link.path && (
                <motion.span className={styles.underline} layoutId="nav-underline" />
              )}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <LanguageSwitcher />
          <SoundToggle />
          <button
            className={`${styles.hamburger} ${mobileOpen ? styles.hamburgerOpen : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className={styles.mobileNav}
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <Link
                  to={link.path}
                  className={`${styles.mobileLink} ${location.pathname === link.path ? styles.active : ''}`}
                >
                  {t(link.labelKey)}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
