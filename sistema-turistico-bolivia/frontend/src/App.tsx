import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import Login from './pages/Login';
import authService from './services/auth.service';
import './App.css';

// Componentes placeholder para demo
const Home = () => (
  <div className="page">
    <h1>🏔️ Bienvenido a Bolivia Tours</h1>
    <p>Sistema integral de gestión de destinos turísticos</p>
  </div>
);

const Dashboard = () => (
  <div className="page">
    <h1>📊 Dashboard</h1>
    <p>Bienvenido al panel de control</p>
  </div>
);

const Destinations = () => (
  <div className="page">
    <h1>🗺️ Destinos Turísticos</h1>
    <p>Explora los mejores destinos de Bolivia</p>
  </div>
);

const Reports = () => (
  <div className="page">
    <h1>📄 Reportes</h1>
    <p>Accede a reportes y estadísticas</p>
  </div>
);

const Register = () => (
  <div className="page">
    <h1>📝 Registro</h1>
    <p>Crear nueva cuenta</p>
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return authService.isAuthenticated() ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
