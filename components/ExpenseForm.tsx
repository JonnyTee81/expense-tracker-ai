'use client';

import { useState, useEffect } from 'react';
import { Expense, ExpenseFormData, ExpenseCategory, EXPENSE_CATEGORIES, CATEGORY_ICONS } from '@/types/expense';
import { generateId, formatDateInput } from '@/lib/utils';

interface ExpenseFormProps {
  onSubmit: (expense: Expense) => void;
  onCancel?: () => void;
  initialData?: Expense;
  isEditing?: boolean;
}

interface FormErrors {
  amount?: string;
  category?: string;
  description?: string;
  date?: string;
}

export default function ExpenseForm({
  onSubmit,
  onCancel,
  initialData,
  isEditing = false
}: ExpenseFormProps) {
  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: initialData?.amount || '',
    category: initialData?.category || 'Other',
    description: initialData?.description || '',
    date: initialData?.date || formatDateInput(new Date())
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate amount
    if (!formData.amount && formData.amount !== 0) {
      newErrors.amount = 'Amount is required';
    } else if (typeof formData.amount === 'number' && formData.amount <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    } else if (typeof formData.amount === 'number' && formData.amount > 1000000) {
      newErrors.amount = 'Amount cannot exceed $1,000,000';
    }

    // Validate category
    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    // Validate description
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length > 200) {
      newErrors.description = 'Description cannot exceed 200 characters';
    }

    // Validate date
    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      const oneYearFromNow = new Date();
      oneYearFromNow.setFullYear(today.getFullYear() + 1);
      
      if (selectedDate > oneYearFromNow) {
        newErrors.date = 'Date cannot be more than 1 year in the future';
      }
      
      const oneHundredYearsAgo = new Date();
      oneHundredYearsAgo.setFullYear(today.getFullYear() - 100);
      
      if (selectedDate < oneHundredYearsAgo) {
        newErrors.date = 'Date cannot be more than 100 years ago';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const now = new Date().toISOString();
      const expenseData: Expense = {
        id: initialData?.id || generateId(),
        amount: typeof formData.amount === 'number' ? formData.amount : parseFloat(formData.amount.toString()),
        category: formData.category,
        description: formData.description.trim(),
        date: formData.date,
        createdAt: initialData?.createdAt || now,
        updatedAt: now
      };

      onSubmit(expenseData);

      // Reset form if not editing
      if (!isEditing) {
        setFormData({
          amount: '',
          category: 'Other',
          description: '',
          date: formatDateInput(new Date())
        });
      }
    } catch (error) {
      console.error('Error submitting expense:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '') {
      setFormData(prev => ({ ...prev, amount: '' }));
    } else {
      const numValue = parseFloat(value);
      if (!isNaN(numValue)) {
        setFormData(prev => ({ ...prev, amount: numValue }));
      }
    }
    
    // Clear amount error when user starts typing
    if (errors.amount) {
      setErrors(prev => ({ ...prev, amount: undefined }));
    }
  };

  const handleInputChange = (field: keyof ExpenseFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          {isEditing ? 'Edit Expense' : 'Add New Expense'}
        </h2>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Amount Field */}
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
            Amount *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-sm">$</span>
            </div>
            <input
              type="number"
              id="amount"
              step="0.01"
              min="0"
              max="1000000"
              value={formData.amount}
              onChange={handleAmountChange}
              className={`input-primary pl-7 ${errors.amount ? 'border-red-500 focus:ring-red-500' : ''}`}
              placeholder="0.00"
            />
          </div>
          {errors.amount && <p className="mt-1 text-sm text-red-600">{errors.amount}</p>}
        </div>

        {/* Category Field */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category *
          </label>
          <select
            id="category"
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value as ExpenseCategory)}
            className={`input-primary ${errors.category ? 'border-red-500 focus:ring-red-500' : ''}`}
          >
            {EXPENSE_CATEGORIES.map(category => (
              <option key={category} value={category}>
                {CATEGORY_ICONS[category]} {category}
              </option>
            ))}
          </select>
          {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
        </div>

        {/* Description Field */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            id="description"
            rows={3}
            maxLength={200}
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            className={`input-primary ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
            placeholder="Enter a description for this expense..."
          />
          <div className="mt-1 flex justify-between">
            {errors.description && <p className="text-sm text-red-600">{errors.description}</p>}
            <p className="text-sm text-gray-500 ml-auto">
              {formData.description.length}/200 characters
            </p>
          </div>
        </div>

        {/* Date Field */}
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
            Date *
          </label>
          <input
            type="date"
            id="date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            className={`input-primary ${errors.date ? 'border-red-500 focus:ring-red-500' : ''}`}
          />
          {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
        </div>

        {/* Form Actions */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary flex-1"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {isEditing ? 'Updating...' : 'Adding...'}
              </span>
            ) : (
              isEditing ? 'Update Expense' : 'Add Expense'
            )}
          </button>
          
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary px-6"
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}