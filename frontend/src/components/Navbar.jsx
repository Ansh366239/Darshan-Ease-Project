
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <h1>Darshan<span>Ease</span></h1>
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/temples" className="nav-links">
              Temples
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/explore" className="nav-links">
              Explore
            </Link>
          </li>
          
          {user ? (
            <>
              {user.role === 'admin' && (
                <li className="nav-item">
                  <Link to="/admin/dashboard" className="nav-links">Admin</Link>
                </li>
              )}
              {user.role === 'organizer' && (
                <li className="nav-item">
                  <Link to="/organizer/dashboard" className="nav-links">Organizer</Link>
                </li>
              )}
              <li className="nav-item">
                <Link to="/bookings" className="nav-links">My Bookings</Link>
              </li>
              <li className="nav-item">
                <Link to="/profile" className="nav-links">Profile</Link>
              </li>
              <li className="nav-item">
                <button className="btn btn-outline" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-links">Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="btn">Sign Up</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
