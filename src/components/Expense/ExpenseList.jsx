import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function ExpenseList({ expenses, categories, onDelete }) {
  const getCategoryName = (id) => {
    const category = categories.find(c => c.id === id);
    return category ? category.name : 'N/A';
  };

  // Sort expenses by date, newest first
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.expenseDate) - new Date(a.expenseDate));

  return (
    <div className="expense-list">
      <h3>Expenses List</h3>
      <ul className="list">
        <AnimatePresence>
          {sortedExpenses.length === 0 ? (
            <motion.li layout exit={{ opacity: 0 }}>No expenses added yet.</motion.li>
          ) : (
            sortedExpenses.map(expense => (
              <motion.li
                key={expense.id}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.2 }}
                className="list-item"
              >
                <div className="list-item-content">
                  <strong>${expense.amount.toFixed(2)} - {expense.description}</strong>
                  <span>{getCategoryName(expense.categoryId)} on {expense.expenseDate}</span>
                </div>
                <button 
                  onClick={() => onDelete(expense.id)} 
                  className="delete-btn"
                  title="Delete Expense"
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

export default ExpenseList;