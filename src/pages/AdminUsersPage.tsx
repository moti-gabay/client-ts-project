import React, { useEffect, useState } from 'react';
import { User, createUser, fetchUsers, UserRole } from '../api';

const AdminUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [agentCode, setAgentCode] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<UserRole>('agent');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchUsers();
      setUsers(res.users);
    } catch (err) {
      console.error(err);
      setError('שגיאה בטעינת המשתמשים');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    try {
      const res = await createUser({
        agentCode,
        fullName,
        role,
        password: password || undefined
      });
      setSuccess(
        `המשתמש נוצר. קוד סוכן: ${res.user.agentCode}. רמז סיסמה ראשונית: ${res.user.initialPasswordHint || 'סיסמה מפורשת שסיפקת'}`
      );
      setAgentCode('');
      setFullName('');
      setPassword('');
      await loadUsers();
    } catch (err) {
      console.error(err);
      setError('שגיאה ביצירת המשתמש');
    }
  };

  return (
    <div className="card">
      <h2>ניהול משתמשים</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          קוד סוכן
          <input value={agentCode} onChange={(e) => setAgentCode(e.target.value)} required />
        </label>
        <label>
          שם מלא
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        </label>
        <label>
          תפקיד
          <select value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
            <option value="agent">סוכן</option>
            <option value="admin">מנהל</option>
          </select>
        </label>
        <label>
          סיסמה (אופציונלי, אם ריק תיווצר לפי אתב&quot;ש)
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="אופציונלי"
          />
        </label>
        {success && <div className="success">{success}</div>}
        {error && <div className="error">{error}</div>}
        <button className="btn-primary" type="submit">
          צור משתמש
        </button>
      </form>

      <h3>רשימת משתמשים</h3>
      {loading && <div>טוען...</div>}
      {!loading && !error && (
        <table className="table">
          <thead>
            <tr>
              <th>קוד סוכן</th>
              <th>שם מלא</th>
              <th>תפקיד</th>
              <th>נוצר ב</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.agentCode}</td>
                <td>{u.fullName}</td>
                <td>{u.role}</td>
                <td>{new Date(u.createdAt).toLocaleString('he-IL')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminUsersPage;

