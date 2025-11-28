import React from 'react';
import usePolling from '../hooks/usePolling';
import { fetchDLQ } from '../services/api';

function formatUTC(epoch) {
  if (!epoch) return "—";
  const d = new Date(epoch);
  return d.toISOString().replace("T", " ").substring(0, 19);
}

export default function DLQ() {
  const { data, error, loading, refresh } = usePolling(fetchDLQ, 5000);

  const jobs = data?.data?.jobs || [];

  return (
    <section className="view">
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "12px"
        }}>
        <h1 style={{ margin: 0 }}>Dead Letter Queue (DLQ)</h1>
        <button onClick={refresh} className="btn small">Refresh</button>
      </div>

      {loading && <p>Loading dlq...</p>}
      {error && <p className="error">{String(error)}</p>}

      {jobs.length > 0 && (
        <div className="panel" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr>
                <th style={thStyle}>Job ID</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Owner ID</th>
                <th style={thStyle}>Result</th>
                <th style={thStyle}>Created At (UTC)</th>
              </tr>
            </thead>

            <tbody>
              {jobs.map(job => (
                <tr key={job.id}>
                  <td style={tdStyle}>{job.id}</td>
                  <td style={tdStyle}>{job.status}</td>
                  <td style={tdStyle}>{job.owner_id}</td>
                  <td style={tdStyle}>{job.result ?? '—'}</td>
                  <td style={tdStyle}>{formatUTC(job.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {jobs.length === 0 && !loading && (
        <p>No DLQ jobs found.</p>
      )}
    </section>
  );
}

const thStyle = {
  textAlign: 'left',
  borderBottom: '1px solid #ddd',
  padding: '6px',
  fontWeight: 600
};

const tdStyle = {
  padding: '6px',
  borderBottom: '1px solid #eee'
};
