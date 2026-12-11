import { useState, useEffect } from 'react';

function formatSlaDelta(deadline, status) {
  if (status === 'Resolved') return 'SLA Met / Closed';
  const diffMs = new Date(deadline) - Date.now();
  const absMins = Math.floor(Math.abs(diffMs) / 60000);
  const hrs = Math.floor(absMins / 60);
  const mins = absMins % 60;
  const label = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
  return diffMs >= 0 ? `${label} remaining` : `Overdue by ${label}`;
}

export default function IncidentCard({ incident, onStatusChange, onDelete }) {
  const [note, setNote] = useState('');
  const [showTimeline, setShowTimeline] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  const isBreached =
    incident.status !== 'Resolved' && new Date(incident.slaDeadline) < new Date();
  const slaCountdown = formatSlaDelta(incident.slaDeadline, incident.status);

  const handleTransition = (nextStatus) => {
    onStatusChange(incident._id, { status: nextStatus, note });
    setNote('');
  };

  return (
    <div className={`card incident-card severity-${incident.severity.toLowerCase()}`}>
      <div className="card-header">
        <div>
          <span className={`badge badge-${incident.severity.toLowerCase()}`}>
            {incident.severity}
          </span>
          <span className="service-tag">{incident.service}</span>
          {isBreached && <span className="badge badge-breach">SLA Breached</span>}
        </div>
        <span className={`status-pill status-${incident.status.toLowerCase()}`}>
          {incident.status}
        </span>
      </div>

      <h3>{incident.title}</h3>
      <p className="description">{incident.description}</p>

      <div className="meta-row">
        <small>
          SLA Target: {new Date(incident.slaDeadline).toLocaleString()} ({slaCountdown})
        </small>
        <button className="link-btn" onClick={() => setShowTimeline(!showTimeline)}>
          {showTimeline ? 'Hide Audit Log' : `Audit Log (${incident.timeline.length})`}
        </button>
      </div>

      {showTimeline && (
        <ul className="timeline">
          {incident.timeline.map((entry, idx) => (
            <li key={idx}>
              <span>{entry.action}</span>
              <small>{new Date(entry.timestamp).toLocaleTimeString()}</small>
            </li>
          ))}
        </ul>
      )}

      <div className="actions-row">
        {incident.status !== 'Resolved' && (
          <>
            <input
              type="text"
              placeholder="Optional resolution/update note..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            {incident.status === 'Open' && (
              <button onClick={() => handleTransition('Investigating')}>
                Start Investigation
              </button>
            )}
            <button className="btn-resolve" onClick={() => handleTransition('Resolved')}>
              Mark Resolved
            </button>
          </>
        )}
        <button className="btn-delete" onClick={() => onDelete(incident._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}