import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTutorialStore, TUTORIAL_STEPS } from '../store/tutorialStore';

const TutorialOverlay = ({ onNext, onSkip, onPrev }) => {
  const { currentStep, tutorialActive } = useTutorialStore();
  
  if (!tutorialActive) return null;
  
  const step = TUTORIAL_STEPS[currentStep];
  if (!step) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 pointer-events-none"
      >
        {/* Darkened background */}
        <div className="absolute inset-0 bg-black/70" />
        
        {/* Tutorial Panel */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-32 left-1/2 transform -translate-x-1/2 max-w-lg w-full mx-4 pointer-events-auto"
        >
          <div className="glass-panel p-6 rounded-xl border-2 border-ff-accent shadow-2xl">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-ff-accent">
                Step {currentStep + 1}: {step.title}
              </h3>
              <button
                onClick={onSkip}
                className="text-gray-400 hover:text-white text-sm"
              >
                ✕ Skip
              </button>
            </div>
            
            <p className="text-gray-200 mb-6">{step.description}</p>
            
            {/* Progress Dots */}
            <div className="flex justify-center gap-2 mb-6">
              {TUTORIAL_STEPS.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentStep 
                      ? 'bg-ff-accent w-6' 
                      : idx < currentStep 
                        ? 'bg-ff-accent/50' 
                        : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            
            {/* Navigation Buttons */}
            <div className="flex justify-between gap-4">
              <button
                onClick={onPrev}
                disabled={currentStep === 0}
                className={`px-4 py-2 rounded-lg ${
                  currentStep === 0
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'glass-button text-white'
                }`}
              >
                ← Previous
              </button>
              
              <button
                onClick={onNext}
                className="glass-button px-6 py-2 bg-ff-accent text-ff-dark font-bold"
              >
                {currentStep === TUTORIAL_STEPS.length - 1 ? 'Finish' : 'Next →'}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TutorialOverlay;
