import React, { useState } from 'react';

function SavingsGoalForm({ onGoalAdded }) {
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name || !targetAmount) return;

    onGoalAdded({
      name: name,
      targetAmount: parseFloat(targetAmount),
      ...(targetDate && { targetDate: targetDate })
    });
    
    setName('');
    setTargetAmount('');
    setTargetDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h3>Set New Savings Goal</h3>
      <div className="form-group">
        <label htmlFor="goal-name">Goal Name</label>
        <input
          id="goal-name"
          className="form-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. New Phone"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="goal-target">Target Amount</label>
        <input
          id="goal-target"
          className="form-input"
          type="number"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
          placeholder="e.g. 1000"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="goal-date">Target Date (Optional)</label>
        <input
          id="goal-date"
          className="form-input"
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">Set Goal</button>
    </form>
  );
}

export default SavingsGoalForm;