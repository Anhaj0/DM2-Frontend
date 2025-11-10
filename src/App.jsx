import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Import all components
import ExpenseList from './components/Expense/ExpenseList';
import ExpenseForm from './components/Expense/ExpenseForm';
import CategoryList from './components/categories/CategoryList';
import CategoryForm from './components/categories/CategoryForm';
import BudgetList from './components/budget/BudgetList';
import BudgetForm from './components/budget/BudgetForm';
import SavingsGoalList from './components/savings/SavingsGoalList';
import SavingsGoalForm from './components/savings/SavingsGoalForm';
import CategoryReport from './components/reports/CategoryReport';
import BudgetReport from './components/reports/BudgetReport';
import MonthlyReport from './components/reports/MonthlyReport';
import SavingsProgressReport from './components/reports/SavingsProgressReport';
import SavingsForecastReport from './components/reports/SavingsForecastReport';
import logo from './assets/logo.png';

const API_BASE_URL = 'http://localhost:8080/api';

function App() {
  // All our application state
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [savingsGoals, setSavingsGoals] = useState([]);
  const [error, setError] = useState(''); // For error messages

  // 1. Fetch data on load
  useEffect(() => {
    fetchExpenses();
    fetchCategories();
    fetchBudgets();
    fetchSavingsGoals();
  }, []);

  // --- API Functions ---
  const apiCall = (method, url, data) => {
    return axios[method](`${API_BASE_URL}${url}`, data)
      .catch(err => {
        console.error(`API Error: ${method} ${url}`, err);
        setError(err.response?.data?.message || 'An error occurred. Please try again.');
        throw err; // Re-throw to stop promise chain
      });
  };

  // --- Expenses ---
  const fetchExpenses = () => apiCall('get', '/expenses').then(res => setExpenses(res.data));
  const addExpense = (newExpense) => apiCall('post', '/expenses', newExpense).then(res => setExpenses([...expenses, res.data]));
  const deleteExpense = (id) => apiCall('delete', `/expenses/${id}`).then(() => setExpenses(expenses.filter(e => e.id !== id)));

  // --- Categories ---
  const fetchCategories = () => apiCall('get', '/categories').then(res => setCategories(res.data));
  const addCategory = (newCategory) => apiCall('post', '/categories', newCategory).then(res => setCategories([...categories, res.data]));
  const deleteCategory = (id) => apiCall('delete', `/categories/${id}`).then(() => setCategories(categories.filter(c => c.id !== id)));

  // --- Budgets ---
  const fetchBudgets = () => apiCall('get', '/budgets').then(res => setBudgets(res.data));
  const addBudget = (newBudget) => apiCall('post', '/budgets', newBudget).then(res => setBudgets([...budgets, res.data]));
  const deleteBudget = (id) => apiCall('delete', `/budgets/${id}`).then(() => setBudgets(budgets.filter(b => b.id !== id)));

  // --- Savings Goals ---
  const fetchSavingsGoals = () => apiCall('get', '/savings').then(res => setSavingsGoals(res.data));
  // THE FIX IS HERE (added quotes around '/savings')
  const addSavingsGoal = (newGoal) => apiCall('post', '/savings', newGoal).then(res => setSavingsGoals([...savingsGoals, res.data]));
  const deleteSavingsGoal = (id) => apiCall('delete', `/savings/${id}`).then(() => setSavingsGoals(savingsGoals.filter(s => s.id !== id)));
  const addContribution = (goalId, amount) => {
    apiCall('post', `/savings/${goalId}/contribute`, { amount: amount })
      .then(res => {
        // We must re-fetch all goals to get the updated contribution list
        fetchSavingsGoals();
      });
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} alt="Finance Tracker Logo" className="App-logo" />
        <h1>Finance Tracker</h1>
      </header>
      
      {/* Global Error Message */}
      {error && <div className="card" style={{backgroundColor: 'var(--color-danger)'}}>{error}</div>}

      <main>
        <div className="layout-container">
          
          <section className="main-content">
            <div className="card">
              <h2>Add New Expense</h2>
              <ExpenseForm categories={categories} onExpenseAdded={addExpense} />
            </div>

            {/* All Reports */}
            <SavingsForecastReport goals={savingsGoals} />
            <SavingsProgressReport goals={savingsGoals} /> 
            <BudgetReport expenses={expenses} budgets={budgets} />
            <CategoryReport expenses={expenses} />
            <MonthlyReport expenses={expenses} />

            <div className="card">
              <h2>Expenses List</h2>
              <ExpenseList expenses={expenses} categories={categories} onDelete={deleteExpense} />
            </div>
            
          </section>

          <aside className="sidebar">
            <div className="card">
              <h2>Manage Savings Goals</h2>
              <SavingsGoalForm onGoalAdded={addSavingsGoal} />
              <SavingsGoalList goals={savingsGoals} onContribute={addContribution} onDelete={deleteSavingsGoal} />
            </div>

            <div className="card">
              <h2>Manage Budgets</h2>
              <BudgetForm categories={categories} onBudgetAdded={addBudget} />
              <BudgetList budgets={budgets} categories={categories} onDelete={deleteBudget} />
            </div>

            <div className="card">
              <h2>Manage Categories</h2>
              <CategoryForm onCategoryAdded={addCategory} />
              <CategoryList categories={categories} onDelete={deleteCategory} />
            </div>
          </aside>
          
        </div>
      </main>
    </div>
  );
}

export default App;