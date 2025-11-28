import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Metrics from './views/Metrics';
import DLQ from './views/DLQ';
import Logs from './views/Logs';


export default function App() {
return (
<div className="app">
<Navbar />
<main className="main">
<Routes>
<Route path="/metrics" element={<Metrics />} />
<Route path="/dlq" element={<DLQ />} />
<Route path="/logs" element={<Logs />} />
<Route path="/" element={<Navigate to="/metrics" replace />} />
</Routes>
</main>
</div>
);
}