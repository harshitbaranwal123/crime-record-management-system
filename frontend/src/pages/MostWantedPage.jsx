import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, DollarSign, TrendingUp } from 'lucide-react';
import { Card } from '../components';
import { useTheme } from '../hooks';

const MostWantedPage = () => {
  const { isDark } = useTheme();

  const mostWanted = [
    {
      id: 1,
      name: 'Raj Kumar',
      alias: 'The Ghost',
      reward: '$50,000',
      dangerLevel: 5,
      crimes: ['Armed Robbery', 'Murder'],
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=raj',
      lastSeen: '2 weeks ago',
    },
    {
      id: 2,
      name: 'Priya Singh',
      alias: 'Sly Fox',
      reward: '$35,000',
      dangerLevel: 4,
      crimes: ['Bank Fraud', 'Identity Theft'],
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
      lastSeen: '1 week ago',
    },
    {
      id: 3,
      name: 'Amit Patel',
      alias: 'Shadow',
      reward: '$40,000',
      dangerLevel: 5,
      crimes: ['Gang Activities', 'Drug Trafficking'],
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=amit',
      lastSeen: '3 days ago',
    },
  ];

  const getDangerColor = (level) => {
    if (level === 5) return 'from-danger-600 to-danger-500';
    if (level === 4) return 'from-orange-600 to-orange-500';
    return 'from-yellow-600 to-yellow-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold">Most Wanted</h1>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          High priority suspects - Handle with extreme caution
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {mostWanted.map((suspect, index) => (
          <motion.div
            key={suspect.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="relative overflow-hidden group">
              {/* Background gradient based on danger */}
              <div
                className={`absolute inset-0 opacity-10 bg-gradient-to-br ${getDangerColor(suspect.dangerLevel)}`}
              ></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Top section with photo and danger level */}
                <div className="flex items-start justify-between mb-4">
                  <img
                    src={suspect.photo}
                    alt={suspect.name}
                    className="w-20 h-20 rounded-lg border-2 border-danger-500"
                  />
                  <div className="flex flex-col items-end">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getDangerColor(suspect.dangerLevel)}`}>
                      LEVEL {suspect.dangerLevel}
                    </span>
                  </div>
                </div>

                {/* Name and alias */}
                <h3 className="text-xl font-bold mb-1">{suspect.name}</h3>
                <p className="text-sm text-primary-500 mb-4 font-semibold">
                  a.k.a. "{suspect.alias}"
                </p>

                {/* Crimes */}
                <div className="mb-4">
                  <p className="text-xs font-semibold mb-2 text-danger-500">CRIMES</p>
                  <div className="flex flex-wrap gap-2">
                    {suspect.crimes.map((crime, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs rounded bg-danger-500 bg-opacity-20 text-danger-400"
                      >
                        {crime}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Reward */}
                <div className="p-3 bg-green-500 bg-opacity-10 rounded-lg mb-4 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="text-xs text-gray-400">REWARD</p>
                    <p className="font-bold text-green-500">{suspect.reward}</p>
                  </div>
                </div>

                {/* Last seen */}
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Last seen: {suspect.lastSeen}
                </p>

                {/* Action button */}
                <button className="w-full mt-4 px-4 py-2 bg-danger-500 text-white font-semibold rounded-lg hover:bg-danger-600 transition">
                  Report Sighting
                </button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default MostWantedPage;
