import React from 'react';
import personImg from "../../images/me.jpg";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">HS</div>
      <div className="navbar-container">
        <h1>Iskandarov Shahriyor</h1>
        <p>Front-end Developer</p>
        <nav className="navbar">
          <ul>
            <li><a href="#about">Men Haqimda</a></li>
            <li><a href="#skills">Ko'nikmalar</a></li>
            <li><a href="#projects">Loyihalar</a></li>
            <li><a href="#contact">Aloqa</a></li>
          </ul>
        </nav>
      </div>
      <img src={personImg} alt="me image" />
    </header>
  );
}

export default Header;