import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import BuscadorPage from './pages/BuscadorPage';
import CategoriasTiendaPage from './pages/CategoriasTiendaPage';
import LeyendaPage from './pages/LeyendaPage';
import './App.css';

export default function App() {
  return (
    <AuthProvider>
      <div className="app">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/buscador" element={<BuscadorPage />} />
              <Route path="/categorias" element={<CategoriasTiendaPage />} />
              <Route path="/leyenda" element={<LeyendaPage />} />
            </Route>
          </Route>

          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
