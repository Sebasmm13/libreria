import { useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import './DashboardPage.css';

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page page-enter">
      {/* Hero Section (BNP Style adapted for rubric) */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2 className="hero-title">Librería en Línea</h2>
          
          <div className="hero-actions" style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
            <button 
              className="btn btn-primary" 
              style={{ fontSize: '1.2rem', padding: '16px 32px' }}
              onClick={() => navigate('/buscador')}
            >
              <FiSearch /> Acceder al Buscador de Productos
            </button>

            <button 
              className="btn btn-danger" 
              style={{ fontSize: '1.1rem', padding: '12px 24px', backgroundColor: '#ef4444', color: 'white', border: 'none' }}
              onClick={() => {
                localStorage.removeItem('token');
                window.location.href = '/login';
              }}
            >
              Salir del sistema
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper icon component since FiArchive wasn't imported initially
function FiArchive(props) {
  return (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" {...props}><polyline points="21 8 21 21 3 21 3 8"></polyline><rect x="1" y="3" width="22" height="5"></rect><line x1="10" y1="12" x2="14" y2="12"></line></svg>
  );
}

