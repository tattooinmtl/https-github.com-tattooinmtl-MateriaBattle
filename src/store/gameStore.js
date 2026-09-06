import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CARDS, STARTER_DECKS, WIN_REWARDS, getRandomPack, CARD_TYPES } from '../data/cards';
import { executeAITurn, AI_DIFFICULTY, createAIDeck } from '../ai/opponentAI';

// Initial player state
const createInitialState = () => ({
  username: 'Summoner',
  crystals: 500,
  collection: [],
  decks: [],
  stats: {
    wins: 0,
    losses: 0,
    totalGames: 0,
    favoriteElement: null
  },
  // Settings
  settings: {
    soundEnabled: true,
    musicEnabled: true,
    musicVolume: 0.5,
    sfxVolume: 0.7,
    animationsEnabled: true,
    tutorialEnabled: true
  },
  dailyRewardClaimed: false,
  lastDailyReward: null
});

export const usePlayerStore = create(
  persist(
    (set, get) => ({
      ...createInitialState(),

      // Player Actions
      setUsername: (username) => set({ username }),
      
      addCrystals: (amount) => set((state) => ({ 
        crystals: state.crystals + amount 
      })),
      
      spendCrystals: (amount) => {
        const state = get();
        if (state.crystals >= amount) {
          set({ crystals: state.crystals - amount });
          return true;
        }
        return false;
      },

      // Collection Management
      addToCollection: (cardId) => set((state) => {
        if (!state.collection.includes(cardId)) {
          return { collection: [...state.collection, cardId] };
        }
        return state;
      }),

      addMultipleToCollection: (cardIds) => set((state) => {
        const newCards = cardIds.filter(id => !state.collection.includes(id));
        return { collection: [...state.collection, ...newCards] };
      }),

      hasCard: (cardId) => {
        const state = get();
        return state.collection.includes(cardId);
      },

      getOwnedCards: () => {
        const state = get();
        return CARDS.filter(card => state.collection.includes(card.id));
      },

      // Deck Management
      createDeck: (name, cards, element) => set((state) => ({
        decks: [...state.decks, { id: Date.now(), name, cards, element }]
      })),

      updateDeck: (deckId, updates) => set((state) => ({
        decks: state.decks.map(deck => 
          deck.id === deckId ? { ...deck, ...updates } : deck
        )
      })),

      deleteDeck: (deckId) => set((state) => ({
        decks: state.decks.filter(deck => deck.id !== deckId)
      })),

      getDeck: (deckId) => {
        const state = get();
        return state.decks.find(deck => deck.id === deckId);
      },

      // Starter Deck
      initializeStarterDeck: () => {
        const state = get();
        if (state.decks.length === 0) {
          const starterDeck = STARTER_DECKS.fire;
          set({
            decks: [{
              id: Date.now(),
              name: starterDeck.name,
              cards: starterDeck.cards.map(c => c.id),
              element: starterDeck.element
            }]
          });
        }
      },

      // Pack Opening
      openPack: (packType = 'basic') => {
        const pack = getRandomPack();
        const cardIds = pack.map(c => c.id);
        get().addMultipleToCollection(cardIds);
        return pack;
      },

      // Stats Tracking
      recordGameResult: (isWin, element) => set((state) => {
        const reward = isWin ? WIN_REWARDS.win : WIN_REWARDS.loss;
        const newStats = {
          wins: state.stats.wins + (isWin ? 1 : 0),
          losses: state.stats.losses + (isWin ? 0 : 1),
          totalGames: state.stats.totalGames + 1,
          favoriteElement: element || state.stats.favoriteElement
        };
        
        return {
          crystals: state.crystals + reward,
          stats: newStats
        };
      }),

      // Daily Reward
      claimDailyReward: () => {
        const today = new Date().toDateString();
        const state = get();
        if (state.lastDailyReward !== today) {
          set({
            crystals: state.crystals + WIN_REWARDS.dailyBonus,
            dailyRewardClaimed: true,
            lastDailyReward: today
          });
          return true;
        }
        return false;
      },

      // Settings
      updateSettings: (settings) => set((state) => ({
        settings: { ...state.settings, ...settings }
      })),

      // Reset Progress
      resetProgress: () => set(createInitialState())
    }),
    {
      name: 'materia-battle-storage',
      partialize: (state) => ({
        username: state.username,
        crystals: state.crystals,
        collection: state.collection,
        decks: state.decks,
        stats: state.stats,
        settings: state.settings,
        dailyRewardClaimed: state.dailyRewardClaimed,
        lastDailyReward: state.lastDailyReward
      })
    }
  )
);

