import { useState } from 'react';

export default function IncidentCard({ incident, onStatusChange, onDelete }) {
  const [note, setNote] = useState('');
  const [showTimeline, setShowTimeline] = useState(false);

  const isBreached =
    incident.status !== 'Resolved' && new Date(incident.slaDeadline) < new Date();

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
        <small>SLA Target: {new Date(incident.slaDeadline).toLocaleString()}</small>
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