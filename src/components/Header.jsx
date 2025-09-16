import React from "react";
import { Link } from "react-router-dom";

const Header = () => (
  <header style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 24px",
    borderBottom: "1px solid #eee",
    width: "100vw",
    left: 0,
    top: 0,
    position: "relative",
    boxSizing: "border-box"
  }}>
    <div style={{ fontWeight: "bold", fontSize: "1.2rem", color: "#3b1e6d" }}>
      <span role="img" aria-label="football">⚽</span> Блог Лиги Чемпионов
    </div>
    <nav>
      <Link to="/login" style={{ marginRight: 16, color: "#3b1e6d", textDecoration: "underline" }}>Вхід</Link>
      <Link to="/register" style={{ color: "#3b1e6d", textDecoration: "underline" }}>Реєстрація</Link>
    </nav>
  </header>
);

export default Header;
