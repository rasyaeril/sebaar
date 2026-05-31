import { NavLink } from 'react-router-dom';

const tabs = [
  { path: '/map', label: 'Map' },
  { path: '/trips', label: 'Trips' },
  { path: '/messages', label: 'Messages' },
  { path: '/profile', label: 'Profile' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => (
        <NavLink key={tab.path} to={tab.path} className={({ isActive }) => `nav-pill${isActive ? ' active' : ''}`}>
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}