// Game State Store (for active matches)
export const useGameStateStore = create((set, get) => ({
  // Match State
  inMatch: false,
  matchType: null, // 'single', 'multiplayer', 'practice'
  opponent: null,
  aiDifficulty: 'MEDIUM',
  
  // Board State
  currentPlayer: 'player',
  turnNumber: 1,
  phase: 'draw', // draw, main, battle, end
  
  // Player Zones
  playerHand: [],
  playerDeck: [],
  playerGraveyard: [],
  playerBoard: [],
  playerCrystal: 0,
  playerMaxCrystal: 0,
  playerHealth: 20,
  
  // Opponent Zones
  opponentHand: [],
  opponentDeck: [],
  opponentGraveyard: [],
  opponentBoard: [],
  opponentCrystal: 0,
  opponentMaxCrystal: 0,
  opponentHealth: 20,
  
  // Selection & Targeting
  selectedCard: null,
  targetedCard: null,
  canAttack: false,
  
  setSelectedCard: (card) => set({ selectedCard: card }),
  
  // Effects & Animations
  pendingEffects: [],
  damageNumbers: [],
  animations: [],
  
  // Betting
  betAmount: 0,
  odds: 1.0,
  
  // Initialize Match
  startMatch: (deckCards, opponentType = 'ai', betAmount = 0, difficulty = 'MEDIUM') => {
    const shuffledDeck = [...deckCards].sort(() => Math.random() - 0.5);
    const initialHand = shuffledDeck.slice(0, 5);
    const remainingDeck = shuffledDeck.slice(5);
    
    // Generate AI deck with actual cards based on difficulty
    const aiFullDeck = createAIDeck(difficulty);
    const aiShuffledDeck = aiFullDeck.sort(() => Math.random() - 0.5);
    const aiInitialHand = aiShuffledDeck.slice(0, 5);
    const aiRemainingDeck = aiShuffledDeck.slice(5);
    
    set({
      inMatch: true,
      matchType: opponentType === 'ai' ? 'single' : 'multiplayer',
      opponent: opponentType === 'ai' ? { type: 'ai', difficulty } : null,
      aiDifficulty: difficulty,
      currentPlayer: 'player',
      turnNumber: 1,
      phase: 'draw',
      
      playerHand: initialHand,
      playerDeck: remainingDeck,
      playerGraveyard: [],
      playerBoard: Array(5).fill(null),
      playerCrystal: 1,
      playerMaxCrystal: 1,
      playerHealth: 20,
      
      opponentHand: aiInitialHand.map(() => 'hidden'), // Hide AI cards
      opponentDeck: aiRemainingDeck.map(() => 'hidden'), // Hide AI deck
      opponentGraveyard: [],
      opponentBoard: Array(5).fill(null),
      opponentCrystal: 0,
      opponentMaxCrystal: 0,
      opponentHealth: 20,
      
      selectedCard: null,
      targetedCard: null,
      canAttack: false,
      pendingEffects: [],
      damageNumbers: [],
      animations: [],
      betAmount
    });
  },
  
  // Draw Card
  drawCard: (who = 'player') => {
    const state = get();
    if (who === 'player') {
      if (state.playerDeck.length > 0 && state.playerHand.length < 8) {
        const [card] = state.playerDeck;
        set({
          playerHand: [...state.playerHand, card],
          playerDeck: state.playerDeck.slice(1)
        });
      }
    } else {
      if (state.opponentDeck.length > 0) {
        set({
          opponentHand: [...state.opponentHand, 'hidden'],
          opponentDeck: state.opponentDeck.slice(1)
        });
      }
    }
  },
  
  // Play Card
  playCard: (cardIndex, position) => {
    const state = get();
    const card = state.playerHand[cardIndex];
    
    if (card.cost <= state.playerCrystal && state.playerBoard[position] === null) {
      const newHand = [...state.playerHand];
      newHand.splice(cardIndex, 1);
      
      const newBoard = [...state.playerBoard];
      newBoard[position] = { ...card, health: card.health, canAttack: false, justPlayed: true };
      
      set({
        playerHand: newHand,
        playerBoard: newBoard,
        playerCrystal: state.playerCrystal - card.cost,
        selectedCard: null
      });
      
      return true;
    }
    return false;
  },
  
  // Attack
  attack: (attackerIndex, targetIndex, isOpponent = false) => {
    const state = get();
    const attacker = isOpponent 
      ? state.opponentBoard[attackerIndex]
      : state.playerBoard[attackerIndex];
    
    if (!attacker || !attacker.canAttack) return false;
    
    const defender = isOpponent
      ? state.playerBoard[targetIndex]
      : state.opponentBoard[targetIndex];
    
    // Calculate damage
    let damageToDefender = attacker.attack;
    let damageToAttacker = defender ? defender.attack : 0;
    
    // Apply to board
    if (isOpponent) {
      const newPlayerBoard = [...state.playerBoard];
      if (defender) {
        newPlayerBoard[targetIndex] = { 
          ...defender, 
          health: defender.health - damageToDefender 
        };
      } else {
        // Direct attack to player
        set({ playerHealth: state.playerHealth - damageToDefender });
      }
      
      const newOpponentBoard = [...state.opponentBoard];
      newOpponentBoard[attackerIndex] = { 
        ...attacker, 
        health: attacker.health - damageToAttacker,
        canAttack: false 
      };
      
      set({
        playerBoard: newPlayerBoard.filter(c => c !== null || true),
        opponentBoard: newOpponentBoard.filter(c => c !== null || true)
      });
    }
    
    return true;
  },
  
  // End Turn
  endTurn: () => {
    const state = get();
    
    // If it's player's turn ending, switch to opponent
    if (state.currentPlayer === 'player') {
      const newMaxCrystal = Math.min(10, state.opponentMaxCrystal + 1);
      set({
        currentPlayer: 'opponent',
        opponentCrystal: newMaxCrystal,
        opponentMaxCrystal: newMaxCrystal,
        phase: 'main'
      });
      get().drawCard('opponent');
      
      // Trigger AI turn
      setTimeout(async () => {
        const currentState = get();
        if (currentState.inMatch && currentState.opponent?.type === 'ai') {
          await executeAITurn(currentState, set, currentState.aiDifficulty || 'MEDIUM');
        }
      }, 500);
    } 
    // If it's opponent's turn ending, switch to player
    else {
      const newMaxCrystal = Math.min(10, state.playerMaxCrystal + 1);
      set({
        currentPlayer: 'player',
        playerCrystal: newMaxCrystal,
        playerMaxCrystal: newMaxCrystal,
        phase: 'draw'
      });
      get().drawCard('player');
    }
  },
  
  // Add Damage Number
  addDamageNumber: (value, position) => {
    const state = get();
    set({
      damageNumbers: [...state.damageNumbers, { id: Date.now(), value, position }]
    });
    setTimeout(() => {
      set({
        damageNumbers: state.damageNumbers.filter(dn => dn.id !== Date.now())
      });
    }, 1000);
  },
  
  // End Match
  endMatch: (playerWon) => {
    set({
      inMatch: false,
      matchType: null,
      opponent: null,
      selectedCard: null
    });
  }
}));
