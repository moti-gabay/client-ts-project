import React, { useEffect, useState } from 'react';
import { Report, fetchReports } from '../api';

const MyReportsPage: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchReports();
        setReports(res.reports);
      } catch (err) {
        console.error(err);
        setError('שגיאה בטעינת הדיווחים');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="card">
      <h2>הדיווחים שלי</h2>
      {loading && <div>טוען...</div>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && (
        <table className="table">
          <thead>
            <tr>
              <th>קטגוריה</th>
              <th>דחיפות</th>
              <th>תאריך</th>
              <th>תוכן</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id}>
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

export default MyReportsPage;

