import { Link, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

export const NavBar = () => {
  const { token, logout, role } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'nav-link-active' : '';

  return (
    <nav>
      <Link to="/book" className="nav-brand">
        <div className="nav-brand-icon">📦</div>
        <span>SwiftParcel</span>
      </Link>
      <ul className="nav-links">
        {!token && <li><Link to="/" className={`nav-link ${isActive('/')}`}>Login</Link></li>}
        <li>
          <Link to="/book" className={`nav-link ${isActive('/book')}`}>
            Book Parcel
          </Link>
        </li>
        <li>
          <Link to="/my-parcels" className={`nav-link ${isActive('/my-parcels')}`}>
            My Parcels
          </Link>
        </li>
        {role === 'agent' && (
          <li>
            <Link to="/agent" className={`nav-link ${isActive('/agent')}`}>
              Agent Panel
            </Link>
          </li>
        )}
      </ul>
      {token && (
        <div className="nav-actions">
          <button className="sp-btn-logout" onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};
