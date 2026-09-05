import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { motion } from 'framer-motion';

const MainMenu = () => {
  const navigate = useNavigate();
  const { crystals, stats, username, claimDailyReward, dailyRewardClaimed } = usePlayerStore();

  const handleDailyReward = () => {
    const claimed = claimDailyReward();
    if (claimed) {
      alert('Daily Reward: +100 Crystals!');
    }
  };

  const menuItems = [
    { name: 'Single Player', path: '/game', icon: '⚔️', gradient: 'from-purple-600 to-blue-600' },
    { name: 'Multiplayer', path: '/game', icon: '🌐', gradient: 'from-green-600 to-teal-600', disabled: true },
    { name: 'My Decks', path: '/decks', icon: '🃏', gradient: 'from-orange-600 to-red-600' },
    { name: 'Collection', path: '/collection', icon: '📚', gradient: 'from-indigo-600 to-purple-600' },
    { name: 'Store', path: '/store', icon: '🏪', gradient: 'from-yellow-600 to-orange-600' },
    { name: 'Settings', path: '/settings', icon: '⚙️', gradient: 'from-gray-600 to-slate-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-ff-dark via-ff-primary to-ff-secondary flex flex-col">
      {/* Header */}
      <header className="p-6 flex justify-between items-center glass-panel mx-4 mt-4">
        <div className="flex items-center gap-4">
          <motion.div 
            className="text-4xl"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            💎
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-ff-crystal to-ff-accent bg-clip-text text-transparent">
              MateriaBattle
            </h1>
            <p className="text-sm text-gray-400">Final Fantasy Card Game</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-sm text-gray-400">Summoner</p>
            <p className="font-bold text-lg">{username}</p>
          </div>
          <motion.div 
            className="flex items-center gap-2 bg-ff-primary px-4 py-2 rounded-lg cursor-pointer hover:bg-ff-secondary transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-ff-crystal text-xl crystal-pulse">💎</span>
            <span className="font-bold text-xl">{crystals}</span>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Title Animation */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h2 className="text-6xl font-bold mb-4 bg-gradient-to-r from-ff-gold via-ff-accent to-ff-crystal bg-clip-text text-transparent">
            Enter the Battle
          </h2>
          <p className="text-xl text-gray-300">
            Build your deck and compete in epic card battles!
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full">
          {menuItems.map((item, index) => (
            <motion.button
              key={item.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: item.disabled ? 0 : 2,
                boxShadow: '0 10px 40px rgba(99, 102, 241, 0.4)'
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => !item.disabled && navigate(item.path)}
              disabled={item.disabled}
              className={`
                relative overflow-hidden p-8 rounded-2xl
                bg-gradient-to-br ${item.gradient}
                shadow-lg menu-button
                ${item.disabled ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer'}
              `}
            >
              <div className="absolute inset-0 bg-black opacity-0 hover:opacity-20 transition-opacity" />
              <div className="relative z-10">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-white">{item.name}</h3>
                {item.disabled && (
                  <p className="text-sm text-white/70 mt-2">Coming Soon</p>
                )}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Daily Reward */}
        {!dailyRewardClaimed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <button
              onClick={handleDailyReward}
              className="glass-button px-8 py-4 rounded-xl flex items-center gap-3"
            >
              <span className="text-2xl">🎁</span>
              <span className="font-bold text-lg">Claim Daily Reward (+100 Crystals)</span>
            </button>
          </motion.div>
        )}

        {/* Stats Preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 glass-panel p-6 w-full max-w-2xl"
        >
          <h3 className="text-xl font-bold mb-4 text-center">Battle Statistics</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-3xl font-bold text-green-400">{stats.wins}</p>
              <p className="text-sm text-gray-400">Wins</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-red-400">{stats.losses}</p>
              <p className="text-sm text-gray-400">Losses</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-ff-accent">{stats.totalGames}</p>
              <p className="text-sm text-gray-400">Total Games</p>
            </div>
          </div>
          {stats.totalGames > 0 && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-center text-gray-400">
                Win Rate: {Math.round((stats.wins / stats.totalGames) * 100)}%
              </p>
            </div>
          )}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-gray-500 text-sm">
        <p>MateriaBattle © 2024 - A Final Fantasy Fan Project</p>
        <p className="text-xs mt-1">All Final Fantasy characters and assets are property of Square Enix</p>
      </footer>
    </div>
  );
};

export default MainMenu;
