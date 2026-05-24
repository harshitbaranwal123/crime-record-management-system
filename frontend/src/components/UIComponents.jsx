import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../hooks';

export const Card = ({ children, className = '', hover = true }) => {
  const { isDark } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hover ? { y: -5, shadow: '0 20px 40px rgba(0,0,0,0.3)' } : {}}
      className={`${
        isDark
          ? 'bg-dark-800 border-dark-700 shadow-lg'
          : 'bg-white border-gray-200 shadow-md'
      } border rounded-xl p-6 backdrop-blur-sm backdrop-filter ${hover ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export const StatCard = ({ icon: Icon, label, value, change, color = 'primary' }) => {
  const { isDark } = useTheme();
  const isPositive = change >= 0;

  const colorClasses = {
    primary: 'from-primary-500 to-primary-600',
    danger: 'from-danger-500 to-danger-600',
    green: 'from-green-500 to-green-600',
  };

  return (
    <Card hover className="relative overflow-hidden">
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${colorClasses[color]} opacity-10 rounded-full -mr-12 -mt-12`}></div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 bg-gradient-to-br ${colorClasses[color]} rounded-lg opacity-80`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          {change !== undefined && (
            <span className={`text-sm font-semibold ${isPositive ? 'text-green-500' : 'text-danger-500'}`}>
              {isPositive ? '+' : ''}{change}%
            </span>
          )}
        </div>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm mb-1`}>{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </Card>
  );
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onClick,
  className = '',
  ...props
}) => {
  const { isDark } = useTheme();

  const baseStyles = 'font-semibold rounded-lg transition duration-200 flex items-center justify-center gap-2';

  const variants = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-glow disabled:opacity-50',
    secondary: isDark ? 'bg-dark-700 text-white hover:bg-dark-600' : 'bg-gray-100 text-gray-900 hover:bg-gray-200',
    danger: 'bg-danger-500 text-white hover:bg-danger-600 disabled:opacity-50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>}
      {children}
    </button>
  );
};

export const Input = ({ label, error, ...props }) => {
  const { isDark } = useTheme();

  return (
    <div className="flex flex-col gap-2">
      {label && <label className="text-sm font-medium">{label}</label>}
      <input
        {...props}
        className={`px-4 py-2 rounded-lg border transition ${
          isDark
            ? 'bg-dark-700 border-dark-600 text-white placeholder-gray-400 focus:border-primary-500'
            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-primary-500'
        } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50`}
      />
      {error && <span className="text-xs text-danger-500">{error}</span>}
    </div>
  );
};

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-dark-800 rounded-xl max-w-md w-full mx-4 p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>
        {children}
      </motion.div>
    </div>
  );
};

export const LoadingSkeleton = ({ count = 1 }) => {
  return (
    <div className="space-y-4">
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="bg-dark-700 rounded-lg h-20 animate-pulse"></div>
        ))}
    </div>
  );
};
