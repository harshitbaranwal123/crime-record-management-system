import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Trash2, Edit } from 'lucide-react';
import { Card, Button, Input } from '../components';
import { useTheme } from '../hooks';

const CriminalsPage = () => {
  const { isDark } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');

  const [criminals] = useState([
    {
      id: 1,
      name: 'John Smith',
      criminalId: 'CS001',
      status: 'wanted',
      category: 'Robbery',
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      criminalId: 'CS002',
      status: 'arrested',
      category: 'Theft',
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    },
    {
      id: 3,
      name: 'Michael Brown',
      criminalId: 'CS003',
      status: 'wanted',
      category: 'Assault',
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
    },
  ]);

  const statusColors = {
    wanted: 'bg-danger-500 bg-opacity-10 text-danger-500',
    arrested: 'bg-blue-500 bg-opacity-10 text-blue-500',
    released: 'bg-green-500 bg-opacity-10 text-green-500',
  };

  const filteredCriminals = criminals.filter((criminal) =>
    criminal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    criminal.criminalId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Criminal Records</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Manage criminal profiles and records
          </p>
        </div>
        <Button variant="primary" size="lg">
          <Plus className="w-5 h-5" />
          Add Criminal
        </Button>
      </div>

      <Card>
        <Input
          type="text"
          placeholder="Search by name or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Card>

      {/* Grid view for criminals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCriminals.map((criminal, index) => (
          <motion.div
            key={criminal.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="flex flex-col items-center text-center">
              <img
                src={criminal.photo}
                alt={criminal.name}
                className="w-24 h-24 rounded-full mb-4 border-4 border-primary-500"
              />
              <h3 className="font-bold text-lg mb-1">{criminal.name}</h3>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                ID: {criminal.criminalId}
              </p>
              <div className="flex gap-2 mb-4 w-full">
                <span className={`flex-1 px-3 py-1 rounded-full text-xs font-semibold ${statusColors[criminal.status]}`}>
                  {criminal.status}
                </span>
              </div>
              <p className="text-sm mb-4">
                <span className="font-semibold">Crime: </span>
                {criminal.category}
              </p>
              <div className="flex gap-2 w-full">
                <button className="flex-1 p-2 hover:bg-dark-700 rounded-lg transition">
                  <Edit className="w-5 h-5 mx-auto" />
                </button>
                <button className="flex-1 p-2 hover:bg-dark-700 rounded-lg transition">
                  <Trash2 className="w-5 h-5 mx-auto text-danger-500" />
                </button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CriminalsPage;
