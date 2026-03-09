import React, { useState } from 'react';
import { uploadCsv } from '../api';

const CsvUploadPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('יש לבחור קובץ CSV');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await uploadCsv(file);
      setResult(`הייבוא הסתיים בהצלחה. כמות דיווחים שנוצרו: ${res.importedCount}`);
    } catch (err) {
      console.error(err);
      setError('שגיאה בהעלאת הקובץ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>העלאת קובץ CSV</h2>
      <p>פורמט חובה: category, urgency, message (עם שורת כותרת).</p>
      <form onSubmit={handleSubmit} className="form">
        <label>
          קובץ CSV
          <input
            type="file"
            accept=".csv,text/csv"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>
        {result && <div className="success">{result}</div>}
        {error && <div className="error">{error}</div>}
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'מעלה...' : 'העלה קובץ'}
        </button>
      </form>
    </div>
  );
};

export default CsvUploadPage;

