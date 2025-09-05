# 💰 Expense Tracker

A modern, professional expense tracking application built with Next.js 14, TypeScript, and Tailwind CSS. Track your personal finances with an intuitive interface, powerful filtering, and comprehensive analytics.

![Expense Tracker](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-blue?style=flat-square&logo=tailwindcss)

## ✨ Features

### 📊 Dashboard
- **Summary Cards**: Total expenses, monthly spending, top category, and expense count
- **Category Analytics**: Visual breakdown with pie chart and spending percentages
- **Recent Expenses**: Quick view of your latest transactions
- **Quick Stats**: Average expense, today's spending, and weekly totals

### 💸 Expense Management
- **Add Expenses**: Simple form with validation for amount, category, description, and date
- **Edit & Delete**: Full CRUD operations with confirmation dialogs
- **Smart Validation**: Form validation with helpful error messages
- **Category System**: Pre-defined categories (Food, Transportation, Entertainment, Shopping, Bills, Other)

### 🔍 Advanced Filtering
- **Search**: Find expenses by description or category
- **Category Filter**: Filter by specific spending categories
- **Date Range**: Filter by predefined ranges (Last 7 days, This month, etc.)
- **Sorting**: Sort by date (newest/oldest first)

### 📱 Mobile-First Design
- **Responsive Layout**: Optimized for desktop, tablet, and mobile
- **Mobile Navigation**: Collapsible menu for smaller screens
- **Touch-Friendly**: Large tap targets and smooth interactions
- **Adaptive Tables**: Mobile-optimized expense lists

### 📤 Export & Data Management
- **CSV Export**: Download expenses in CSV format
- **JSON Export**: Full data backup in JSON format
- **Data Validation**: Robust error handling and data integrity
- **Clear Data**: Option to reset all expenses

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd expense-tracker-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
expense-tracker-ai/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles and Tailwind setup
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Dashboard page
│   └── expenses/
│       └── page.tsx       # Expenses management page
├── components/            # React components
│   ├── CategoryChart.tsx  # Pie chart visualization
│   ├── Dashboard.tsx      # Main dashboard component
│   ├── ExpenseForm.tsx    # Add/edit expense form
│   ├── ExpenseList.tsx    # Expense list with filtering
│   ├── ExpenseManager.tsx # Expense management container
│   ├── Layout.tsx         # App layout with navigation
│   ├── RecentExpenses.tsx # Recent expenses widget
│   └── SummaryCards.tsx   # Dashboard summary cards
├── lib/                   # Utility functions
│   ├── storage.ts         # localStorage operations
│   └── utils.ts           # Helper functions and calculations
├── types/                 # TypeScript type definitions
│   └── expense.ts         # Expense-related types
└── ...config files
```

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for modern design
- **Storage**: Browser localStorage (demo purposes)
- **State Management**: React hooks (useState, useEffect, useMemo)
- **Build Tools**: Next.js built-in tooling
- **Linting**: ESLint with Next.js config

## 💾 Data Storage

The application uses **localStorage** for data persistence:
- **Local Storage**: Data persists between browser sessions
- **JSON Format**: Expenses stored as JSON arrays
- **Error Handling**: Graceful degradation if localStorage is unavailable
- **Data Validation**: Schema validation for imported/exported data

### Storage Limitations
- Data is browser-specific (doesn't sync across devices)
- ~5-10MB storage limit per domain
- Can be cleared by user or browser settings

## 🎨 Design System

### Colors
- **Primary**: Blue tones for actions and highlights
- **Categories**: Unique colors for each expense category
- **Status**: Green (success), Red (danger), Gray (neutral)

### Components
- **Cards**: Consistent card design with shadows and borders
- **Buttons**: Primary, secondary, and danger button variants
- **Forms**: Standardized input styling with validation states
- **Tables**: Responsive table design with hover states

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (single column, mobile navigation)
- **Tablet**: 768px - 1024px (two column layouts)
- **Desktop**: > 1024px (full multi-column layouts)

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check
```

## 🌟 Key Features Detail

### Form Validation
- Real-time validation with helpful error messages
- Amount validation (required, positive, reasonable limits)
- Description length limits and requirements
- Date validation (reasonable date ranges)

### Analytics
- Monthly vs. total spending comparison
- Category-wise spending breakdown
- Average expense calculations
- Time-based filtering and analysis

### User Experience
- Smooth transitions and hover effects
- Loading states for better perceived performance
- Confirmation dialogs for destructive actions
- Keyboard navigation support
- Screen reader friendly

## 🚀 Future Enhancements

Some ideas for extending the application:
- Database integration (PostgreSQL, MongoDB)
- User authentication and multi-user support
- Receipt photo uploads
- Budget setting and tracking
- Recurring expense management
- Advanced analytics and reports
- PWA capabilities for offline use
- Data synchronization across devices

## 📄 License

This project is for demonstration purposes. Feel free to use it as a starting point for your own expense tracking application.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**