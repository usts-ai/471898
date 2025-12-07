import React from 'react';
import { motion } from 'framer-motion';

const AnalysisChart: React.FC = () => {
  const data = [
    { month: 'Jan', value: 45, color: '#4A90E2' },
    { month: 'Fév', value: 52, color: '#4A90E2' },
    { month: 'Mar', value: 48, color: '#4A90E2' },
    { month: 'Avr', value: 61, color: '#4A90E2' },
    { month: 'Mai', value: 55, color: '#4A90E2' },
    { month: 'Juin', value: 68, color: '#4A90E2' },
    { month: 'Juil', value: 72, color: '#355E3B' },
  ];

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="h-64 flex items-end justify-between space-x-2">
      {data.map((item, index) => (
        <motion.div
          key={item.month}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: '100%', opacity: 1 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="flex-1 flex flex-col items-center"
        >
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
            className="w-full bg-gradient-to-t from-[#4A90E2] to-[#357ABD] rounded-t-lg relative group cursor-pointer"
            style={{ height: `${(item.value / maxValue) * 100}%` }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              {item.value} documents
            </div>
          </motion.div>
          <span className="mt-2 text-sm font-medium text-gray-600">{item.month}</span>
        </motion.div>
      ))}
    </div>
  );
};

export default AnalysisChart;
