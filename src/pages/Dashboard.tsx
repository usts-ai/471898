import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/StatsCard';
import DocumentCard from '../components/DocumentCard';
import AnalysisChart from '../components/AnalysisChart';
import RecentActivity from '../components/RecentActivity';

const Dashboard: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'documents' | 'analysis'>('overview');

  const stats = [
    { id: 1, title: 'Documents analysés', value: '247', change: '+12%', icon: '📄', color: '#4A90E2' },
    { id: 2, title: 'Devis générés', value: '89', change: '+8%', icon: '📋', color: '#355E3B' },
    { id: 3, title: 'Conformité', value: '94%', change: '+3%', icon: '✅', color: '#D2B48C' },
    { id: 4, title: 'Temps moyen', value: '2.4h', change: '-15%', icon: '⏱️', color: '#7D7D7D' },
  ];

  const documents = [
    { id: 1, name: 'Plan architecte - Villa moderne', type: 'Plan', status: 'Analysé', date: '2024-01-15', image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400&h=300&fit=crop' },
    { id: 2, name: 'Photo chantier - Fondations', type: 'Photo', status: 'En cours', date: '2024-01-14', image: 'https://images.unsplash.com/photo-1504307651254-35680f2df4ea?w=400&h=300&fit=crop' },
    { id: 3, name: 'Plan cadastral - Lotissement', type: 'Plan cadastral', status: 'Analysé', date: '2024-01-13', image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&h=300&fit=crop' },
    { id: 4, name: 'Vidéo inspection - Toiture', type: 'Vidéo', status: 'En attente', date: '2024-01-12', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop' },
  ];

  const activities = [
    { id: 1, action: 'Nouveau devis généré', project: 'Villa moderne', time: 'Il y a 2h' },
    { id: 2, action: 'Analyse terminée', project: 'Plan architecte', time: 'Il y a 5h' },
    { id: 3, action: 'Document uploadé', project: 'Chantier fondations', time: 'Il y a 1 jour' },
    { id: 4, action: 'Conformité vérifiée', project: 'Lotissement', time: 'Il y a 2 jours' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:px-6 lg:px-8 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Tableau de bord
          </h1>
          <p className="text-gray-600 text-lg">
            Analyse intelligente de documents BTP avec IA
          </p>
        </motion.div>

        <div className="mb-6 flex flex-wrap gap-2 border-b border-gray-200">
          {(['overview', 'documents', 'analysis'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 font-semibold transition-all duration-300 ${
                selectedTab === tab
                  ? 'text-[#4A90E2] border-b-2 border-[#4A90E2]'
                  : 'text-gray-600 hover:text-[#4A90E2]'
              }`}
            >
              {tab === 'overview' && 'Vue d\'ensemble'}
              {tab === 'documents' && 'Documents'}
              {tab === 'analysis' && 'Analyses'}
            </button>
          ))}
        </div>

        {selectedTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <StatsCard {...stat} />
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Évolution des analyses
                </h2>
                <AnalysisChart />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Activité récente
                </h2>
                <RecentActivity activities={activities} />
              </motion.div>
            </div>
          </motion.div>
        )}

        {selectedTab === 'documents' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {documents.map((doc, index) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <DocumentCard {...doc} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {selectedTab === 'analysis' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Statistiques d'analyse
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-[#4A90E2] to-[#357ABD] rounded-xl text-white">
                  <h3 className="text-lg font-semibold mb-2">Taux de conformité</h3>
                  <p className="text-4xl font-bold">94.2%</p>
                  <p className="text-sm mt-2 opacity-90">+2.1% ce mois</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-[#355E3B] to-[#2A4A2F] rounded-xl text-white">
                  <h3 className="text-lg font-semibold mb-2">Documents traités</h3>
                  <p className="text-4xl font-bold">1,247</p>
                  <p className="text-sm mt-2 opacity-90">Ce mois-ci</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Types de documents analysés
              </h2>
              <div className="space-y-4">
                {[
                  { type: 'Plans architectes', count: 456, percentage: 37 },
                  { type: 'Photos de chantier', count: 389, percentage: 31 },
                  { type: 'Plans cadastraux', count: 234, percentage: 19 },
                  { type: 'Vidéos', count: 168, percentage: 13 },
                ].map((item, index) => (
                  <motion.div
                    key={item.type}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-800">{item.type}</span>
                        <span className="text-gray-600">{item.count}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.percentage}%` }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                          className="bg-[#4A90E2] h-2 rounded-full"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
