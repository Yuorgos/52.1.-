import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import Login from '../features/auth/components/Login';
import Register from '../features/auth/components/Register';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
  </Routes>
);

export default AppRoutes;
