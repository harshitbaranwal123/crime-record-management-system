import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '../hooks';
import { Button, Input } from '../components';
import { useTheme } from '../hooks';

export const RegisterPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'public',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const { register, isLoading, error } = useAuth();
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (formData.password && formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await register(
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.password,
        formData.role
      );
      navigate('/dashboard');
    } catch (err) {
      console.error('Registration error:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="absolute top-0 -left-40 w-80 h-80 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 -right-40 w-80 h-80 bg-primary-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`${
          isDark ? 'bg-dark-800 border-dark-700' : 'bg-white border-gray-200'
        } border rounded-2xl shadow-2xl w-full max-w-lg p-8 relative z-10`}
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Join CRMS - Crime Record Management System
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-4 bg-danger-500 bg-opacity-10 border border-danger-500 rounded-lg text-danger-500 text-sm"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              type="text"
              placeholder="John"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              error={errors.firstName}
            />
            <Input
              label="Last Name"
              type="text"
              placeholder="Doe"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              error={errors.lastName}
            />
          </div>

          <Input
            label="Email Address"
            type="email"
            placeholder="your@email.com"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          <div>
            <label className="text-sm font-medium">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={`w-full mt-2 px-4 py-2 rounded-lg border transition ${
                isDark
                  ? 'bg-dark-700 border-dark-600 text-white focus:border-primary-500'
                  : 'bg-white border-gray-300 text-gray-900 focus:border-primary-500'
              } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50`}
            >
              <option value="public">Public User</option>
              <option value="officer">Police Officer</option>
              <option value="admin">Administrator</option>
            </select>
          </div>

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-[2.5rem] text-gray-400"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          <Button type="submit" variant="primary" size="lg" className="w-full" loading={isLoading}>
            Create Account
          </Button>
        </form>

        <div className="relative my-6">
          <div className={`absolute inset-0 flex items-center ${isDark ? 'bg-dark-800' : 'bg-white'}`}>
            <div className={`w-full border-t ${isDark ? 'border-dark-700' : 'border-gray-300'}`}></div>
          </div>
          <div className={`relative flex justify-center text-sm ${isDark ? 'bg-dark-800' : 'bg-white'}`}>
            <span className={`px-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Already have an account?
            </span>
          </div>
        </div>

        <Link to="/login">
          <Button variant="secondary" size="lg" className="w-full">
            Sign In
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};
