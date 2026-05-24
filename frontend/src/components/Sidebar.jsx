import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, BarChart3, FileText, Users, Target, Settings, Home, AlertCircle } from 'lucide-react';
import { useTheme } from '../hooks';

export const Sidebar = ({ isOpen, onClose }) => {
  const [expandedMenu, setExpandedMenu] = useState(null);
  const location = useLocation();
  const { isDark } = useTheme();

  const menuItems = [
    {
      icon: Home,
      label: 'Dashboard',
      path: '/dashboard',
    },
    {
      icon: FileText,
      label: 'FIR Management',
      submenu: [
        { label: 'All FIRs', path: '/firs' },
        { label: 'Add FIR', path: '/firs/add' },
      ],
    },
    {
      icon: Users,
      label: 'Criminal Records',
      submenu: [
        { label: 'All Criminals', path: '/criminals' },
        { label: 'Add Criminal', path: '/criminals/add' },
      ],
    },
    {
      icon: AlertCircle,
      label: 'Most Wanted',
      path: '/most-wanted',
    },
    {
      icon: BarChart3,
      label: 'Analytics',
      path: '/analytics',
    },
    {
      icon: Settings,
      label: 'Settings',
      path: '/settings',
    },
  ];

  const isActive = (path) => location.pathname === path;

  const handleMenuClick = (index) => {
    setExpandedMenu(expandedMenu === index ? null : index);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`${
          isDark ? 'bg-dark-800 border-dark-700' : 'bg-white border-gray-200'
        } border-r fixed md:relative w-64 h-screen overflow-y-auto transition-all duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between md:hidden">
            <h2 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              CRMS
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-dark-700 rounded-lg">
              ✕
            </button>
          </div>
        </div>

        <nav className="px-4 space-y-2">
          {menuItems.map((item, index) => (
            <div key={index}>
              {item.submenu ? (
                <>
                  <button
                    onClick={() => handleMenuClick(index)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition ${
                      expandedMenu === index
                        ? `${isDark ? 'bg-primary-900' : 'bg-primary-50'} text-primary-500`
                        : `${isDark ? 'hover:bg-dark-700' : 'hover:bg-gray-100'}`
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${expandedMenu === index ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {expandedMenu === index && (
                    <div className="ml-6 space-y-2 mt-2 border-l border-dark-700 pl-3">
                      {item.submenu.map((subitem, subindex) => (
                        <Link
                          key={subindex}
                          to={subitem.path}
                          className={`block px-3 py-2 rounded-lg transition ${
                            isActive(subitem.path)
                              ? 'bg-primary-500 text-white'
                              : `${isDark ? 'hover:bg-dark-700' : 'hover:bg-gray-100'}`
                          }`}
                          onClick={onClose}
                        >
                          {subitem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive(item.path)
                      ? `${isDark ? 'bg-primary-900' : 'bg-primary-50'} text-primary-500`
                      : `${isDark ? 'hover:bg-dark-700' : 'hover:bg-gray-100'}`
                  }`}
                  onClick={onClose}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};
