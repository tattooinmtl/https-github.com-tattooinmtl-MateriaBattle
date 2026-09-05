import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayerStore } from '../store/gameStore';
import { CARDS } from '../data/cards';
import Card from './Card';

const Collection = () => {
  const navigate = useNavigate();
  const { collection } = usePlayerStore();
  
  const ownedCards = CARDS.filter(card => collection.includes(card.id));
  
  const filterByElement = (element) => {
    if (!element) return ownedCards;
    return ownedCards.filter(card => card.element === element);
  };

  const elements = ['all', 'fire', 'ice', 'lightning', 'earth', 'wind', 'water', 'holy', 'dark'];
  const [selectedElement, setSelectedElement] = React.useState('all');

  return (
    <div className="min-h-screen bg-gradient-to-br from-ff-dark via-ff-primary to-ff-secondary p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Card Collection</h1>
            <p className="text-gray-400">{ownedCards.length} / {CARDS.length} cards owned</p>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="glass-button px-6 py-3 rounded-lg"
          >
            ← Back to Menu
          </button>
        </div>

        {/* Element Filter */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {elements.map(element => (
            <button
              key={element}
              onClick={() => setSelectedElement(element)}
              className={`px-4 py-2 rounded-lg capitalize whitespace-nowrap ${
                selectedElement === element 
                  ? 'bg-ff-accent text-white' 
                  : 'glass-button text-gray-300'
              }`}
            >
              {element}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filterByElement(selectedElement === 'all' ? null : selectedElement).map(card => (
            <Card 
              key={card.id} 
              cardId={card} 
              size="small"
            />
          ))}
        </div>

        {ownedCards.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl mb-4">No cards in your collection yet!</p>
            <button 
              onClick={() => navigate('/store')}
              className="glass-button px-8 py-4 rounded-xl text-lg"
            >
              Visit Store to Get Cards
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;
