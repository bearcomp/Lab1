const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export const fetchPublicData = () => fetch(`${API}/public-data`).then((r) => r.json());
export const fetchCatalog = (params = {}) => {
  const q = new URLSearchParams(params);
  return fetch(`${API}/catalog?${q.toString()}`).then((r) => r.json());
};
export const fetchBuild = (id) => fetch(`${API}/builds/${id}`).then((r) => r.json());
export const calcBudget = (payload) => fetch(`${API}/calc/budget`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).then((r) => r.json());
export const calcComponents = (payload) => fetch(`${API}/calc/components`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).then((r) => r.json());
export const sendQuizLead = (payload) => fetch(`${API}/leads/quiz`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).then((r) => r.json());
export const getAdminData = (token) => fetch(`${API}/admin/data`, { headers: { 'x-admin-token': token } }).then((r) => r.json());
export const saveAdminData = (token, payload) => fetch(`${API}/admin/data`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-admin-token': token }, body: JSON.stringify(payload) }).then((r) => r.json());
