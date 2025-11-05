import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function CategoryList({ categories, onDelete }) {
  return (
    <div className="category-list">
      <h3>Categories</h3>
      <ul className="list">
        <AnimatePresence>
          {categories.length === 0 ? (
            <motion.li layout exit={{ opacity: 0 }}>No categories yet.</motion.li>
          ) : (
            categories.map(category => (
              <motion.li
                key={category.id}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.2 }}
                className="list-item"
              >
                <span className="list-item-content">
                  <strong>{category.name}</strong>
                </span>
                <button 
                  onClick={() => onDelete(category.id)} 
                  className="delete-btn"
                  title="Delete Category"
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

export default CategoryList;