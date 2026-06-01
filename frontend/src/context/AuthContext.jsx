import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { login as apiLogin, getProfile } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          const decoded = jwtDecode(storedToken);
          // Check if token is expired
          if (decoded.exp * 1000 < Date.now()) {
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
            setLoading(false);
            return;
          }
          setToken(storedToken);
          // Try to get full profile from API
          try {
            const res = await getProfile();
            setUser(res.data.usuario || res.data);
          } catch {
            // Fallback to decoded token data
            setUser({
              id: decoded.id,
              nombre: decoded.nombre || 'Usuario',
              email: decoded.email || '',
              rol: decoded.rol || 'usuario',
            });
          }
        } catch {
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    const res = await apiLogin(email, password);
    const { token: newToken, usuario, user: userObj } = res.data;
    localStorage.setItem('token', newToken);
    setToken(newToken);

    const userData = usuario || userObj;
    if (userData) {
      setUser(userData);
    } else {
      const decoded = jwtDecode(newToken);
      setUser({
        id: decoded.id,
        nombre: decoded.nombre || 'Usuario',
        email: decoded.email || email,
        rol: decoded.rol || 'usuario',
      });
    }

    navigate('/dashboard');
    return res;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
