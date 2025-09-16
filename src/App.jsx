import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./app/store";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";
import Login from "./features/auth/components/Login";
import Register from "./features/auth/components/Register";
// import AuthGuard from "./features/auth/components/AuthGuard";
import Header from "./components/Header";
import './shared/styles/App.css';

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <Header />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/posts/:id" element={<PostPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </Provider>
  );
};

export default App;
