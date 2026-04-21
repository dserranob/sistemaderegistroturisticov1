import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import authService from '../services/auth.service';
import styles from './Navigation.module.css';

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const user = authService.getUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.brand}>
          🏔️ Bolivia Tours
        </Link>

        <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul className={`${styles.menu} ${menuOpen ? styles.active : ''}`}>
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/destinations" onClick={() => setMenuOpen(false)}>
              Destinos
            </Link>
          </li>

          {user && (
            <>
              <li>
                <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/reports" onClick={() => setMenuOpen(false)}>
                  Reportes
                </Link>
              </li>
              <li>
                <span className={styles.username}>{user.firstName}</span>
              </li>
              <li>
                <button onClick={handleLogout} className={styles.logoutBtn}>
                  <LogOut size={18} /> Salir
                </button>
              </li>
            </>
          )}

          {!user && (
            <>
              <li>
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  Iniciar Sesión
                </Link>
              </li>
              <li>
                <Link to="/register" onClick={() => setMenuOpen(false)} className={styles.registerBtn}>
                  Registrarse
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
