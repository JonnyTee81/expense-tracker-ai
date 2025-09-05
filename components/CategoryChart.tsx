'use client';

import { useMemo } from 'react';
import { Expense, CATEGORY_COLORS, CATEGORY_ICONS } from '@/types/expense';
import { formatCurrency, calculateExpenseSummary } from '@/lib/utils';

interface CategoryChartProps {
  expenses: Expense[];
}

export default function CategoryChart({ expenses }: CategoryChartProps) {
  const summary = useMemo(() => calculateExpenseSummary(expenses), [expenses]);
  
  const categoryData = useMemo(() => {
    const data = Object.entries(summary.categorySummary)
      .filter(([_, amount]) => amount > 0)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: (amount / summary.totalExpenses) * 100,
        color: CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS],
        icon: CATEGORY_ICONS[category as keyof typeof CATEGORY_ICONS]
      }))
      .sort((a, b) => b.amount - a.amount);
    
    return data;
  }, [summary]);

  if (categoryData.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No expense data to display</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Chart Bars */}
      <div className="space-y-3">
        {categoryData.map((item, index) => (
          <div key={item.category} className="flex items-center space-x-3">
            <div className="flex items-center min-w-0 flex-1">
              <span className="text-lg mr-2">{item.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-700 truncate">
                    {item.category}
                  </span>
                  <span className="text-sm text-gray-600 ml-2">
                    {item.percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color
                    }}
                  />
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  {formatCurrency(item.amount)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pie Chart Representation */}
      <div className="mt-6">
        <div className="flex justify-center">
          <div className="relative w-48 h-48">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {categoryData.map((item, index) => {
                const prevPercentages = categoryData
                  .slice(0, index)
                  .reduce((sum, prev) => sum + prev.percentage, 0);
                
                const circumference = 2 * Math.PI * 45; // radius = 45
                const strokeLength = (item.percentage / 100) * circumference;
                const strokeOffset = circumference - strokeLength;
                const rotation = (prevPercentages / 100) * 360;
                
                return (
                  <circle
                    key={item.category}
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke={item.color}
                    strokeWidth="10"
                    strokeDasharray={`${strokeLength} ${circumference}`}
                    strokeDashoffset={strokeOffset}
                    style={{
                      transformOrigin: '50% 50%',
                      transform: `rotate(${rotation}deg)`
                    }}
                    className="transition-all duration-300"
                  />
                );
              })}
            </svg>
            
            {/* Center text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">
                  {formatCurrency(summary.totalExpenses)}
                </div>
                <div className="text-xs text-gray-600">Total</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {categoryData.map((item) => (
            <div key={item.category} className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-700 truncate">
                {item.icon} {item.category}
              </span>
              <span className="text-sm text-gray-600 ml-auto">
                {formatCurrency(item.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}