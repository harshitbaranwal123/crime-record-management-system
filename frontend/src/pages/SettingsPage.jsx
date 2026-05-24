import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Moon, Sun, Lock, User, LogOut } from 'lucide-react';
import { Card, Button, Input } from '../components';
import { useTheme } from '../hooks';
import { useAuth } from '../hooks';

const SettingsPage = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'appearance', label: 'Appearance', icon: Sun },
  ];

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Manage your account and preferences
        </p>
      </div>

      {/* Tabs */}
      <Card>
        <div className="flex gap-4 border-b border-dark-700">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-medium flex items-center gap-2 border-b-2 transition ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-500'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <Card>
            <div className="flex items-center gap-4 mb-6">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`}
                alt="Avatar"
                className="w-16 h-16 rounded-full border-2 border-primary-500"
              />
              <div>
                <p className="text-sm text-gray-400">Logged in as</p>
                <p className="font-bold">{user?.firstName} {user?.lastName}</p>
                <p className="text-sm text-gray-400 capitalize">{user?.role}</p>
              </div>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="First Name" value={user?.firstName} readOnly />
                <Input label="Last Name" value={user?.lastName} readOnly />
              </div>
              <Input label="Email Address" value={user?.email} readOnly />
              <Button variant="primary">Update Profile</Button>
            </form>
          </Card>
        </motion.div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <Card>
            <h3 className="text-lg font-bold mb-4">Change Password</h3>
            <form className="space-y-4">
              <Input label="Current Password" type="password" placeholder="••••••••" />
              <Input label="New Password" type="password" placeholder="••••••••" />
              <Input label="Confirm Password" type="password" placeholder="••••••••" />
              <Button variant="primary">Update Password</Button>
            </form>
          </Card>

          <Card>
            <h3 className="text-lg font-bold mb-4">Active Sessions</h3>
            <div className="space-y-3">
              <div className={`p-4 rounded-lg ${isDark ? 'bg-dark-700' : 'bg-gray-100'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Current Session</p>
                    <p className="text-sm text-gray-400">Browser • Last active now</p>
                  </div>
                  <span className="text-xs bg-green-500 bg-opacity-20 text-green-500 px-2 py-1 rounded">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="border-danger-500 border-opacity-50">
            <h3 className="text-lg font-bold mb-4 text-danger-500">Danger Zone</h3>
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Logging out will end your current session.
            </p>
            <Button variant="danger" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </Card>
        </motion.div>
      )}

      {/* Appearance Tab */}
      {activeTab === 'appearance' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <Card>
            <h3 className="text-lg font-bold mb-4">Theme</h3>
            <div className="space-y-4">
              <button
                onClick={toggleTheme}
                className="w-full p-4 rounded-lg border-2 border-primary-500 hover:bg-primary-500 hover:bg-opacity-10 transition flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  {isDark ? (
                    <Sun className="w-6 h-6" />
                  ) : (
                    <Moon className="w-6 h-6" />
                  )}
                  <div className="text-left">
                    <p className="font-semibold">
                      {isDark ? 'Light Mode' : 'Dark Mode'}
                    </p>
                    <p className="text-sm text-gray-400">
                      {isDark
                        ? 'Switch to light theme'
                        : 'Switch to dark theme'}
                    </p>
                  </div>
                </div>
                <div className={`w-3 h-3 rounded-full ${isDark ? 'bg-primary-500' : 'bg-gray-400'}`}></div>
              </button>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-bold mb-4">Notifications</h3>
            <div className="space-y-3">
              {['Email Alerts', 'Push Notifications', 'SMS Alerts'].map((item) => (
                <label key={item} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default SettingsPage;
