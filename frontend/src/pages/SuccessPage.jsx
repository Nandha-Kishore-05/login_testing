import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/Success.css';

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state?.user;

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    navigate('/');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h1>Login Successful!</h1>
        <p>Welcome back, {user.username}</p>

        <div className="user-info">
          <div className="info-item">
            <label>Username</label>
            <p>{user.username}</p>
          </div>
          <div className="info-item">
            <label>Mobile Number</label>
            <p>{user.mobile_number}</p>
          </div>
        </div>

        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;
