import { useState } from 'react';

const SERVICES = ['Compute Engine', 'Object Storage', 'Auth Gateway', 'Database Cluster', 'API Edge'];
const SEVERITIES = ['Critical', 'High', 'Medium', 'Low'];

export default function IncidentForm({ onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    service: SERVICES[0],
    severity: 'Medium',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.title.trim().length < 5) {
      setError('Title must be at least 5 characters.');
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit(form);
      setForm({ title: '', service: SERVICES[0], severity: 'Medium', description: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create incident.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card form-card">
      <h2>Log New Incident</h2>
      {error && <div className="alert-error">{error}</div>}
      <div className="form-grid">
        <input
          type="text"
          placeholder="Incident Title (e.g., High latency on EU-West nodes)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
        >
          {SERVICES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          value={form.severity}
          onChange={(e) => setForm({ ...form, severity: e.target.value })}
        >
          {SEVERITIES.map((sev) => (
            <option key={sev} value={sev}>{sev}</option>
          ))}
        </select>
      </div>
      <textarea
        rows="3"
        placeholder="Describe symptoms, impact, and initial diagnostics..."
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        required
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Logging...' : 'Create Incident'}
      </button>
    </form>
  );
}