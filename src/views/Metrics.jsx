import React from 'react';
import usePolling from '../hooks/usePolling';
import { fetchMetrics } from '../services/api';

export default function Metrics() {
  const { data, error, loading, refresh } = usePolling(fetchMetrics, 5000);

  return (
    <section className="view">
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "12px"
        }}>
        <h1 style={{ margin: 0 }}>Metrics</h1>
        <button onClick={refresh} className="btn small">Refresh</button>
      </div>

      {loading && <p>Loading metrics...</p>}
      {error && <p className="error">{String(error)}</p>}

      {data && data.data && (
        <div className="panel">
          {Object.entries(data.data).map(([key, value]) => (
            <div
              key={key}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '6px 0',
                borderBottom: '1px solid #eee',
                fontSize: '15px',
              }}
            >
              <strong>{key}</strong>
              <span>{value}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
