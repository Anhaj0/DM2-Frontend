import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function BudgetList({ budgets, categories, onDelete }) {
  const getCategoryName = (id) => {
    const category = categories.find(c => c.id === id);
    return category ? category.name : 'Unknown';
  };

  return (
    <div className="budget-list">
      <h3>Current Budgets</h3>
      <ul className="list">
        <AnimatePresence>
          {budgets.length === 0 ? (
            <motion.li layout exit={{ opacity: 0 }}>No budgets set.</motion.li>
          ) : (
            budgets.map(budget => (
              <motion.li
                key={budget.id}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.2 }}
                className="list-item"
              >
                <div className="list-item-content">
                  <strong>${budget.amountLimit}</strong>
                  <span>{getCategoryName(budget.categoryId)} ({budget.month}/{budget.year})</span>
                </div>
                <button 
                  onClick={() => onDelete(budget.id)} 
                  className="delete-btn"
                  title="Delete Budget"
                >
                  &times;
                </button>
              </motion.li>
            ))
          )}
        </AnimatePresence>
      </ul>
    </div>
  );
}

export default BudgetList;