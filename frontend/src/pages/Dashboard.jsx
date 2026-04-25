import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem('token');
      
      try {
        const response = await fetch('http://localhost:8080/api/dashboard', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('token');
          navigate('/login');
          return;
        }

        const data = await response.json();
        setDashboardData(data);
      } catch (err) {
        setError('Failed to load dashboard');
      }
    };

    fetchDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!dashboardData) {
    return <div className="page-center">Loading...</div>;
  }

  const isAdmin = dashboardData.role && dashboardData.role.includes('ROLE_ADMIN');

  return (
    <div className="page-center" style={{ flexDirection: 'column', alignItems: 'center' }}>
      <div className="card" style={{ maxWidth: '700px', margin: '0 auto' }}>
        <h2>{dashboardData.message}</h2>
        <p>
          Username: <strong>{dashboardData.username}</strong>
          <span className={`badge-${isAdmin ? 'admin' : 'user'}`} style={{ marginLeft: '10px' }}>
            {dashboardData.role}
          </span>
        </p>
        <button onClick={handleLogout} className="btn-logout" style={{ marginTop: '1rem' }}>
          Logout
        </button>
      </div>

      {isAdmin ? (
        <div className="card admin-section" style={{ maxWidth: '700px', marginTop: '1rem' }}>
          <h3>Admin Panel</h3>
          <p>You have admin access!</p>
          <button className="btn-admin">Admin Only Action</button>
        </div>
      ) : (
        <div className="card" style={{ maxWidth: '700px', marginTop: '1rem', border: '1px solid #ccc' }}>
          <h3>Admin Features</h3>
          <p style={{ color: '#666' }}>Admin features are not available for your role.</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;