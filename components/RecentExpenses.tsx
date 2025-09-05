'use client';

import { Expense, CATEGORY_ICONS, CATEGORY_COLORS } from '@/types/expense';
import { formatCurrency, formatDate } from '@/lib/utils';

interface RecentExpensesProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  maxItems?: number;
}

export default function RecentExpenses({ 
  expenses, 
  onDelete, 
  maxItems = 5 
}: RecentExpensesProps) {
  const sortedExpenses = expenses
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, maxItems);

  const handleDeleteConfirm = (id: string, description: string) => {
    if (window.confirm(`Are you sure you want to delete "${description}"?`)) {
      onDelete(id);
    }
  };

  if (sortedExpenses.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <p className="text-gray-500 text-sm">No expenses yet</p>
        <p className="text-gray-400 text-xs mt-1">Add your first expense to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedExpenses.map((expense) => (
        <div
          key={expense.id}
          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0"
              style={{ backgroundColor: CATEGORY_COLORS[expense.category] }}
            >
              {CATEGORY_ICONS[expense.category]}
            </div>
            
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-900 truncate">
                {expense.description}
              </p>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span>{expense.category}</span>
                <span>•</span>
                <span>{formatDate(expense.date)}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-3">
            <span className="text-sm font-semibold text-gray-900">
              {formatCurrency(expense.amount)}
            </span>
            <button
              onClick={() => handleDeleteConfirm(expense.id, expense.description)}
              className="p-1 text-gray-400 hover:text-red-600 rounded transition-colors"
              title="Delete expense"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      ))}
      
      {expenses.length > maxItems && (
        <div className="text-center pt-2">
          <a
            href="/expenses"
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            View all {expenses.length} expenses →
          </a>
        </div>
      )}
    </div>
  );
}