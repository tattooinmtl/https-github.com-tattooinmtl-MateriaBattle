import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { CARDS, STARTER_DECKS } from '../data/cards';
import Card from './Card';

const Decks = () => {
  const navigate = useNavigate();
  const { decks, createDeck, deleteDeck, collection } = usePlayerStore();
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [newDeckName, setNewDeckName] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const getDeckCards = (deck) => {
    if (!deck) return [];
    return deck.cards.map(id => CARDS.find(c => c.id === id)).filter(Boolean);
  };

  const handleCreateDeck = () => {
    if (!newDeckName.trim()) return;
    
    // Create starter deck with fire element cards from collection or defaults
    const availableCards = collection.length > 0 
      ? CARDS.filter(c => collection.includes(c.id)).slice(0, 20)
      : STARTER_DECKS.fire.cards.slice(0, 20);
    
    createDeck(newDeckName, availableCards.map(c => c.id), 'fire');
    setNewDeckName('');
    setShowCreateModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ff-dark via-ff-primary to-ff-secondary p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Decks</h1>
            <p className="text-gray-400">{decks.length} decks created</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setShowCreateModal(true)}
              className="glass-button px-6 py-3 rounded-lg"
            >
              + New Deck
            </button>
            <button 
              onClick={() => navigate('/')}
              className="glass-button px-6 py-3 rounded-lg"
            >
              ← Back to Menu
            </button>
          </div>
        </div>

        {/* Decks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {decks.map(deck => (
            <div 
              key={deck.id}
              onClick={() => setSelectedDeck(selectedDeck?.id === deck.id ? null : deck)}
              className="glass-panel p-6 cursor-pointer hover:bg-ff-primary transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold">{deck.name}</h3>
                  <p className="text-sm text-gray-400 capitalize">{deck.element} Element</p>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); deleteDeck(deck.id); }}
                  className="text-red-400 hover:text-red-300"
                >
                  🗑️
                </button>
              </div>
              
              <div className="flex gap-2 flex-wrap">
                {getDeckCards(deck).slice(0, 5).map((card, i) => (
                  <Card key={i} cardId={card} size="small" />
                ))}
                {deck.cards.length > 5 && (
                  <div className="w-20 h-28 rounded-lg bg-ff-primary flex items-center justify-center text-gray-400">
                    +{deck.cards.length - 5}
                  </div>
                )}
              </div>
              
              <p className="text-sm text-gray-400 mt-4">{deck.cards.length} cards</p>
            </div>
          ))}
        </div>

        {decks.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl mb-4">No decks yet!</p>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="glass-button px-8 py-4 rounded-xl text-lg"
            >
              Create Your First Deck
            </button>
          </div>
        )}

        {/* Selected Deck Detail */}
        {selectedDeck && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-8 z-50">
            <div className="glass-panel p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">{selectedDeck.name}</h2>
                <button 
                  onClick={() => setSelectedDeck(null)}
                  className="text-2xl hover:text-white"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {getDeckCards(selectedDeck).map(card => (
                  <Card key={card.id} cardId={card} size="small" />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Create Deck Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-8 z-50">
            <div className="glass-panel p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold mb-6">Create New Deck</h2>
              
              <input
                type="text"
                value={newDeckName}
                onChange={(e) => setNewDeckName(e.target.value)}
                placeholder="Deck Name"
                className="w-full p-3 rounded-lg bg-ff-primary border border-ff-accent text-white mb-6"
                autoFocus
              />
              
              <div className="flex gap-4">
                <button 
                  onClick={handleCreateDeck}
                  className="flex-1 glass-button py-3 rounded-lg"
                >
                  Create
                </button>
                <button 
                  onClick={() => { setShowCreateModal(false); setNewDeckName(''); }}
                  className="flex-1 glass-button py-3 rounded-lg bg-red-600/50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Decks;
