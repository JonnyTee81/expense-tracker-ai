import { Expense, ExpenseCategory, ExpenseSummary, EXPENSE_CATEGORIES } from '@/types/expense';

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
}

export function formatDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateExpenseSummary(expenses: Expense[]): ExpenseSummary {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const monthlyExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
  });
  
  const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const categorySummary: Record<ExpenseCategory, number> = {} as Record<ExpenseCategory, number>;
  EXPENSE_CATEGORIES.forEach(category => {
    categorySummary[category] = 0;
  });
  
  expenses.forEach(expense => {
    categorySummary[expense.category] += expense.amount;
  });
  
  const topCategory = Object.entries(categorySummary).reduce(
    (max, [category, amount]) => (amount > max.amount ? { category: category as ExpenseCategory, amount } : max),
    { category: null as ExpenseCategory | null, amount: 0 }
  ).category;
  
  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;
  
  return {
    totalExpenses,
    monthlyTotal,
    categorySummary,
    topCategory,
    averageExpense,
    expenseCount: expenses.length,
  };
}

export function filterExpenses(
  expenses: Expense[],
  filters: {
    category?: ExpenseCategory | 'all';
    dateRange?: { start: string; end: string };
    searchQuery?: string;
  }
): Expense[] {
  let filtered = [...expenses];
  
  // Filter by category
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(expense => expense.category === filters.category);
  }
  
  // Filter by date range
  if (filters.dateRange) {
    const startDate = new Date(filters.dateRange.start);
    const endDate = new Date(filters.dateRange.end);
    filtered = filtered.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate >= startDate && expenseDate <= endDate;
    });
  }
  
  // Filter by search query
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(expense =>
      expense.description.toLowerCase().includes(query) ||
      expense.category.toLowerCase().includes(query)
    );
  }
  
  return filtered;
}

export function sortExpensesByDate(expenses: Expense[], direction: 'asc' | 'desc' = 'desc'): Expense[] {
  return [...expenses].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return direction === 'desc' ? dateB - dateA : dateA - dateB;
  });
}

export function exportToCSV(expenses: Expense[]): string {
  const headers = ['Date', 'Amount', 'Category', 'Description'];
  const rows = expenses.map(expense => [
    expense.date,
    expense.amount.toString(),
    expense.category,
    expense.description.replace(/,/g, ';') // Replace commas to avoid CSV issues
  ]);
  
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');
  
  return csvContent;
}

export function downloadFile(content: string, filename: string, contentType: string): void {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
}

export function getDateRangeOptions() {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const last30Days = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  
  return [
    {
      label: 'All Time',
      value: 'all',
      start: new Date(0),
      end: now
    },
    {
      label: 'Last 7 Days',
      value: 'last7days',
      start: last7Days,
      end: now
    },
    {
      label: 'Last 30 Days',
      value: 'last30days',
      start: last30Days,
      end: now
    },
    {
      label: 'This Month',
      value: 'thismonth',
      start: startOfMonth,
      end: now
    },
    {
      label: 'Last Month',
      value: 'lastmonth',
      start: startOfLastMonth,
      end: endOfLastMonth
    },
    {
      label: 'This Year',
      value: 'thisyear',
      start: startOfYear,
      end: now
    }
  ];
}