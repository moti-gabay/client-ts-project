import React, { useState } from 'react';
import { createReport, ReportUrgency } from '../api';

const NewReportPage: React.FC = () => {
  const [category, setCategory] = useState('intelligence');
  const [urgency, setUrgency] = useState<ReportUrgency>('medium');
  const [message, setMessage] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(null);
    setError(null);
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('category', category);
      formData.append('urgency', urgency);
      formData.append('message', message);
      if (image) {
        formData.append('image', image);
      }
      await createReport(formData);
      setSuccess('הדיווח נשלח בהצלחה');
      setMessage('');
      setImage(null);
    } catch (err) {
      console.error(err);
      setError('שגיאה בשליחת הדיווח');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>דיווח ידני חדש</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          קטגוריה
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="intelligence">מודיעין</option>
            <option value="logistics">לוגיסטיקה</option>
            <option value="alert">התראה</option>
          </select>
        </label>
        <label>
          דחיפות
          <select
            value={urgency}
            onChange={(e) => setUrgency(e.target.value as ReportUrgency)}
          >
            <option value="low">נמוכה</option>
            <option value="medium">בינונית</option>
            <option value="high">גבוהה</option>
          </select>
        </label>
        <label>
          תוכן הדיווח
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={4}
          />
        </label>
        <label>
          תמונה (אופציונלי)
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        </label>
        {success && <div className="success">{success}</div>}
        {error && <div className="error">{error}</div>}
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'שולח...' : 'שלח דיווח'}
        </button>
      </form>
    </div>
  );
};

export default NewReportPage;

