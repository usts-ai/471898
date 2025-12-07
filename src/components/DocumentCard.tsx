import React from 'react';
import { motion } from 'framer-motion';

interface DocumentCardProps {
  id: number;
  name: string;
  type: string;
  status: string;
  date: string;
  image: string;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ name, type, status, date, image }) => {
  const statusColors: Record<string, string> = {
    'Analysé': 'bg-green-100 text-green-700',
    'En cours': 'bg-blue-100 text-blue-700',
    'En attente': 'bg-yellow-100 text-yellow-700',
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status] || 'bg-gray-100 text-gray-700'}`}>
            {status}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{name}</h3>
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span className="flex items-center space-x-1">
            <span>📄</span>
            <span>{type}</span>
          </span>
          <span>{new Date(date).toLocaleDateString('fr-FR')}</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-4 py-2 bg-gradient-to-r from-[#4A90E2] to-[#357ABD] text-white rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          Voir les détails
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DocumentCard;
