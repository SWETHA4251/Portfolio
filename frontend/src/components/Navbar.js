import React, { useContext, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import { DarkModeContext } from '../App';

const Navbar = () => {
  const location = useLocation();
  const { darkMode, toggleDarkMode } = useContext(DarkModeContext);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <nav className={`navbar${darkMode ? ' dark' : ' light'}`}> 
      <div className="navbar-logo">K Swetha</div>
      <ul className="navbar-links">
        <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
        <li><Link to="/projects" className={location.pathname === '/projects' ? 'active' : ''}>Projects</Link></li>
        <li><Link to="/skills" className={location.pathname === '/skills' ? 'active' : ''}>Skills</Link></li>
        <li><Link to="/certificates" className={location.pathname === '/certificates' ? 'active' : ''}>Certificates</Link></li>
        <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
      </ul>
      <button className="darkmode-toggle" onClick={toggleDarkMode}>
        {darkMode ? '🌙' : '☀️'}
      </button>
    </nav>
  );
};

export default Navbar; 