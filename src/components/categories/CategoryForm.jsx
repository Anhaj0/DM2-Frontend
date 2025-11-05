import React, { useState } from 'react';

function CategoryForm({ onCategoryAdded }) {
  const [name, setName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name) return;
    onCategoryAdded({ name: name });
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-group">
        <label htmlFor="category-name">New Category Name</label>
        <input
          id="category-name"
          className="form-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Groceries"
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">Add Category</button>
    </form>
  );
}

export default CategoryForm;