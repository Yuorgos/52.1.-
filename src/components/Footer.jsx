// Базовый компонент Footer
import React from "react";

const Footer = () => (
  <footer style={{ textAlign: "center", padding: "24px 0", color: "#fff", background: "#222", marginTop: 32 }}>
    &copy; {new Date().getFullYear()} Football Blog. Все права защищены.
  </footer>
);

export default Footer;
