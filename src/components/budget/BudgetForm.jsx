import React, { useState } from 'react';

function BudgetForm({ categories, onBudgetAdded }) {
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  const [categoryId, setCategoryId] = useState('');
  const [amountLimit, setAmountLimit] = useState('');
  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);

  const months = [
    { value: 1, name: 'January' }, { value: 2, name: 'February' },
    { value: 3, name: 'March' }, { value: 4, name: 'April' },
    { value: 5, name: 'May' }, { value: 6, name: 'June' },
    { value: 7, name: 'July' }, { value: 8, name: 'August' },
    { value: 9, name: 'September' }, { value: 10, name: 'October' },
    { value: 11, name: 'November' }, { value: 12, name: 'December' },
  ];

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!categoryId || !amountLimit) return;

    onBudgetAdded({
      categoryId: parseInt(categoryId),
      amountLimit: parseFloat(amountLimit),
      month: parseInt(month),
      year: parseInt(year)
    });
    
    setCategoryId('');
    setAmountLimit('');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h3>Set New Budget</h3>
      <div className="form-group">
        <label htmlFor="budget-category">Category</label>
        <select id="budget-category" className="form-select" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
          <option value="">-- Select Category --</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="budget-amount">Amount Limit</label>
        <input
          id="budget-amount"
          className="form-input"
          type="number"
          value={amountLimit}
          onChange={(e) => setAmountLimit(e.target.value)}
          placeholder="e.g. 500"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="budget-month">Month</label>
        <select id="budget-month" className="form-select" value={month} onChange={(e) => setMonth(e.target.value)} required>
          {months.map(m => (
            <option key={m.value} value={m.value}>{m.name}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="budget-year">Year</label>
        <input
          id="budget-year"
          className="form-input"
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">Set Budget</button>
    </form>
  );
}

export default BudgetForm;