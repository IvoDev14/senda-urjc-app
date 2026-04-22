import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavItem {
  path: string;
  icon: string;
  label: string;
}

const navItems: NavItem[] = [
  { path: '/volunteers', icon: 'volunteer_activism', label: 'Apoyo' },
  { path: '/', icon: 'route', label: 'Rutas' },
  { path: '/report', icon: 'warning', label: 'Reportes' },
  { path: '/profile', icon: 'account_circle', label: 'Perfil' },
];

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 bg-white border-t border-zinc-200">
      {navItems.map(({ path, icon, label }) => {
        const isActive = location.pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`flex flex-col items-center justify-center p-1 gap-0.5 rounded-lg transition-colors ${
              isActive ? 'text-red-700 bg-zinc-50' : 'text-zinc-500'
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {icon}
            </span>
            <span className={`text-[11px] ${isActive ? 'font-bold' : 'font-light'}`}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
