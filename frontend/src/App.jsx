import { useEffect, useState, useCallback } from 'react';
import {
  fetchIncidents,
  createIncident,
  updateIncidentStatus,
  deleteIncident,
} from './api/incidentApi';
import IncidentForm from './components/IncidentForm';
import IncidentCard from './components/IncidentCard';
import './App.css';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [filters, setFilters] = useState({ status: 'All', severity: 'All', search: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadIncidents = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await fetchIncidents(filters);
      setIncidents(data.data);
      setError('');
    } catch {
      setError('Unable to reach backend API. Verify server is running.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadIncidents();
  }, [loadIncidents]);

  const handleCreate = async (payload) => {
    await createIncident(payload);
    loadIncidents();
  };

  const handleStatusChange = async (id, payload) => {
    await updateIncidentStatus(id, payload);
    loadIncidents();
  };

  const handleDelete = async (id) => {
    await deleteIncident(id);
    loadIncidents();
  };

  const openCount = incidents.filter((i) => i.status !== 'Resolved').length;

  return (
    <div className="container">
      <header className="topbar">
        <div>
          <h1>CloudPulse</h1>
          <p>Cloud Infrastructure Incident & SLA Tracker</p>
        </div>
        <div className="kpi-box">
          <span>Active Incidents</span>
          <strong>{openCount}</strong>
        </div>
      </header>

      <IncidentForm onSubmit={handleCreate} />

      <section className="filter-bar">
        <input
          type="text"
          placeholder="Search by title or service..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Investigating">Investigating</option>
          <option value="Resolved">Resolved</option>
        </select>
        <select
          value={filters.severity}
          onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
        >
          <option value="All">All Severities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </section>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <p className="empty-state">Loading incidents...</p>
      ) : incidents.length === 0 ? (
        <p className="empty-state">No incidents match the current filter criteria.</p>
      ) : (
        <main className="incident-list">
          {incidents.map((incident) => (
            <IncidentCard
              key={incident._id}
              incident={incident}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </main>
      )}
    </div>
  );
}