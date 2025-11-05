import React, { useState, useEffect } from 'react';

function ExpenseForm({ categories, onExpenseAdded }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [expenseDate, setExpenseDate] = useState(new Date().toISOString().split('T')[0]);

  // Auto-select first category if list changes
  useEffect(() => {
    if (!categoryId && categories.length > 0) {
      setCategoryId(categories[0].id);
    }
  }, [categories, categoryId]);

  const handleSubmit = (event) => {
    event.preventDefault(); 
    if (!categoryId) {
      alert("Please select a category.");
      return;
    }

    onExpenseAdded({
      description: description,
      amount: parseFloat(amount),
      categoryId: parseInt(categoryId),
      userId: 1, 
      expenseDate: expenseDate
    });
    
    setDescription('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-group">
        <label htmlFor="exp-category">Category</label>
        <select id="exp-category" className="form-select" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
          <option value="">-- Select Category --</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      
      <div className="form-group">
        <label htmlFor="exp-description">Description</label>
        <input
          id="exp-description"
          className="form-input"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Coffee"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="exp-amount">Amount</label>
        <input
          id="exp-amount"
          className="form-input"
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="e.g. 4.50"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="exp-date">Date</label>
        <input
          id="exp-date"
          className="form-input"
          type="date"
          value={expenseDate}
          onChange={(e) => setExpenseDate(e.target.value)}
          required
        />
      </div>
      
      <button type="submit" className="btn btn-primary">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;