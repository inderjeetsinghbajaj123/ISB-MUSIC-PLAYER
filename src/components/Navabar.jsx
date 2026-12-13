import React from "react";
import { IoIosHome } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import { RiPlayListFill } from "react-icons/ri";
import { FaHeart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { IoMusicalNotes } from "react-icons/io5";

const Navabar = () => {
  const links = [
    { to: "/", label: "Home", icon: IoIosHome, end: true },
    { to: "/search", label: "Explore", icon: FaSearch },
    { to: "/playlist", label: "Library", icon: RiPlayListFill },
    { to: "/like", label: "Liked", icon: FaHeart },
  ];

  return (
    <header className="app-header">
      <NavLink to="/" className="app-brand" aria-label="ISB Music home">
        <span className="app-brand-icon"><IoMusicalNotes /></span>
        <span>ISB<span className="text-rose-400">.</span>MUSIC</span>
      </NavLink>
      <nav className="app-navigation" aria-label="Main navigation">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `app-nav-link${isActive ? " is-active" : ""}`
            }
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="app-header-note">YOUR SOUNDTRACK, YOUR WAY</div>
    </header>
  );
};

export default Navabar;
