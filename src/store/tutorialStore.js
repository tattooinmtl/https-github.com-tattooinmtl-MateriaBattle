import { create } from 'zustand';

// Tutorial steps for new players
export const TUTORIAL_STEPS = [
  {
    id: 1,
    title: "Welcome to MateriaBattle!",
    description: "Learn the basics of card combat in this Final Fantasy-inspired strategy game.",
    highlight: null,
    action: null
  },
  {
    id: 2,
    title: "Your Health",
    description: "This is your health. When it reaches 0, you lose the match. Protect it!",
    highlight: "player-health",
    action: null
  },
  {
    id: 3,
    title: "Crystal Mana",
    description: "Crystals are your mana resource. Each turn you gain more crystals to play stronger cards.",
    highlight: "player-mana",
    action: null
  },
  {
    id: 4,
    title: "Your Hand",
    description: "Cards in your hand can be played onto the board. Click a card to select it, then click an empty slot on the board to play it.",
    highlight: "player-hand",
    action: "select-card"
  },
  {
    id: 5,
    title: "The Board",
    description: "Play your creatures onto the board. They can attack the opponent or their creatures once per turn (except the turn they're played).",
    highlight: "player-board",
    action: null
  },
  {
    id: 6,
    title: "Attacking",
    description: "Click your creature, then click an enemy creature to attack it, or click the opponent's health to attack directly if no creatures block.",
    highlight: "opponent-board",
    action: "attack-demo"
  },
  {
    id: 7,
    title: "End Your Turn",
    description: "When you're done playing cards and attacking, click 'End Turn' to let your opponent take their turn.",
    highlight: "end-turn-button",
    action: null
  },
  {
    id: 8,
    title: "Victory!",
    description: "Reduce your opponent's health to 0 to win! You'll earn crystals based on the outcome.",
    highlight: null,
    action: null
  }
];

export const useTutorialStore = create((set, get) => ({
  tutorialEnabled: true,
  currentStep: 0,
  tutorialActive: false,
  completedSteps: [],
  
  // Initialize tutorial
  startTutorial: () => {
    const state = get();
    if (state.tutorialEnabled && state.completedSteps.length === 0) {
      set({ tutorialActive: true, currentStep: 0 });
    }
  },
  
  // Go to next step
  nextStep: () => {
    const state = get();
    const currentStep = state.currentStep;
    
    // Mark current step as completed
    const newCompleted = [...state.completedSteps, currentStep];
    
    if (currentStep < TUTORIAL_STEPS.length - 1) {
      set({ 
        currentStep: currentStep + 1,
        completedSteps: newCompleted
      });
    } else {
      // Tutorial complete
      set({ 
        tutorialActive: false,
        currentStep: 0,
        completedSteps: newCompleted
      });
    }
  },
  
  // Go to previous step
  prevStep: () => {
    const state = get();
    if (state.currentStep > 0) {
      set({ currentStep: state.currentStep - 1 });
    }
  },
  
  // Skip tutorial
  skipTutorial: () => {
    set({ tutorialActive: false, currentStep: 0 });
  },
  
  // Toggle tutorial setting
  toggleTutorial: (enabled) => {
    set({ tutorialEnabled: enabled });
    if (!enabled) {
      set({ tutorialActive: false, currentStep: 0 });
    }
  },
  
  // Reset tutorial progress
  resetTutorial: () => {
    set({ 
      tutorialActive: false,
      currentStep: 0,
      completedSteps: []
    });
  },
  
  // Check if should show hint for element
  shouldShowHint: (elementId) => {
    const state = get();
    return state.tutorialEnabled && state.tutorialActive && !state.completedSteps.includes(elementId);
  }
}));
