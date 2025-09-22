import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Navigation = () => {
  const { currentUser, logout } = useContext(AppContext);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Service & Product App</Link>
      </div>
      <ul className="navbar-links">
        {currentUser.role === 'guest' && (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
        {currentUser.role === 'user' && (
          <>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><button onClick={handleLogout}>Logout</button></li>
          </>
        )}
        {currentUser.role === 'channelPartner' && (
          <>
            <li><Link to="/channel-partners">Channel Partners</Link></li>
            <li><button onClick={handleLogout}>Logout</button></li>
          </>
        )}
        {currentUser.role === 'admin' && (
          <>
            <li><Link to="/admin">Admin Panel</Link></li>
            <li><button onClick={handleLogout}>Logout</button></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navigation;
