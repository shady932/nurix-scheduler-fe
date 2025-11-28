export async function fetchMetrics() {
  // Example: return fetch('/api/metrics').then(r=>r.json())
  const res = await fetch("http://localhost:8017/v1/dashboard/jobs/report", {
    method: "GET",
    headers: {
      "x-user-auth": "9c5e4f6e-7604-4871-a3af-0fe4b23c5c7d",
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) throw new Error("Failed to fetch metrics");
  return res.json();
}

export async function fetchDLQ() {
  const res = await fetch("http://localhost:8017/v1/jobs?status=dlq", {
    method: "GET",
    headers: {
      "x-user-auth": "9c5e4f6e-7604-4871-a3af-0fe4b23c5c7d",
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("Failed to fetch dlq");
  return res.json();
}

export async function fetchLogs() {
  const res = await fetch("http://localhost:8017/v1/dashboard/logs", {
    method: "GET",
    headers: {
      "x-user-auth": "9c5e4f6e-7604-4871-a3af-0fe4b23c5c7d",
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("Failed to fetch logs");
  return res.json();
}
