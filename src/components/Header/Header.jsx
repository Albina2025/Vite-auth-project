import React from "react";
import { NavLink } from "react-router-dom";
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <li><NavLink 
          to={'/'} 
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Register
        </NavLink></li>
        <NavLink 
          to="/login" 
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Login
        </NavLink>
        <NavLink 
          to="/result" 
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Result
        </NavLink>
      </nav>
    </header>
  );
}
