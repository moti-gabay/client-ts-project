import React from 'react';
import { Link } from 'react-router-dom';

const AgentDashboard: React.FC = () => {
  return (
    <div className="card">
      <h2>דשבורד סוכן</h2>
      <p>בחר פעולה:</p>
      <div className="actions-grid">
        <Link to="/agent/new-report" className="action-card">
          דיווח ידני חדש
        </Link>
        <Link to="/agent/csv-upload" className="action-card">
          העלאת קובץ CSV
        </Link>
        <Link to="/agent/reports" className="action-card">
          צפייה בדיווחים שלי
        </Link>
      </div>
    </div>
  );
};

export default AgentDashboard;

