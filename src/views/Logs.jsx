import React from 'react';
import usePolling from '../hooks/usePolling';
import { fetchLogs } from '../services/api';

function formatUTC(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toISOString().replace("T", " ").substring(0, 19);
}

export default function Logs() {
  const { data, error, loading, refresh } = usePolling(fetchLogs, 5000);

  const logs = data?.data || [];

  return (
    <section className="view" style={{ maxWidth: "1400px" }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "12px"
        }}>
        <h1 style={{ margin: 0 }}>Logs</h1>
        <button onClick={refresh} className="btn small">Refresh</button>
      </div>

      {loading && <p>Loading logs...</p>}
      {error && <p className="error">{String(error)}</p>}

      {logs.length > 0 && (
        <>
          {/* Top scrollbar (always visible) */}
          <div
            style={{
              overflowX: "auto",
              overflowY: "hidden",
              marginBottom: "6px",
            }}
          >
            <div style={{ width: "1600px", height: "1px" }}></div>
          </div>

          {/* Main scroll container */}
          <div
            className="panel"
            style={{
              overflowX: "auto",
              padding: "0",
              maxHeight: "70vh",
            }}
          >
            <table
              style={{
                width: "1600px",
                borderCollapse: "collapse",
                fontSize: "14px",
              }}
            >
              <thead>
                <tr>
                  <th style={thStyle}>Owner Type</th>
                  <th style={thStyle}>Owner ID</th>
                  <th style={thStyle}>Level</th>
                  <th style={{ ...thStyle, minWidth: "300px" }}>Message</th>
                  <th style={{ ...thStyle, minWidth: "300px" }}>Meta</th>
                  <th style={thStyle}>Created At</th>
                </tr>
              </thead>

              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td style={tdStyle}>{log.owner_type}</td>
                    <td style={tdStyle}>{log.owner_id ?? "—"}</td>
                    <td style={tdStyle}>{log.level}</td>

                    {/* Wrap message */}
                    <td style={{ ...tdStyle, whiteSpace: "pre-wrap" }}>
                      {log.message}
                    </td>

                    {/* Wrap meta */}
                    <td style={{ ...tdStyle, whiteSpace: "pre-wrap" }}>
                      {log.meta && log.meta !== "{}"
                        ? <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>{log.meta}</pre>
                        : "—"}
                    </td>

                    <td style={tdStyle}>{formatUTC(log.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {logs.length === 0 && !loading && (
        <p>No logs found.</p>
      )}
    </section>
  );
}

const thStyle = {
  textAlign: "left",
  borderBottom: "1px solid #ddd",
  padding: "6px",
  fontWeight: 600,
  whiteSpace: "nowrap",
};

const tdStyle = {
  padding: "6px",
  borderBottom: "1px solid #eee",
  verticalAlign: "top",
  maxWidth: "280px",
  whiteSpace: "normal",   // allow wrapping
  overflowWrap: "break-word"
};
