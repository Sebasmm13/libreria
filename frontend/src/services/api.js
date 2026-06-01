import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

/* ============ Auth ============ */
export const login = (email, password) =>
  api.post('/auth/login', { email, password });

export const register = (nombre, email, password) =>
  api.post('/auth/register', { nombre, email, password });

export const getProfile = () =>
  api.get('/auth/profile');

/* ============ Productos / Buscador ============ */
export const getProductos = (genero = 'Todos') =>
  api.get('/productos', { params: { genero } });

export const buscarProductos = (q) =>
  api.get('/productos/buscar', { params: { q } });

/* ============ Libros (Legacy) ============ */
export const getLibros = (params) => api.get('/productos', { params });
export const getLibro = (id) => api.get(`/productos/${id}`);
export const createLibro = (data) => api.post('/productos', data);
export const updateLibro = (id, data) => api.put(`/productos/${id}`, data);
export const deleteLibro = (id) => api.delete(`/productos/${id}`);

/* ============ Categorias ============ */
export const getCategorias = () =>
  api.get('/categorias');

export const createCategoria = (data) =>
  api.post('/categorias', data);

export const updateCategoria = (id, data) =>
  api.put(`/categorias/${id}`, data);

export const deleteCategoria = (id) =>
  api.delete(`/categorias/${id}`);

/* ============ Prestamos ============ */
export const getPrestamos = (params) =>
  api.get('/prestamos', { params });

export const createPrestamo = (data) =>
  api.post('/prestamos', data);

export const devolverPrestamo = (id) =>
  api.put(`/prestamos/${id}/devolver`);

/* ============ Stats ============ */
export const getStats = () =>
  api.get('/stats');

/* ============ Usuarios ============ */
export const getUsuarios = () =>
  api.get('/usuarios');

export default api;
