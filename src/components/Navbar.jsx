import { ShieldAlert, Globe, Activity, Map } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import '../index.css';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <Activity size={20} /> },
    { name: 'Timeline', path: '/timeline', icon: <Globe size={20} /> },
    { name: 'Map', path: '/map', icon: <Map size={20} /> },
    { name: 'Donations', path: '/donations', icon: <ShieldAlert size={20} /> },
  ];

  return (
    <nav className="glass-panel navbar flex-between">
      <div className="nav-brand flex-center">
        <ShieldAlert className="brand-icon" size={28} color="var(--accent-vibrant)" />
        <span className="brand-text">Conflict Intel</span>
      </div>
      <div className="nav-links flex-center">
        {navItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path}
            className={`nav-item flex-center ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.icon}
            <span className="nav-item-text">{item.name}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
