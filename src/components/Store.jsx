import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { PACK_PRICES } from '../data/cards';

const Store = () => {
  const navigate = useNavigate();
  const { crystals, spendCrystals, openPack, addToCollection } = usePlayerStore();
  const [openingPack, setOpeningPack] = useState(null);
  const [openedCards, setOpenedCards] = useState([]);

  const packs = [
    { 
      id: 'basic', 
      name: 'Basic Pack', 
      price: PACK_PRICES.basic, 
      description: '5 cards - Mostly common cards',
      icon: '📦',
      gradient: 'from-gray-600 to-slate-600'
    },
    { 
      id: 'premium', 
      name: 'Premium Pack', 
      price: PACK_PRICES.premium, 
      description: '7 cards - Better chance for rare cards',
      icon: '✨',
      gradient: 'from-blue-600 to-purple-600'
    },
    { 
      id: 'legendary', 
      name: 'Legendary Pack', 
      price: PACK_PRICES.legendary, 
      description: '9 cards - Guaranteed epic or legendary!',
      icon: '👑',
      gradient: 'from-yellow-600 to-orange-600'
    }
  ];

  const handleBuyPack = async (pack) => {
    if (!spendCrystals(pack.price)) {
      alert('Not enough crystals!');
      return;
    }

    setOpeningPack(pack);
    
    // Simulate pack opening animation
    const newCards = [];
    for (let i = 0; i < (pack.id === 'basic' ? 5 : pack.id === 'premium' ? 7 : 9); i++) {
      await new Promise(resolve => setTimeout(resolve, 300));
      const card = openPack(pack.id)[0];
      if (card) {
        newCards.push(card);
        addToCollection(card.id);
      }
    }
    
    setOpenedCards(newCards);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ff-dark via-ff-primary to-ff-secondary p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Crystal Shop</h1>
            <p className="text-gray-400">Purchase card packs with crystals</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-ff-primary px-6 py-3 rounded-xl">
              <span className="text-ff-crystal text-2xl crystal-pulse">💎</span>
              <span className="font-bold text-2xl">{crystals}</span>
            </div>
            <button 
              onClick={() => navigate('/')}
              className="glass-button px-6 py-3 rounded-lg"
            >
              ← Back to Menu
            </button>
          </div>
        </div>

        {/* Packs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {packs.map(pack => (
            <div 
              key={pack.id}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${pack.gradient} p-8 shadow-xl pack-glow`}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">{pack.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{pack.name}</h3>
                <p className="text-white/80 mb-4">{pack.description}</p>
                <div className="flex items-center justify-center gap-2 mb-6">
                  <span className="text-ff-crystal">💎</span>
                  <span className="text-3xl font-bold">{pack.price}</span>
                </div>
                <button
                  onClick={() => handleBuyPack(pack)}
                  disabled={crystals < pack.price || openingPack !== null}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    crystals >= pack.price && !openingPack
                      ? 'bg-white text-black hover:bg-white/90'
                      : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                  }`}
                >
                  {openingPack === pack.id ? 'Opening...' : 'Purchase'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Daily Deals Section */}
        <div className="glass-panel p-8 mb-12">
          <h2 className="text-2xl font-bold mb-4">Daily Deals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-between items-center p-4 bg-ff-primary rounded-lg">
              <div>
                <h4 className="font-bold">Starter Deck</h4>
                <p className="text-sm text-gray-400">Pre-built elemental deck</p>
              </div>
              <button className="glass-button px-6 py-2 rounded-lg" disabled>
                Coming Soon
              </button>
            </div>
            <div className="flex justify-between items-center p-4 bg-ff-primary rounded-lg">
              <div>
                <h4 className="font-bold">Card Sleeve</h4>
                <p className="text-sm text-gray-400">Customize your card backs</p>
              </div>
              <button className="glass-button px-6 py-2 rounded-lg" disabled>
                Coming Soon
              </button>
            </div>
          </div>
        </div>

        {/* How to Get Crystals */}
        <div className="glass-panel p-8">
          <h2 className="text-2xl font-bold mb-4">How to Earn Crystals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-ff-primary rounded-lg">
              <div className="text-3xl mb-2">⚔️</div>
              <p className="font-bold">Win Matches</p>
              <p className="text-sm text-gray-400">+50 crystals per win</p>
            </div>
            <div className="text-center p-4 bg-ff-primary rounded-lg">
              <div className="text-3xl mb-2">🛡️</div>
              <p className="font-bold">Play Matches</p>
              <p className="text-sm text-gray-400">+10 crystals even in defeat</p>
            </div>
            <div className="text-center p-4 bg-ff-primary rounded-lg">
              <div className="text-3xl mb-2">🎁</div>
              <p className="font-bold">Daily Login</p>
              <p className="text-sm text-gray-400">+100 crystals daily</p>
            </div>
          </div>
        </div>

        {/* Pack Opening Result Modal */}
        {openedCards.length > 0 && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-8 z-50">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-ff-gold to-ff-accent bg-clip-text text-transparent">
                Pack Opened!
              </h2>
              <div className="flex gap-4 flex-wrap justify-center mb-8">
                {openedCards.map((card, i) => (
                  <div 
                    key={i}
                    className="animate-card-draw"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    {/* Simple card display */}
                    <div className={`w-32 h-44 rounded-xl bg-gradient-to-br from-${card.element}-600 to-gray-700 border-4 border-${card.rarity === 'legendary' ? 'yellow' : card.rarity === 'epic' ? 'purple' : 'blue'}-400 p-2 flex flex-col`}>
                      <div className="flex-1 flex items-center justify-center text-4xl">
                        {card.type === 'unit' ? '⚔️' : '✨'}
                      </div>
                      <p className="font-bold text-sm text-center truncate">{card.name}</p>
                      <p className="text-xs text-center capitalize">{card.rarity}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { setOpenedCards([]); setOpeningPack(null); }}
                className="glass-button px-8 py-4 rounded-xl text-xl"
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Store;
