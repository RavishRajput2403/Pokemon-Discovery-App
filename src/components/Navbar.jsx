import React from 'react';
import { NavLink } from 'react-router-dom';
import { useScrollDirection } from '../hooks/useScrollDirection';
import './Navbar.css';

const Navbar = ({ onSearchClick }) => {
      const scrollDirection = useScrollDirection();

      return (
            <nav className={`navbar ${scrollDirection === 'down' ? 'navbar--hidden' : ''}`}>
                  <NavLink
                        to="/"
                        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                  >
                        Discover
                  </NavLink>
                  <button onClick={onSearchClick} className="nav-link">
                        Search
                  </button>
                  <NavLink
                        to="/collection"
                        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                  >
                        My Collection
                  </NavLink>

            </nav>
      );
};

export default Navbar;