import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api',
});

export const fetchIncidents = (params) => api.get('/incidents', { params });
export const createIncident = (payload) => api.post('/incidents', payload);
export const updateIncidentStatus = (id, payload) => api.patch(`/incidents/${id}/status`, payload);
export const deleteIncident = (id) => api.delete(`/incidents/${id}`);