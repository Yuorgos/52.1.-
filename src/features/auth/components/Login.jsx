import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../model/authSlice";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Всі поля обов'язкові!");
      return;
    }
    setError("");
    // Имитация авторизации
    const user = { email };
    localStorage.setItem("user", JSON.stringify(user));
    dispatch(login(user));
    navigate("/");
  };

  return (
    <div className="auth-form-bg">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span role="img" aria-label="key">🔑</span> Вхід
        </h2>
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
        <button type="submit" className="auth-btn">Увійти</button>
      </form>
    </div>
  );
};

export default Login;
