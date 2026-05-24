import React from 'react';
import { Bell, LogOut, Settings, User } from 'lucide-react';
import { useAuth } from '../hooks';
import { useTheme } from '../hooks';

export const Navbar = ({ onSidebarToggle }) => {
  const { user, logout } = useAuth();
  const { isDark } = useTheme();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <nav className={`${isDark ? 'bg-dark-800 border-dark-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onSidebarToggle}
            className="p-2 hover:bg-dark-700 rounded-lg transition hidden md:block"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              CRMS
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative hidden sm:block">
            <input
              type="search"
              placeholder="Search..."
              className={`${
                isDark ? 'bg-dark-700 text-white' : 'bg-gray-100 text-gray-900'
              } pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 w-64`}
            />
            <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <button className="relative p-2 hover:bg-dark-700 rounded-lg transition">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger-500 rounded-full animate-pulse"></span>
          </button>

          <div className="flex items-center gap-3 pl-6 border-l border-dark-700">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
            </div>
            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`}
              alt="Avatar"
              className="w-8 h-8 rounded-full"
            />
            <button
              onClick={handleLogout}
              className="p-1.5 hover:bg-dark-700 rounded-lg transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4 text-danger-500" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
