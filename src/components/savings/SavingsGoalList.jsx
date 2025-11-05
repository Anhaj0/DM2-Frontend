import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function SavingsGoalList({ goals, onContribute, onDelete }) {
  const [contributionAmount, setContributionAmount] = useState({});

  const handleContribute = (goalId) => {
    const amount = contributionAmount[goalId];
    if (!amount || amount <= 0) return;
    
    onContribute(goalId, parseFloat(amount));
    setContributionAmount({ ...contributionAmount, [goalId]: '' });
  };
  
  const handleAmountChange = (goalId, value) => {
    setContributionAmount({ ...contributionAmount, [goalId]: value });
  };

  const getProgress = (current, target) => {
    if (target <= 0) return 0;
    return Math.min(((current / target) * 100), 100); // Cap at 100%
  };

  return (
    <div className="savings-list">
      <h3>Current Savings Goals</h3>
      <ul className="list">
        <AnimatePresence>
          {goals.length === 0 ? (
            <motion.li layout exit={{ opacity: 0 }}>No savings goals set.</motion.li>
          ) : (
            goals.map(goal => {
              const progress = getProgress(goal.currentAmount, goal.targetAmount);
              return (
                <motion.li
                  key={goal.id}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.2 }}
                  className="list-item"
                  style={{ flexDirection: 'column', alignItems: 'stretch' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                    <div className="list-item-content">
                      <strong>{goal.name}</strong>
                      <span>${goal.currentAmount.toFixed(2)} / ${goal.targetAmount.toFixed(2)}</span>
                    </div>
                    <button 
                      onClick={() => onDelete(goal.id)} 
                      className="delete-btn"
                      title="Delete Goal"
                    >
                      &times;
                    </button>
                  </div>
                  
                  <div className="progress-bar-container">
                    <motion.div 
                      className="progress-bar"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  
                  <div className="contribute-form">
                    <input 
                      className="form-input"
                      type="number" 
                      placeholder="Amount"
                      value={contributionAmount[goal.id] || ''}
                      onChange={(e) => handleAmountChange(goal.id, e.target.value)}
                    />
                    <button onClick={() => handleContribute(goal.id)} className="btn">Add</button>
                  </div>
                </motion.li>
              );
            })
          )}
        </AnimatePresence>
      </ul>
    </div>
  );
}

export default SavingsGoalList;