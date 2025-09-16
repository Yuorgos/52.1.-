import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../model/authSlice";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Всі поля обов'язкові!");
      return;
    }
    setError("");
    // Имитация регистрации
    const user = { name, email };
    localStorage.setItem("user", JSON.stringify(user));
    dispatch(login(user));
    navigate("/");
  };

  return (
    <div className="auth-form-bg">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span role="img" aria-label="doc">📄</span> Реєстрація
        </h2>
        <label>Ім'я:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Пароль:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <div style={{ color: "#f33", marginBottom: 8 }}>{error}</div>}
        <button type="submit" className="auth-btn">Зареєструватися</button>
      </form>
    </div>
  );
};

export default Register;
