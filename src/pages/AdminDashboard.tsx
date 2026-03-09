import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  return (
    <div className="card">
      <h2>דשבורד מנהל</h2>
      <p>בחר פעולה:</p>
      <div className="actions-grid">
        <Link to="/admin/users" className="action-card">
          ניהול משתמשים
        </Link>
        <Link to="/admin/reports" className="action-card">
          צפייה בכל הדיווחים
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;

