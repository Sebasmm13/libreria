import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './DashboardLayout.css';

export default function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-main-container">
        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
