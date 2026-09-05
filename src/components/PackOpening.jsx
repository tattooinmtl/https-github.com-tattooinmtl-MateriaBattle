import React from 'react';
import { useNavigate } from 'react-router-dom';

const PackOpening = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-ff-dark via-ff-primary to-ff-secondary flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">Pack Opening</h1>
        <p className="mb-8">Coming soon with enhanced animations!</p>
        <button 
          onClick={() => navigate('/store')}
          className="glass-button px-6 py-3 rounded-lg"
        >
          Back to Store
        </button>
      </div>
    </div>
  );
};

export default PackOpening;
