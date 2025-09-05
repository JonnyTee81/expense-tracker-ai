import { Expense } from '@/types/expense';

const STORAGE_KEY = 'expense-tracker-data';

export class ExpenseStorage {
  static getExpenses(): Expense[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to load expenses from localStorage:', error);
      return [];
    }
  }

  static saveExpenses(expenses: Expense[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Failed to save expenses to localStorage:', error);
    }
  }

  static addExpense(expense: Expense): Expense[] {
    const expenses = this.getExpenses();
    const updatedExpenses = [...expenses, expense];
    this.saveExpenses(updatedExpenses);
    return updatedExpenses;
  }

  static updateExpense(updatedExpense: Expense): Expense[] {
    const expenses = this.getExpenses();
    const updatedExpenses = expenses.map(expense => 
      expense.id === updatedExpense.id ? updatedExpense : expense
    );
    this.saveExpenses(updatedExpenses);
    return updatedExpenses;
  }

  static deleteExpense(id: string): Expense[] {
    const expenses = this.getExpenses();
    const updatedExpenses = expenses.filter(expense => expense.id !== id);
    this.saveExpenses(updatedExpenses);
    return updatedExpenses;
  }

  static getExpenseById(id: string): Expense | null {
    const expenses = this.getExpenses();
    return expenses.find(expense => expense.id === id) || null;
  }

  static clearAllExpenses(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  }

  static exportToJSON(): string {
    const expenses = this.getExpenses();
    return JSON.stringify(expenses, null, 2);
  }

  static importFromJSON(jsonData: string): Expense[] {
    try {
      const expenses = JSON.parse(jsonData) as Expense[];
      
      // Validate the data structure
      if (!Array.isArray(expenses)) {
        throw new Error('Invalid data format: expected array');
      }
      
      // Basic validation for each expense
      expenses.forEach((expense, index) => {
        if (!expense.id || !expense.amount || !expense.category || !expense.date) {
          throw new Error(`Invalid expense at index ${index}: missing required fields`);
        }
      });
      
      this.saveExpenses(expenses);
      return expenses;
    } catch (error) {
      console.error('Failed to import expenses:', error);
      throw error;
    }
  }
}