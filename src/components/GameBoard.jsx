import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStateStore, usePlayerStore } from '../store/gameStore';
import { useTutorialStore } from '../store/tutorialStore';
import { CARDS, getCardById } from '../data/cards';
import { AI_DIFFICULTY } from '../ai/opponentAI';
import Card from './Card';
import TutorialOverlay from './TutorialOverlay';
import { motion, AnimatePresence } from 'framer-motion';

const GameBoard = () => {
  const navigate = useNavigate();
  const { 
    playerHand, playerBoard, playerCrystal, playerMaxCrystal, playerHealth,
    opponentBoard, opponentHealth, opponentHand, opponentDeck, currentPlayer, turnNumber, phase, inMatch,
    startMatch, endTurn, playCard, selectedCard, endMatch, opponent,
    setSelectedCard
  } = useGameStateStore();
  
  const { decks, recordGameResult, settings } = usePlayerStore();
  const tutorialStore = useTutorialStore();
  const [gameStarted, setGameStarted] = useState(false);
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [betAmount, setBetAmount] = useState(0);
  const [difficulty, setDifficulty] = useState('MEDIUM');

  // Start tutorial on first match if enabled
  useEffect(() => {
    if (gameStarted && settings.tutorialEnabled && tutorialStore.completedSteps.length === 0) {
      tutorialStore.startTutorial();
    }
  }, [gameStarted]);

  const startGame = () => {
    if (decks.length === 0) {
      alert('You need a deck to play! Go create one first.');
      navigate('/decks');
      return;
    }
    
    const deck = decks[0];
    const deckCards = deck.cards.map(id => getCardById(id)).filter(Boolean);
    startMatch(deckCards, 'ai', betAmount, difficulty);
    setGameStarted(true);
    setSelectedDeck(deck);
  };

  const handleEndMatch = (won) => {
    recordGameResult(won, selectedDeck?.element);
    endMatch(won);
    navigate('/');
  };

  const handleCardClick = (index) => {
    if (currentPlayer === 'player') {
      if (selectedCard?.index === index) {
        setSelectedCard(null);
      } else {
        setSelectedCard({ index, card: playerHand[index] });
      }
    }
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-ff-dark via-ff-primary to-ff-secondary flex items-center justify-center p-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel p-8 max-w-2xl w-full"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Start New Match</h2>
          
          {decks.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-xl mb-4">No decks available!</p>
              <button 
                onClick={() => navigate('/decks')}
                className="glass-button px-6 py-3 rounded-lg"
              >
                Create Your First Deck
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <label className="block text-sm mb-2">Select Deck:</label>
                <select 
                  className="w-full p-3 rounded-lg bg-ff-primary border border-ff-accent text-white"
                  onChange={(e) => setSelectedDeck(decks.find(d => d.id === parseInt(e.target.value)))}
                >
                  {decks.map(deck => (
                    <option key={deck.id} value={deck.id}>{deck.name}</option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm mb-2">AI Difficulty:</label>
                <select 
                  className="w-full p-3 rounded-lg bg-ff-primary border border-ff-accent text-white"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option value="EASY">Easy - Relaxed pace, more mistakes</option>
                  <option value="MEDIUM">Medium - Balanced challenge</option>
                  <option value="HARD">Hard - Aggressive, smart plays</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm mb-2">Crystal Bet (Optional):</label>
                <input 
                  type="number" 
                  min="0"
                  max="100"
                  value={betAmount}
                  onChange={(e) => setBetAmount(parseInt(e.target.value) || 0)}
                  className="w-full p-3 rounded-lg bg-ff-primary border border-ff-accent text-white"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Win: +{betAmount * 2} crystals | Loss: -{betAmount} crystals | Minimum reward: 1 crystal
                </p>
              </div>

              <button 
                onClick={startGame}
                className="w-full glass-button py-4 rounded-xl text-xl font-bold"
              >
                ⚔️ Enter Battle ⚔️
              </button>
            </>
          )}

          <button 
            onClick={() => navigate('/')}
            className="mt-4 text-gray-400 hover:text-white"
          >
            ← Back to Menu
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-ff-dark via-ff-primary to-ff-secondary flex flex-col overflow-hidden">
      {/* Tutorial Overlay */}
      <TutorialOverlay 
        onNext={tutorialStore.nextStep}
        onPrev={tutorialStore.prevStep}
        onSkip={tutorialStore.skipTutorial}
      />
      
      {/* Top Bar */}
      <div className="p-4 flex justify-between items-center glass-panel mx-4 mt-4">
        <button onClick={() => navigate('/')} className="text-gray-400 hover:text-white">← Exit</button>
        <div className="text-center">
          <p className="text-sm text-gray-400">Turn {turnNumber}</p>
          <p className="font-bold">{currentPlayer === 'player' ? 'Your Turn' : "Opponent's Turn"}</p>
          {opponent?.type === 'ai' && (
            <p className="text-xs text-purple-400">AI: {opponent.difficulty || 'MEDIUM'}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-ff-crystal">💎</span>
          <span>{playerCrystal}/{playerMaxCrystal}</span>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 flex flex-col p-4 gap-4">
        {/* Opponent Area */}
        <div className="flex-1 glass-panel p-4 relative">
          <div className="absolute top-2 right-4 flex items-center gap-4">
            <span className="text-red-400 text-xl">❤️ {opponentHealth}</span>
            <span className="text-sm text-gray-400">📚 {Array.isArray(opponentDeck) ? opponentDeck.filter(c => c && typeof c === 'object').length : 0}</span>
            <span className="text-sm text-gray-400">🃏 {Array.isArray(opponentHand) ? opponentHand.filter(c => c && typeof c === 'object').length : 0}</span>
            {opponent && (
              <span className="text-xs px-2 py-1 bg-purple-600/30 rounded">
                AI: {AI_DIFFICULTY[opponent.difficulty]?.name || opponent.difficulty}
              </span>
            )}
          </div>
          <h3 className="text-lg text-gray-400 mb-4">Opponent</h3>
          
          {/* Opponent Board */}
          <div className="flex justify-center gap-4 mb-4">
            {opponentBoard.map((card, index) => (
              <Card 
                key={`opp-${index}-${card ? card.instanceId || card.id : 'empty'}`} 
                cardId={!card || typeof card !== 'object' ? null : card} 
                hidden={!card || typeof card !== 'object'}
                size="medium"
                inPlay
              />
            ))}
          </div>
        </div>

        {/* Battle Zone */}
        <div className="h-32 glass-panel p-4 flex items-center justify-between">
          {/* Player Board */}
          <div className="flex gap-4">
            {playerBoard.map((slot, index) => (
              <div 
                key={`board-${index}`}
                className="w-32 h-44 rounded-xl border-2 border-dashed border-white/20 flex items-center justify-center board-zone"
                onClick={() => selectedCard && playCard(selectedCard.index, index)}
              >
                {slot ? (
                  <Card cardId={slot} size="medium" inPlay />
                ) : (
                  <span className="text-gray-600 text-4xl">+</span>
                )}
              </div>
            ))}
          </div>

          {/* VS / Effects Area */}
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              VS
            </div>
          </div>
        </div>

        {/* Player Hand - Centered */}
        <div className="glass-panel p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg">Your Hand</h3>
            <button 
              onClick={endTurn}
              className="glass-button px-6 py-2 rounded-lg font-bold"
              disabled={currentPlayer !== 'player'}
              id="end-turn-button"
            >
              End Turn
            </button>
          </div>
          
          <div className="flex justify-center gap-4 overflow-x-auto pb-2" id="player-hand">
            {playerHand.map((card, index) => (
              <Card 
                key={`hand-${index}-${typeof card === 'string' ? card : card.id}`} 
                cardId={card}
                size="medium"
                draggable
                selected={selectedCard?.index === index}
                onClick={() => handleCardClick(index)}
              />
            ))}
          </div>
        </div>

        {/* Player Stats */}
        <div className="glass-panel p-4 flex justify-between items-center">
          <div className="flex items-center gap-4" id="player-health">
            <div className="flex items-center gap-2">
              <span className="text-red-400 text-2xl">❤️</span>
              <span className="text-2xl font-bold">{playerHealth}</span>
            </div>
            <div className="flex items-center gap-2" id="player-mana">
              <span className="text-ff-crystal text-2xl">💎</span>
              <span className="text-2xl font-bold">{playerCrystal}/{playerMaxCrystal}</span>
            </div>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => handleEndMatch(true)}
              className="glass-button px-4 py-2 rounded-lg bg-green-600/50"
            >
              Forfeit (Win)
            </button>
            <button 
              onClick={() => handleEndMatch(false)}
              className="glass-button px-4 py-2 rounded-lg bg-red-600/50"
            >
              Forfeit (Loss)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameBoard;
