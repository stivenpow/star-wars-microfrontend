import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo" aria-hidden>★</div>
        <div className="brand">
          <span className="brand-title">Star Wars</span>
          <span className="brand-sub">Microfrontend</span>
        </div>
      </div>

      <button
        className={`hamburger ${open ? 'open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir menú"
        type="button"
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`header-nav ${open ? 'open' : ''}`}>
        <ul>
          <li>
            <NavLink to="/people" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
              Personajes
            </NavLink>
          </li>
          <li>
            <NavLink to="/planets" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
              Planetas
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;