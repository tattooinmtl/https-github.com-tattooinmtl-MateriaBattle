import { CARDS, CARD_TYPES } from '../data/cards';

// AI Difficulty configurations
export const AI_DIFFICULTY = {
  EASY: {
    name: 'Easy',
    decisionDelay: 1500,
    randomChance: 0.4, // 40% chance to make random move
    aggression: 0.3,   // 30% chance to attack face instead of trading
    blockChance: 0.2,  // 20% chance to use defensive abilities
  },
  MEDIUM: {
    name: 'Medium',
    decisionDelay: 1000,
    randomChance: 0.2,
    aggression: 0.5,
    blockChance: 0.4,
  },
  HARD: {
    name: 'Hard',
    decisionDelay: 800,
    randomChance: 0.05,
    aggression: 0.7,
    blockChance: 0.6,
  },
};

// Create AI deck based on difficulty - returns actual card objects with proper structure
export const createAIDeck = (difficulty) => {
  const deck = [];
  const pool = [];

  // Build card pool based on difficulty
  if (difficulty === 'EASY') {
    // Easy: Mostly common cards
    CARDS.forEach(card => {
      if (card.rarity === 'common') pool.push(card);
      if (Math.random() < 0.1 && card.rarity === 'rare') pool.push(card);
    });
  } else if (difficulty === 'MEDIUM') {
    // Medium: Mix of common and rare
    CARDS.forEach(card => {
      if (card.rarity === 'common' || card.rarity === 'rare') pool.push(card);
      if (Math.random() < 0.2 && card.rarity === 'legendary') pool.push(card);
    });
  } else {
    // Hard: All cards, weighted towards legendaries
    CARDS.forEach(card => {
      pool.push(card);
      if (card.rarity === 'legendary') pool.push(card); // Extra legendaries
    });
  }

  // Create 20-card deck with proper structure for the game engine
  for (let i = 0; i < 20; i++) {
    const randomCard = pool[Math.floor(Math.random() * pool.length)];
    if (randomCard) {
      deck.push({
        ...randomCard,
        id: `${randomCard.id}-ai-${i}-${Date.now()}`,
        instanceId: `ai-${randomCard.id}-${i}-${Date.now()}`,
        health: randomCard.health,
        currentHp: randomCard.health,
        canAttack: false,
        justPlayed: true,
        type: randomCard.type || CARD_TYPES.UNIT
      });
    }
  }

  return deck;
};

// Evaluate card strength based on stats
const evaluateCardStrength = (card, isAttacking = false) => {
  let score = card.attack + card.health;
  
  // Bonus for high attack when attacking
  if (isAttacking) {
    score += card.attack * 0.5;
  }
  
  // Bonus for abilities
  if (card.description && card.description.toLowerCase().includes('when')) {
    score += 3;
  }
  
  // Rarity bonus
  if (card.rarity === 'legendary') score += 4;
  if (card.rarity === 'epic') score += 2;
  if (card.rarity === 'rare') score += 1;
  
  return score;
};

// Find best target for an attacking card
const findBestTarget = (attacker, defenderBoard, aiConfig) => {
  if (!defenderBoard || defenderBoard.length === 0) {
    return null; // Attack face
  }
  
  const validTargets = defenderBoard.filter(card => card !== null);
  if (validTargets.length === 0) {
    return null;
  }
  
  if (Math.random() < aiConfig.randomChance) {
    // Random target
    return validTargets[Math.floor(Math.random() * validTargets.length)];
  }
  
  // Smart targeting
  let bestTarget = null;
  let bestScore = -Infinity;
  
  for (const target of validTargets) {
    if (!target) continue;
    
    let score = 0;
    
    // Prefer killing enemy cards
    if (attacker.attack >= target.health) {
      score += 10;
      score += evaluateCardStrength(target); // Value of destroying enemy card
    }
    
    // Avoid suicide attacks unless necessary
    if (target.attack >= attacker.health) {
      score -= 8;
    }
    
    // Consider trade value
    const tradeValue = attacker.attack - target.health;
    if (tradeValue > 0) {
      score += tradeValue;
    }
    
    if (score > bestScore) {
      bestScore = score;
      bestTarget = target;
    }
  }
  
  // Decide whether to attack face instead
  if (Math.random() < aiConfig.aggression && bestScore < 5) {
    return null; // Attack face
  }
  
  return bestTarget;
};

// Decide which card to play from hand
const chooseCardToPlay = (hand, mana, board, aiConfig) => {
  if (!hand || hand.length === 0) {
    return null;
  }
  
  const playableCards = hand.filter(card => card && card.cost <= mana);
  if (playableCards.length === 0) {
    return null;
  }
  
  if (Math.random() < aiConfig.randomChance) {
    return playableCards[Math.floor(Math.random() * playableCards.length)];
  }
  
  // Score each playable card
  let bestCard = null;
  let bestScore = -Infinity;
  
  for (const card of playableCards) {
    let score = evaluateCardStrength(card, true);
    
    // Bonus for curve (playing higher cost cards when possible)
    score += card.cost * 0.5;
    
    // Bonus if we have no board presence
    if (board.filter(c => c !== null).length === 0 && card.type === CARD_TYPES.UNIT) {
      score += 5;
    }
    
    if (score > bestScore) {
      bestScore = score;
      bestCard = card;
    }
  }
  
  return bestCard;
};

