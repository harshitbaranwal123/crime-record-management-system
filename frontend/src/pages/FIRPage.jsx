import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Trash2, Edit, Filter } from 'lucide-react';
import { Card, Button, Input } from '../components';
import { useTheme } from '../hooks';

const FIRPage = () => {
  const { isDark } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const [firs] = useState([
    {
      id: 1,
      number: '#2024-001',
      title: 'Robbery at Market Street',
      location: 'Market Street, Downtown',
      status: 'open',
      date: '2024-05-01',
      officer: 'John Doe',
    },
    {
      id: 2,
      number: '#2024-002',
      title: 'Theft from Apartment',
      location: 'Residential Area',
      status: 'closed',
      date: '2024-05-02',
      officer: 'Jane Smith',
    },
    {
      id: 3,
      number: '#2024-003',
      title: 'Assault Case',
      location: 'Downtown District',
      status: 'under_investigation',
      date: '2024-05-03',
      officer: 'Mike Wilson',
    },
  ]);

  const statusColors = {
    open: 'bg-blue-500 bg-opacity-10 text-blue-500',
    closed: 'bg-green-500 bg-opacity-10 text-green-500',
    under_investigation: 'bg-yellow-500 bg-opacity-10 text-yellow-500',
  };

  const filteredFIRs = firs.filter((fir) => {
    const matchesSearch =
      fir.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fir.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || fir.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">FIR Management</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Manage First Information Reports
          </p>
        </div>
        <Button variant="primary" size="lg" onClick={() => setShowAddModal(true)}>
          <Plus className="w-5 h-5" />
          Add FIR
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search FIR number or title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className={`px-4 py-2 rounded-lg border ${
              isDark
                ? 'bg-dark-700 border-dark-600 text-white'
                : 'bg-white border-gray-300'
            } focus:outline-none focus:ring-2 focus:ring-primary-500`}
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="closed">Closed</option>
            <option value="under_investigation">Under Investigation</option>
          </select>
        </div>
      </Card>

      {/* FIR List */}
      <div className="space-y-4">
        {filteredFIRs.map((fir, index) => (
          <motion.div
            key={fir.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg">{fir.number} - {fir.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[fir.status]}`}>
                      {fir.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    📍 {fir.location}
                  </p>
                  <div className="flex gap-4 mt-3 text-sm">
                    <span className={isDark ? 'text-gray-500' : 'text-gray-500'}>
                      📅 {fir.date}
                    </span>
                    <span className={isDark ? 'text-gray-500' : 'text-gray-500'}>
                      👤 {fir.officer}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-dark-700 rounded-lg transition">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-dark-700 rounded-lg transition">
                    <Trash2 className="w-5 h-5 text-danger-500" />
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default FIRPage;
