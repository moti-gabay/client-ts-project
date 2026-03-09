import React, { useEffect, useState } from 'react';
import { Report, fetchReports } from '../api';

const AdminReportsPage: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [agentCode, setAgentCode] = useState('');
  const [category, setCategory] = useState('');
  const [urgency, setUrgency] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadReports = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchReports({
        agentCode: agentCode || undefined,
        category: category || undefined,
        urgency: urgency || undefined
      });
      setReports(res.reports);
    } catch (err) {
      console.error(err);
      setError('שגיאה בטעינת הדיווחים');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await loadReports();
  };

  return (
    <div className="card">
      <h2>כל הדיווחים</h2>
      <form onSubmit={handleSubmit} className="filters">
        <input
          placeholder="קוד סוכן"
          value={agentCode}
          onChange={(e) => setAgentCode(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">כל הקטגוריות</option>
          <option value="intelligence">מודיעין</option>
          <option value="logistics">לוגיסטיקה</option>
          <option value="alert">התראה</option>
        </select>
        <select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
          <option value="">כל הרמות</option>
          <option value="low">נמוכה</option>
          <option value="medium">בינונית</option>
          <option value="high">גבוהה</option>
        </select>
        <button className="btn-secondary" type="submit">
          סינון
        </button>
      </form>
      {loading && <div>טוען...</div>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && (
        <table className="table">
          <thead>
            <tr>
              <th>קוד סוכן</th>
              <th>קטגוריה</th>
              <th>דחיפות</th>
              <th>תאריך</th>
              <th>תוכן</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id}>
                <td>{r.userId}</td>
                <td>{r.category}</td>
                <td>{r.urgency}</td>
                <td>{new Date(r.createdAt).toLocaleString('he-IL')}</td>
                <td>{r.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminReportsPage;

