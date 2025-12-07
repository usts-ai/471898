import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, icon, color }) => {
  const isPositive = change.startsWith('+');

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer relative overflow-hidden"
    >
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
        style={{ backgroundColor: color, transform: 'translate(30%, -30%)' }}
      />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ backgroundColor: `${color}20` }}
          >
            {icon}
          </div>
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`text-sm font-semibold px-2 py-1 rounded ${
              isPositive ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'
            }`}
          >
            {change}
          </motion.span>
        </div>

        <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-3xl font-bold text-gray-800"
          style={{ color }}
        >
          {value}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default StatsCard;
