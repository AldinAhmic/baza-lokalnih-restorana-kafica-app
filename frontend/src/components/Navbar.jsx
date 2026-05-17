import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut, FiSettings } from 'react-icons/fi';
import { GiCoffeeCup } from 'react-icons/gi';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import styles from './Navbar.module.css';

const Navbar = ({ onLoginClick, onRegisterClick }) => {
  const { user, logout, isAdmin, isAuthenticated } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    toast.success('Uspješno ste se odjavili!');
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`${styles.inner} container`}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <GiCoffeeCup size={22} />
          <span className={styles.logoText}>
            <span className={styles.logoZenica}>Zenica</span>
            <span className={styles.logoFood}> Food Guide</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className={styles.navLinks}>
          <Link to="/restorani" className={`${styles.navLink} ${location.pathname === '/restorani' ? styles.active : ''}`}>
            Restorani
          </Link>
          <Link to="/kafici" className={`${styles.navLink} ${location.pathname === '/kafici' ? styles.active : ''}`}>
            Kafići
          </Link>
          <a href="/#kontakt" className={styles.navLink}>Kontakt</a>
          {isAdmin && (
            <Link to="/admin" className={`${styles.navLink} ${styles.adminLink}`}>
              Admin
            </Link>
          )}
        </div>

        {/* Auth */}
        <div className={styles.authArea}>
          {isAuthenticated ? (
            <div className={styles.userMenu}>
              <button className={styles.userBtn} onClick={() => setDropdownOpen(!dropdownOpen)}>
                <div className={styles.avatar}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <span className={styles.userName}>{user?.name?.split(' ')[0]}</span>
              </button>
              {dropdownOpen && (
                <div className={styles.dropdown}>
                  <div className={styles.dropdownHeader}>
                    <p className={styles.dropdownName}>{user?.name}</p>
                    <p className={styles.dropdownEmail}>{user?.email}</p>
                    <span className={styles.dropdownRole}>{user?.role === 'admin' ? 'Administrator' : 'Gost'}</span>
                  </div>
                  {isAdmin && (
                    <Link to="/admin" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                      <FiSettings size={15} /> Admin Panel
                    </Link>
                  )}
                  <Link to="/rezervacije" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                    <FiUser size={15} /> Moje Rezervacije
                  </Link>
                  <button className={`${styles.dropdownItem} ${styles.dropdownLogout}`} onClick={handleLogout}>
                    <FiLogOut size={15} /> Odjavi se
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.authButtons}>
              <button className={styles.loginBtn} onClick={onLoginClick}>Prijava</button>
              <button className={styles.registerBtn} onClick={onRegisterClick}>Registracija</button>
            </div>
          )}

          {/* Mobile toggle */}
          <button className={styles.mobileToggle} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          <Link to="/restorani" className={styles.mobileLink}>Restorani</Link>
          <Link to="/kafici" className={styles.mobileLink}>Kafići</Link>
          <a href="/#kontakt" className={styles.mobileLink}>Kontakt</a>
          {isAdmin && <Link to="/admin" className={styles.mobileLink}>Admin Panel</Link>}
          {!isAuthenticated && (
            <div className={styles.mobilAuth}>
              <button className={styles.loginBtn} onClick={() => { onLoginClick(); setMobileOpen(false); }}>Prijava</button>
              <button className={styles.registerBtn} onClick={() => { onRegisterClick(); setMobileOpen(false); }}>Registracija</button>
            </div>
          )}
          {isAuthenticated && (
            <button className={styles.mobileLink} onClick={handleLogout} style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}>
              Odjavi se
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
