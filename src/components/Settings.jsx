import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { useTutorialStore } from '../store/tutorialStore';

const Settings = () => {
  const navigate = useNavigate();
  const { 
    username, setUsername, 
    settings, updateSettings,
    resetProgress, crystals, collection, decks, stats
  } = usePlayerStore();
  
  const tutorialStore = useTutorialStore();

  const handleReset = () => {
    if (confirm('Are you sure? This will delete all your progress!')) {
      resetProgress();
      tutorialStore.resetTutorial();
      alert('Progress reset successfully!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ff-dark via-ff-primary to-ff-secondary p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Settings</h1>
          <button 
            onClick={() => navigate('/')}
            className="glass-button px-6 py-3 rounded-lg"
          >
            ← Back to Menu
          </button>
        </div>

        {/* Profile Section */}
        <div className="glass-panel p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">Profile</h2>
          <div className="mb-4">
            <label className="block text-sm mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 rounded-lg bg-ff-primary border border-ff-accent text-white"
              maxLength={20}
            />
          </div>
        </div>

        {/* Audio Settings */}
        <div className="glass-panel p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">Audio</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label>Sound Effects</label>
              <button
                onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
                className={`px-4 py-2 rounded-lg ${
                  settings.soundEnabled ? 'bg-green-600' : 'bg-gray-600'
                }`}
              >
                {settings.soundEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="flex justify-between items-center">
              <label>Music</label>
              <button
                onClick={() => updateSettings({ musicEnabled: !settings.musicEnabled })}
                className={`px-4 py-2 rounded-lg ${
                  settings.musicEnabled ? 'bg-green-600' : 'bg-gray-600'
                }`}
              >
                {settings.musicEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div>
              <label className="block mb-2">Music Volume: {Math.round(settings.musicVolume * 100)}%</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={settings.musicVolume}
                onChange={(e) => updateSettings({ musicVolume: parseFloat(e.target.value) })}
                className="w-full"
              />
            </div>

            <div>
              <label className="block mb-2">SFX Volume: {Math.round(settings.sfxVolume * 100)}%</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={settings.sfxVolume}
                onChange={(e) => updateSettings({ sfxVolume: parseFloat(e.target.value) })}
                className="w-full"
              />
            </div>

            <div className="flex justify-between items-center">
              <label>Animations</label>
              <button
                onClick={() => updateSettings({ animationsEnabled: !settings.animationsEnabled })}
                className={`px-4 py-2 rounded-lg ${
                  settings.animationsEnabled ? 'bg-green-600' : 'bg-gray-600'
                }`}
              >
                {settings.animationsEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="flex justify-between items-center">
              <label>Tutorial (New Players)</label>
              <button
                onClick={() => {
                  updateSettings({ tutorialEnabled: !settings.tutorialEnabled });
                  tutorialStore.toggleTutorial(!settings.tutorialEnabled);
                }}
                className={`px-4 py-2 rounded-lg ${
                  settings.tutorialEnabled ? 'bg-green-600' : 'bg-gray-600'
                }`}
              >
                {settings.tutorialEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="pt-4 border-t border-gray-700">
              <button
                onClick={() => {
                  tutorialStore.resetTutorial();
                  alert('Tutorial progress reset! It will show again on your next match.');
                }}
                className="text-sm text-ff-accent hover:underline"
              >
                Reset Tutorial Progress
              </button>
            </div>
          </div>
        </div>

        {/* Account Stats */}
        <div className="glass-panel p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">Account Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-ff-primary rounded-lg">
              <p className="text-3xl font-bold text-ff-crystal">{crystals}</p>
              <p className="text-sm text-gray-400">Crystals</p>
            </div>
            <div className="text-center p-4 bg-ff-primary rounded-lg">
              <p className="text-3xl font-bold text-blue-400">{collection.length}</p>
              <p className="text-sm text-gray-400">Cards Owned</p>
            </div>
            <div className="text-center p-4 bg-ff-primary rounded-lg">
              <p className="text-3xl font-bold text-purple-400">{decks.length}</p>
              <p className="text-sm text-gray-400">Decks</p>
            </div>
            <div className="text-center p-4 bg-ff-primary rounded-lg">
              <p className="text-3xl font-bold text-green-400">{stats.totalGames}</p>
              <p className="text-sm text-gray-400">Games Played</p>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="glass-panel p-6 mb-6 border border-red-500/50">
          <h2 className="text-2xl font-bold mb-4 text-red-400">Danger Zone</h2>
          <p className="text-gray-400 mb-4">
            Resetting your progress will delete all cards, decks, and statistics. This cannot be undone!
          </p>
          <button
            onClick={handleReset}
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-bold"
          >
            Reset All Progress
          </button>
        </div>

        {/* About */}
        <div className="glass-panel p-6 text-center">
          <h2 className="text-2xl font-bold mb-2">MateriaBattle</h2>
          <p className="text-gray-400 mb-2">Version 1.0.0 - Alpha</p>
          <p className="text-sm text-gray-500">
            A Final Fantasy fan-made card game<br/>
            All Final Fantasy assets are property of Square Enix
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
