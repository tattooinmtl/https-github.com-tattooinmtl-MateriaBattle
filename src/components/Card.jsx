import React from 'react';
import { motion } from 'framer-motion';
import { getCardById } from '../data/cards';

const Card = ({ cardId, size = 'medium', draggable = false, onDragStart, onClick, selected, hidden, inPlay }) => {
  const card = typeof cardId === 'string' ? getCardById(cardId) : cardId;
  
  if (!card && !hidden) return null;
  
  const sizeClasses = {
    small: 'w-20 h-28 text-xs',
    medium: 'w-32 h-44 text-sm',
    large: 'w-48 h-64 text-base',
    xl: 'w-64 h-88 text-lg'
  };

  const elementColors = {
    fire: 'from-red-600 to-orange-600',
    ice: 'from-blue-500 to-cyan-500',
    lightning: 'from-yellow-500 to-amber-500',
    earth: 'from-green-600 to-emerald-600',
    wind: 'from-teal-500 to-green-500',
    water: 'from-blue-600 to-indigo-600',
    holy: 'from-purple-400 to-pink-400',
    dark: 'from-purple-800 to-slate-800'
  };

  const rarityBorders = {
    common: 'border-gray-400',
    uncommon: 'border-green-400',
    rare: 'border-blue-400',
    epic: 'border-purple-400',
    legendary: 'border-yellow-400 shadow-lg shadow-yellow-400/50'
  };

  if (hidden) {
    return (
      <motion.div
        className={`${sizeClasses[size]} rounded-lg bg-gradient-to-br from-ff-primary to-ff-secondary border-2 border-ff-accent flex items-center justify-center`}
        whileHover={{ scale: 1.05 }}
      >
        <div className="text-4xl opacity-50">🎴</div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layoutId={card?.id}
      draggable={draggable}
      onDragStart={onDragStart}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        scale: selected ? 1.1 : 1,
        rotate: selected ? -5 : 0
      }}
      whileHover={{ 
        scale: inPlay ? 1 : 1.1, 
        y: inPlay ? -5 : -10,
        zIndex: 50
      }}
      whileTap={{ scale: 0.95 }}
      className={`
        ${sizeClasses[size]} 
        rounded-xl overflow-hidden
        bg-gradient-to-br ${elementColors[card.element] || 'from-gray-600 to-gray-700'}
        border-4 ${rarityBorders[card.rarity]}
        shadow-xl cursor-pointer
        card-hover relative
        ${selected ? 'ring-4 ring-white ring-opacity-75' : ''}
      `}
    >
      {/* Card Image Area */}
      <div className="h-1/2 bg-black/30 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <img 
          src={card.image} 
          alt={card.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div className="hidden absolute inset-0 items-center justify-center text-4xl">
          {card.type === 'unit' ? '⚔️' : card.type === 'spell' ? '✨' : '🛡️'}
        </div>
      </div>

      {/* Card Info */}
      <div className="h-1/2 p-2 bg-black/60 backdrop-blur-sm flex flex-col">
        {/* Name & Cost */}
        <div className="flex justify-between items-center mb-1">
          <h3 className="font-bold text-white truncate flex-1">{card.name}</h3>
          <div className="ml-2 px-2 py-0.5 bg-blue-600 rounded-full text-xs font-bold">
            {card.cost}
          </div>
        </div>

        {/* Type & Element */}
        <div className="flex justify-between items-center text-xs text-gray-300 mb-1">
          <span className="capitalize">{card.type}</span>
          <span className="capitalize px-2 py-0.5 rounded bg-white/20">{card.element}</span>
        </div>

        {/* Stats for Units */}
        {card.type === 'unit' && (
          <div className="flex justify-between items-center mt-auto">
            <div className="flex items-center gap-1 bg-red-900/70 px-2 py-1 rounded">
              <span className="text-xs">⚔️</span>
              <span className="font-bold text-red-300">{inPlay ? card.health || card.attack : card.attack}</span>
            </div>
            <div className="flex items-center gap-1 bg-green-900/70 px-2 py-1 rounded">
              <span className="text-xs">❤️</span>
              <span className="font-bold text-green-300">{inPlay ? card.health : card.health}</span>
            </div>
          </div>
        )}

        {/* Description */}
        <p className="text-xs text-gray-300 mt-1 line-clamp-2">{card.description}</p>
      </div>

      {/* Rarity Indicator */}
      <div className="absolute top-2 right-2">
        <div className={`w-3 h-3 rounded-full ${
          card.rarity === 'legendary' ? 'bg-yellow-400 animate-pulse' :
          card.rarity === 'epic' ? 'bg-purple-400' :
          card.rarity === 'rare' ? 'bg-blue-400' :
          card.rarity === 'uncommon' ? 'bg-green-400' :
          'bg-gray-400'
        }`} />
      </div>
    </motion.div>
  );
};

export default Card;
