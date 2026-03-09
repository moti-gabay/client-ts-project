const API_BASE = 'https://react-ts-server-eihg.onrender.com/';

export type UserRole = 'admin' | 'agent';

export interface User {
  id: string;
  agentCode: string;
  fullName: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type ReportUrgency = 'low' | 'medium' | 'high';

export interface Report {
  id: string;
  userId: string;
  category: string;
  urgency: ReportUrgency;
  message: string;
  imagePath?: string | null;
  sourceType: 'form' | 'csv';
  createdAt: string;
}

function getToken(): string | null {
  return localStorage.getItem('token');
}

export function setToken(token: string | null) {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
}

export async function login(agentCode: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ agentCode, password })
  });
  if (!res.ok) {
    throw new Error('שגיאה בהתחברות');
  }
  const data = (await res.json()) as AuthResponse;
  setToken(data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data;
}

export async function fetchMe(): Promise<User> {
  const token = getToken();
  if (!token) {
    throw new Error('no token');
  }
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) {
    throw new Error('שגיאה באימות');
  }
  const data = (await res.json()) as { user: User };
  return data.user;
}

export interface ReportsResponse {
  reports: Report[];
}

export async function fetchReports(params?: {
  agentCode?: string;
  category?: string;
  urgency?: string;
}): Promise<ReportsResponse> {
  const token = getToken();
  if (!token) {
    throw new Error('no token');
  }
  const qs = new URLSearchParams();
  if (params?.agentCode) qs.set('agentCode', params.agentCode);
  if (params?.category) qs.set('category', params.category);
  if (params?.urgency) qs.set('urgency', params.urgency);

  const res = await fetch(`${API_BASE}/reports?${qs.toString()}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) {
    throw new Error('שגיאה בטעינת הדיווחים');
  }
  return (await res.json()) as ReportsResponse;
}

export async function createReport(formData: FormData): Promise<Report> {
  const token = getToken();
  if (!token) {
    throw new Error('no token');
  }
  const res = await fetch(`${API_BASE}/reports`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'שגיאה ביצירת דיווח');
  }
  const data = (await res.json()) as { report: Report };
  return data.report;
}

export async function uploadCsv(file: File): Promise<{ importedCount: number; reports: Report[] }> {
  const token = getToken();
  if (!token) {
    throw new Error('no token');
  }
  const formData = new FormData();
  formData.append('csvFile', file);

  const res = await fetch(`${API_BASE}/reports/csv`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData
  });
  if (!res.ok) {
    throw new Error('שגיאה בהעלאת CSV');
  }
  return (await res.json()) as { importedCount: number; reports: Report[] };
}

export async function fetchUsers(): Promise<{ users: User[] }> {
  const token = getToken();
  if (!token) {
    throw new Error('no token');
  }
  const res = await fetch(`${API_BASE}/admin/users`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) {
    throw new Error('שגיאה בטעינת משתמשים');
  }
  return (await res.json()) as { users: User[] };
}

export async function createUser(input: {
  agentCode: string;
  fullName: string;
  role: UserRole;
  password?: string;
}): Promise<{ user: User & { initialPasswordHint?: string } }> {
  const token = getToken();
  if (!token) {
    throw new Error('no token');
  }
  const res = await fetch(`${API_BASE}/admin/users`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(input)
  });
  if (!res.ok) {
    throw new Error('שגיאה ביצירת משתמש');
  }
  return (await res.json()) as { user: User & { initialPasswordHint?: string } };
}

