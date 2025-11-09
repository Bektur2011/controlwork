import React from "react";

export default function Header() {
  return (
    <header className="header">
      <img src="/images/logo.svg" alt="Logo" className="logo" />
      <nav className="nav">
        <a href="#">Главная</a>
        <a href="#">Каталог</a>
        <a href="#">Отзывы</a>
        <a href="#">Контакты</a>
      </nav>
      <div className="header-icons">
        <a href="#" className="icon-link">
          <img src="/images/search.png" alt="Cart" />
        </a>
        <a href="#" className="icon-link">
          <img src="/images/log-in.png" alt="User" />
        </a>
      </div>
    </header>
  );
}
