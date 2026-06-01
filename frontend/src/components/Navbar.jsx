import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiUser } from 'react-icons/fi';
import './Navbar.css';

const navItems = [
  { to: '/dashboard', label: 'Inicio' },
  { to: '/buscador', label: 'Libros' },
  { to: '/categorias', label: 'Categorías' },
  { to: '/leyenda', label: 'Leyenda' },
];

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo Area */}
        <div className="navbar-brand">
          <span className="navbar-logo-icon">📚</span>
          <div className="navbar-logo-text">
            <h1>Librería en Línea</h1>
            <span>Tienda de Libros</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* User Area */}
        <div className="navbar-user">
          <div className="user-profile">
            <div className="user-avatar">
              <FiUser />
            </div>
            <div className="user-info">
              <span className="user-name">{user?.nombre || 'Usuario'}</span>
              <span className="user-role">{user?.rol || 'usuario'}</span>
            </div>
          </div>
          <button className="btn-logout" onClick={logout} title="Cerrar Sesión">
            <FiLogOut />
          </button>
        </div>
      </div>
    </nav>
  );
}
