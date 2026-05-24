import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  FileText,
  AlertCircle,
  CheckCircle,
  Users,
  TrendingUp,
  Calendar,
} from 'lucide-react';
import { Card, StatCard } from '../components';
import { useTheme } from '../hooks';

const DashboardPage = () => {
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(false);

  // Sample data
  const stats = [
    {
      icon: FileText,
      label: 'Total FIRs',
      value: '1,234',
      change: 12,
    },
    {
      icon: AlertCircle,
      label: 'Active Cases',
      value: '456',
      change: 8,
      color: 'danger',
    },
    {
      icon: CheckCircle,
      label: 'Solved Cases',
      value: '789',
      change: 15,
      color: 'green',
    },
    {
      icon: Users,
      label: 'Most Wanted',
      value: '23',
      change: -2,
      color: 'primary',
    },
  ];

  const crimeData = [
    { month: 'Jan', cases: 65 },
    { month: 'Feb', cases: 78 },
    { month: 'Mar', cases: 92 },
    { month: 'Apr', cases: 81 },
    { month: 'May', cases: 88 },
    { month: 'Jun', cases: 95 },
  ];

  const crimeTypeData = [
    { name: 'Robbery', value: 35 },
    { name: 'Theft', value: 25 },
    { name: 'Assault', value: 20 },
    { name: 'Other', value: 20 },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'FIR',
      title: 'New FIR Registered',
      description: 'FIR #2024-001234 registered',
      time: '2 hours ago',
    },
    {
      id: 2,
      type: 'Criminal',
      title: 'Criminal Profile Updated',
      description: 'Profile of John Doe updated',
      time: '4 hours ago',
    },
    {
      id: 3,
      type: 'Case',
      title: 'Case Status Changed',
      description: 'Case #2024-456 marked as solved',
      time: '6 hours ago',
    },
    {
      id: 4,
      type: 'Alert',
      title: 'Most Wanted Alert',
      description: 'New suspect added to most wanted list',
      time: '1 day ago',
    },
  ];

  const COLORS = ['#0ea5e9', '#ef4444', '#10b981', '#f59e0b'];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={item}>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Welcome back! Here's what's happening in your system today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            color={stat.color || 'primary'}
          />
        ))}
      </motion.div>

      {/* Charts */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Crime Trends */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Crime Trends
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={crimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
              <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#1f2937' : '#fff',
                  border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
                }}
              />
              <Bar dataKey="cases" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Crime Types */}
        <Card>
          <h3 className="text-lg font-semibold mb-4">Crime Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={crimeTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {crimeTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* Recent Activities */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Recent Activities
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-lg border ${
                  isDark ? 'border-dark-700 hover:border-primary-500' : 'border-gray-200 hover:border-primary-500'
                } transition`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`mt-1 w-2 h-2 rounded-full ${
                      activity.type === 'Alert' ? 'bg-danger-500' : 'bg-primary-500'
                    }`}
                  ></div>
                  <div className="flex-1">
                    <p className="font-semibold">{activity.title}</p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {activity.description}
                    </p>
                  </div>
                  <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {activity.time}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card>
          <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-primary-500 bg-opacity-10 rounded-lg">
              <span className="text-sm font-medium">Clearance Rate</span>
              <span className="text-lg font-bold text-primary-500">64%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-danger-500 bg-opacity-10 rounded-lg">
              <span className="text-sm font-medium">Pending Cases</span>
              <span className="text-lg font-bold text-danger-500">12</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-500 bg-opacity-10 rounded-lg">
              <span className="text-sm font-medium">Cases Solved (7d)</span>
              <span className="text-lg font-bold text-green-500">28</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-500 bg-opacity-10 rounded-lg">
              <span className="text-sm font-medium">Avg Response Time</span>
              <span className="text-lg font-bold text-purple-500">2.3h</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default DashboardPage;
