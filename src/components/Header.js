import React from "react";
import "./Header.css";

function Header({ title }) {
  return (
    <nav className="navbar">
      <h2>{title}</h2>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Header;