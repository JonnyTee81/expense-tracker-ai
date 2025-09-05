'use client';

import { useState, useEffect } from 'react';
import { Expense } from '@/types/expense';
import { ExpenseStorage } from '@/lib/storage';
import { exportToCSV, downloadFile } from '@/lib/utils';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';

export default function ExpenseManager() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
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

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setShowAddForm(false);
  };

  const handleUpdateExpense = (updatedExpense: Expense) => {
    const updatedExpenses = ExpenseStorage.updateExpense(updatedExpense);
    setExpenses(updatedExpenses);
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id: string) => {
    const updatedExpenses = ExpenseStorage.deleteExpense(id);
    setExpenses(updatedExpenses);
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const handleExportCSV = () => {
    if (expenses.length === 0) {
      alert('No expenses to export');
      return;
    }

    try {
      const csvContent = exportToCSV(expenses);
      const timestamp = new Date().toISOString().split('T')[0];
      downloadFile(csvContent, `expenses-${timestamp}.csv`, 'text/csv');
    } catch (error) {
      console.error('Error exporting CSV:', error);
      alert('Failed to export CSV file');
    }
  };

  const handleExportJSON = () => {
    if (expenses.length === 0) {
      alert('No expenses to export');
      return;
    }

    try {
      const jsonContent = ExpenseStorage.exportToJSON();
      const timestamp = new Date().toISOString().split('T')[0];
      downloadFile(jsonContent, `expenses-${timestamp}.json`, 'application/json');
    } catch (error) {
      console.error('Error exporting JSON:', error);
      alert('Failed to export JSON file');
    }
  };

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
          <h1 className="text-2xl font-bold text-gray-900">Manage Expenses</h1>
          <p className="text-gray-600 mt-1">
            {expenses.length} expense{expenses.length !== 1 ? 's' : ''} total
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Export Buttons */}
          {expenses.length > 0 && (
            <div className="flex gap-2">
              <button
                onClick={handleExportCSV}
                className="btn-secondary inline-flex items-center text-sm"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export CSV
              </button>
              <button
                onClick={handleExportJSON}
                className="btn-secondary inline-flex items-center text-sm"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                </svg>
                Export JSON
              </button>
            </div>
          )}
          
          {/* Add Expense Button */}
          <button
            onClick={() => {
              setShowAddForm(!showAddForm);
              setEditingExpense(null);
            }}
            className="btn-primary inline-flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {showAddForm ? 'Cancel' : 'Add Expense'}
          </button>
        </div>
      </div>

      {/* Add Expense Form */}
      {showAddForm && !editingExpense && (
        <ExpenseForm
          onSubmit={handleAddExpense}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {/* Edit Expense Form */}
      {editingExpense && (
        <ExpenseForm
          onSubmit={handleUpdateExpense}
          onCancel={handleCancelEdit}
          initialData={editingExpense}
          isEditing={true}
        />
      )}

      {/* Quick Actions */}
      {expenses.length > 0 && (
        <div className="card bg-blue-50 border-blue-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-medium text-blue-900">Quick Actions</h3>
              <p className="text-sm text-blue-700 mt-1">
                Manage your expense data with these tools
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to clear all expenses? This action cannot be undone.')) {
                    ExpenseStorage.clearAllExpenses();
                    setExpenses([]);
                  }
                }}
                className="btn-danger text-sm inline-flex items-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear All Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Expense List */}
      <ExpenseList
        expenses={expenses}
        onEdit={handleEditExpense}
        onDelete={handleDeleteExpense}
      />

      {/* Empty State */}
      {expenses.length === 0 && (
        <div className="card text-center py-16">
          <div className="mx-auto w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            No expenses yet
          </h3>
          <p className="text-gray-600 mb-8 max-w-sm mx-auto">
            Start tracking your spending by adding your first expense. You can categorize expenses, add descriptions, and track spending over time.
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary inline-flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Your First Expense
          </button>
        </div>
      )}
    </div>
  );
}