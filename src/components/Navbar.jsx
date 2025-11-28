import React from 'react';
import { NavLink } from 'react-router-dom';


export default function Navbar() {
return (
<nav className="navbar">
<div className="nav-inner">
<div className="brand">Scheduler Dashoard</div>
<div className="links">
<NavLink to="/metrics" className={({isActive}) => isActive ? 'active' : ''}>Metrics</NavLink>
<NavLink to="/dlq" className={({isActive}) => isActive ? 'active' : ''}>DLQ</NavLink>
<NavLink to="/logs" className={({isActive}) => isActive ? 'active' : ''}>Logs</NavLink>
</div>
</div>
</nav>
);
}