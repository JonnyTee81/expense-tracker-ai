'use client';

import { useState, useEffect } from 'react';
import { Expense } from '@/types/expense';
import { ExpenseStorage } from '@/lib/storage';
import { calculateExpenseSummary } from '@/lib/utils';
import ExpenseForm from './ExpenseForm';
import SummaryCards from './SummaryCards';
import CategoryChart from './CategoryChart';
import RecentExpenses from './RecentExpenses';

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load expenses from localStorage on component mount
    const loadedExpenses = ExpenseStorage.getExpenses();
    setExpenses(loadedExpenses);
    setIsLoading(false);
  }, []);

  const handleAddExpense = (newExpense: Expense) => {
    const updatedExpenses = ExpenseStorage.addExpense(newExpense);
    setExpenses(updatedExpenses);
    setShowAddForm(false);
  };

  const handleDeleteExpense = (id: string) => {
    const updatedExpenses = ExpenseStorage.deleteExpense(id);
    setExpenses(updatedExpenses);
  };

  const summary = calculateExpenseSummary(expenses);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Track and manage your expenses</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary inline-flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {showAddForm ? 'Cancel' : 'Add Expense'}
        </button>
      </div>

      {/* Add Expense Form */}
      {showAddForm && (
        <ExpenseForm
          onSubmit={handleAddExpense}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {/* Summary Cards */}
      <SummaryCards summary={summary} />

      {/* Charts and Recent Expenses Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Breakdown Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Spending by Category
          </h3>
          {expenses.length > 0 ? (
            <CategoryChart expenses={expenses} />
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500">
              <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <p className="text-center">Add some expenses to see your spending breakdown</p>
            </div>
          )}
        </div>

        {/* Recent Expenses */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Expenses
          </h3>
          <RecentExpenses
            expenses={expenses.slice(0, 5)}
            onDelete={handleDeleteExpense}
          />
        </div>
      </div>

      {/* Quick Stats */}
      {expenses.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Stats
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">
                ${Math.round(summary.averageExpense)}
              </div>
              <div className="text-sm text-gray-600">Average Expense</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {summary.topCategory || 'N/A'}
              </div>
              <div className="text-sm text-gray-600">Top Category</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {expenses.filter(e => {
                  const date = new Date(e.date);
                  const today = new Date();
                  return date.toDateString() === today.toDateString();
                }).length}
              </div>
              <div className="text-sm text-gray-600">Today&apos;s Expenses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {expenses.filter(e => {
                  const date = new Date(e.date);
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return date >= weekAgo;
                }).length}
              </div>
              <div className="text-sm text-gray-600">This Week</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}