// Main AI turn logic
export const executeAITurn = async (gameState, setGameState, difficulty = 'MEDIUM') => {
  const aiConfig = AI_DIFFICULTY[difficulty] || AI_DIFFICULTY.MEDIUM;
  
  // Wait for decision delay
  await new Promise(resolve => setTimeout(resolve, aiConfig.decisionDelay));
  
  let state = typeof gameState.toJSON === 'function' ? gameState.toJSON() : { ...gameState };
  const aiPlayerKey = 'opponent';
  const opponentKey = 'player';
  
  const aiHand = state.opponentHand.filter(c => c !== 'hidden');
  const aiBoard = state.opponentBoard;
  const opponentBoard = state.playerBoard;
  let aiMana = state.opponentCrystal;
  
  // Phase 1: Play cards from hand
  let cardPlayed = true;
  while (cardPlayed && aiMana > 0) {
    cardPlayed = false;
    const cardToPlay = chooseCardToPlay(aiHand, aiMana, aiBoard, aiConfig);
    
    if (cardToPlay) {
      // Find empty slot
      const emptySlotIndex = aiBoard.findIndex(slot => slot === null);
      
      if (emptySlotIndex !== -1) {
        // Remove card from hand
        const newHand = aiHand.filter(c => c.id !== cardToPlay.id);
        const newBoard = [...aiBoard];
        newBoard[emptySlotIndex] = { 
          ...cardToPlay, 
          instanceId: `${aiPlayerKey}-${cardToPlay.id}-${Date.now()}`,
          canAttack: false,
          justPlayed: true,
          health: cardToPlay.health
        };
        
        // Update hidden hand representation
        const updatedOpponentHand = state.opponentHand.filter((c, idx) => {
          if (c === 'hidden') {
            const correspondingCard = aiHand.find(hc => hc.id === cardToPlay.id);
            if (correspondingCard) return false;
            return true;
          }
          return c !== 'hidden';
        });
        
        setGameState({
          ...state,
          opponentHand: updatedOpponentHand,
          opponentBoard: newBoard,
          opponentCrystal: aiMana - cardToPlay.cost
        });
        
        aiMana -= cardToPlay.cost;
        cardPlayed = true;
        
        // Update local state reference
        state = {
          ...state,
          opponentHand: updatedOpponentHand,
          opponentBoard: newBoard,
          opponentCrystal: aiMana - cardToPlay.cost
        };
        
        // Small delay between plays
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
  }
  
  // Phase 2: Ready creatures (remove summoning sickness)
  const readyBoard = aiBoard.map(card => {
    if (card && card.justPlayed) {
      return { ...card, justPlayed: false, canAttack: false };
    }
    return card;
  });
  
  setGameState(prev => ({
    ...prev,
    opponentBoard: readyBoard
  }));
  
  // Refresh state
  state = typeof (typeof setGameState === 'function' ? {} : setGameState).toJSON === 'function' 
    ? setGameState.toJSON() 
    : { ...(typeof setGameState === 'function' ? {} : setGameState) };
  
  // Phase 3: Attack with creatures
  const attackers = readyBoard.filter(card => 
    card !== null && !card.justPlayed && card.type === CARD_TYPES.UNIT
  );
  
  for (const attacker of attackers) {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const attackerIndex = readyBoard.findIndex(c => c?.instanceId === attacker.instanceId);
    if (attackerIndex === -1) continue;
    
    const target = findBestTarget(attacker, opponentBoard, aiConfig);
    
    if (target === null) {
      // Attack face
      setGameState(prev => {
        const newState = { ...prev };
        newState.playerHealth = Math.max(0, prev.playerHealth - attacker.attack);
        
        // Mark attacker as exhausted
        const newBoard = [...prev.opponentBoard];
        if (newBoard[attackerIndex]) {
          newBoard[attackerIndex] = { ...newBoard[attackerIndex], canAttack: false };
        }
        newState.opponentBoard = newBoard;
        
        // Check for game over
        if (newState.playerHealth <= 0) {
          newState.gameStatus = 'finished';
          newState.winner = aiPlayerKey;
        }
        
        return newState;
      });
    } else {
      // Attack creature
      const targetIndex = opponentBoard.findIndex(c => c?.instanceId === target.instanceId);
      
      setGameState(prev => {
        const newState = { ...prev };
        const newPlayerBoard = [...prev.playerBoard];
        const newOpponentBoard = [...prev.opponentBoard];
        
        if (targetIndex !== -1 && newPlayerBoard[targetIndex]) {
          newPlayerBoard[targetIndex] = { 
            ...newPlayerBoard[targetIndex], 
            health: newPlayerBoard[targetIndex].health - attacker.attack 
          };
          
          if (newPlayerBoard[targetIndex].health <= 0) {
            newPlayerBoard[targetIndex] = null;
          }
        }
        
        if (newOpponentBoard[attackerIndex]) {
          newOpponentBoard[attackerIndex] = { 
            ...newOpponentBoard[attackerIndex], 
            health: newOpponentBoard[attackerIndex].health - target.attack,
            canAttack: false 
          };
          
          if (newOpponentBoard[attackerIndex].health <= 0) {
            newOpponentBoard[attackerIndex] = null;
          }
        }
        
        newState.playerBoard = newPlayerBoard;
        newState.opponentBoard = newOpponentBoard;
        
        return newState;
      });
    }
    
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  
  // End AI turn - switch back to player
  await new Promise(resolve => setTimeout(resolve, 500));
  
  setGameState(prev => {
    const newMaxCrystal = Math.min(10, prev.playerMaxCrystal + 1);
    return {
      ...prev,
      currentPlayer: 'player',
      playerCrystal: newMaxCrystal,
      playerMaxCrystal: newMaxCrystal,
      phase: 'draw'
    };
  });
};
