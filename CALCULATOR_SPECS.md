# Calculator Suite - Comprehensive Specifications

This document defines the data models, business logic, validation rules, and calculation formulas for all calculators in the Tip Tracker app.

---

## 1. Work Hours Calculator

### Purpose
Calculate total hours worked in a shift, including break time handling.

### Data Model
```typescript
interface WorkShift {
  id: string;
  clockIn: Date;           // Start time
  clockOut: Date;          // End time
  breakMinutes: number;    // Total break time in minutes
  isPaidBreak: boolean;    // Whether breaks are paid
  date: string;            // YYYY-MM-DD
  totalHours: number;      // Calculated field
  paidHours: number;       // Calculated field (excludes unpaid breaks)
}
```

### Business Logic

**Calculate Total Hours:**
```
totalMinutes = (clockOut - clockIn) in minutes
totalHours = totalMinutes / 60
```

**Calculate Paid Hours:**
```
if (isPaidBreak) {
  paidHours = totalHours
} else {
  paidMinutes = totalMinutes - breakMinutes
  paidHours = paidMinutes / 60
}
```

### Validation Rules
- `clockOut` must be after `clockIn`
- `breakMinutes` must be >= 0 and <= total shift minutes
- Maximum shift length: 24 hours
- Minimum shift length: 0.1 hours (6 minutes)

### Edge Cases
1. **Overnight shifts**: If clockOut < clockIn, add 24 hours to clockOut
2. **No break**: breakMinutes = 0 is valid
3. **Break longer than shift**: Invalid, show error
4. **Same clock in/out time**: totalHours = 0

### UI Components
- Time picker for clock in/out
- Number input for break minutes
- Toggle for paid/unpaid breaks
- Real-time calculation display
- Save shift button

---

## 2. Hourly Wage Calculator

### Purpose
Calculate hourly wage based on total earnings and hours worked.

### Data Model
```typescript
interface WageCalculation {
  totalEarnings: number;   // Total money earned
  totalHours: number;      // Total hours worked
  hourlyWage: number;      // Calculated: earnings / hours
  period: 'shift' | 'day' | 'week' | 'month';
}
```

### Business Logic

**Calculate Hourly Wage:**
```
if (totalHours > 0) {
  hourlyWage = totalEarnings / totalHours
} else {
  hourlyWage = 0
}
```

**Round to 2 decimal places:**
```
hourlyWage = Math.round(hourlyWage * 100) / 100
```

### Validation Rules
- `totalEarnings` must be >= 0
- `totalHours` must be > 0 (cannot divide by zero)
- Maximum reasonable wage: $999.99/hour (validation warning)
- Minimum wage check: Compare against federal/state minimum wage

### Edge Cases
1. **Zero hours**: Show "Cannot calculate" message
2. **Very low wage**: Warning if < minimum wage
3. **Very high wage**: Confirmation if > $100/hour
4. **Negative earnings**: Invalid input

### UI Components
- Currency input for total earnings
- Number input for total hours
- Period selector (shift/day/week/month)
- Large display of calculated hourly wage
- Comparison with minimum wage indicator

---

## 3. Overtime Calculator

### Purpose
Calculate regular and overtime pay based on hours worked and hourly rate.

### Data Model
```typescript
interface OvertimeCalculation {
  hourlyRate: number;           // Base hourly rate
  regularHours: number;         // Hours at regular rate
  overtimeHours: number;        // Hours at overtime rate
  overtimeMultiplier: number;   // Usually 1.5 (time-and-a-half)
  regularPay: number;           // Calculated
  overtimePay: number;          // Calculated
  totalPay: number;             // Calculated
  weeklyHoursThreshold: number; // Usually 40 hours
}
```

### Business Logic

**Determine Regular vs Overtime Hours:**
```
if (totalHours <= weeklyHoursThreshold) {
  regularHours = totalHours
  overtimeHours = 0
} else {
  regularHours = weeklyHoursThreshold
  overtimeHours = totalHours - weeklyHoursThreshold
}
```

**Calculate Pay:**
```
regularPay = regularHours * hourlyRate
overtimePay = overtimeHours * hourlyRate * overtimeMultiplier
totalPay = regularPay + overtimePay
```

### Validation Rules
- `hourlyRate` must be > 0
- `totalHours` must be >= 0
- `overtimeMultiplier` typically 1.5 or 2.0
- `weeklyHoursThreshold` typically 40 (US) or 44 (some states)
- Maximum hours per week: 168 (24 hours × 7 days)

### Edge Cases
1. **Double overtime**: Some states have 2x pay after certain hours (e.g., 60+ hours)
2. **Daily overtime**: California has daily OT rules (8+ hours/day)
3. **No overtime**: Some employees are exempt
4. **Negative hours**: Invalid input

### UI Components
- Currency input for hourly rate
- Number input for total hours worked
- Overtime threshold selector (40, 44, custom)
- Overtime multiplier selector (1.5x, 2.0x)
- Breakdown display: regular pay + overtime pay = total
- Visual bar chart showing regular vs overtime hours

---

## 4. Tip Split Calculator

### Purpose
Divide tips fairly among multiple workers based on hours worked or equal split.

### Data Model
```typescript
interface TipSplit {
  totalTips: number;
  splitMethod: 'equal' | 'hours' | 'percentage';
  workers: Worker[];
}

interface Worker {
  id: string;
  name: string;
  hoursWorked?: number;     // For hours-based split
  percentage?: number;      // For percentage-based split
  tipShare: number;         // Calculated amount
}
```

### Business Logic

**Equal Split:**
```
tipPerPerson = totalTips / workers.length
workers.forEach(w => w.tipShare = tipPerPerson)
```

**Hours-Based Split:**
```
totalHours = sum(workers.map(w => w.hoursWorked))
workers.forEach(w => {
  w.tipShare = (w.hoursWorked / totalHours) * totalTips
})
```

**Percentage-Based Split:**
```
// Percentages must sum to 100%
workers.forEach(w => {
  w.tipShare = (w.percentage / 100) * totalTips
})
```

### Validation Rules
- `totalTips` must be >= 0
- Must have at least 1 worker
- For hours-based: all workers must have hoursWorked > 0
- For percentage-based: percentages must sum to exactly 100%
- Worker names should be unique (warning if duplicates)

### Edge Cases
1. **Rounding errors**: Ensure sum of shares equals totalTips
2. **Zero hours**: Cannot split by hours if any worker has 0 hours
3. **Percentages don't sum to 100%**: Show error and suggest adjustment
4. **Single worker**: tipShare = totalTips

### UI Components
- Currency input for total tips
- Split method selector (Equal / By Hours / By Percentage)
- Dynamic worker list (add/remove workers)
- For each worker:
  - Name input
  - Hours input (if hours-based)
  - Percentage input (if percentage-based)
  - Calculated tip share display
- Total validation indicator
- "Add Worker" button
- Clear visual breakdown

---

## 5. Cash Register Calculator

### Purpose
Quickly count bills and coins to determine total cash amount.

### Data Model
```typescript
interface CashCount {
  bills: {
    hundreds: number;    // $100 bills
    fifties: number;     // $50 bills
    twenties: number;    // $20 bills
    tens: number;        // $10 bills
    fives: number;       // $5 bills
    ones: number;        // $1 bills
  };
  coins: {
    quarters: number;    // $0.25
    dimes: number;       // $0.10
    nickels: number;     // $0.05
    pennies: number;     // $0.01
  };
  totalBills: number;    // Calculated
  totalCoins: number;    // Calculated
  grandTotal: number;    // Calculated
}
```

### Business Logic

**Calculate Bill Total:**
```
totalBills = 
  (bills.hundreds * 100) +
  (bills.fifties * 50) +
  (bills.twenties * 20) +
  (bills.tens * 10) +
  (bills.fives * 5) +
  (bills.ones * 1)
```

**Calculate Coin Total:**
```
totalCoins = 
  (coins.quarters * 0.25) +
  (coins.dimes * 0.10) +
  (coins.nickels * 0.05) +
  (coins.pennies * 0.01)
```

**Grand Total:**
```
grandTotal = totalBills + totalCoins
```

### Validation Rules
- All counts must be >= 0
- All counts must be integers
- Maximum reasonable count per denomination: 9999

### Edge Cases
1. **All zeros**: grandTotal = $0.00 (valid)
2. **Only bills or only coins**: Other category = $0.00
3. **Large amounts**: No upper limit, but show warning for amounts > $10,000

### UI Components
- Grid layout with denomination labels
- Number input for each denomination
- Real-time subtotals for bills and coins
- Large grand total display
- "Clear All" button
- "Save Count" button to add to transaction history

---

## 6. Budget Calculator

### Purpose
Track income vs expenses and show remaining budget.

### Data Model
```typescript
interface Budget {
  period: 'daily' | 'weekly' | 'monthly';
  income: BudgetItem[];
  expenses: BudgetItem[];
  totalIncome: number;      // Calculated
  totalExpenses: number;    // Calculated
  remaining: number;        // Calculated: income - expenses
  savingsGoal?: number;     // Optional savings target
}

interface BudgetItem {
  id: string;
  category: string;         // e.g., "Tips", "Wages", "Rent", "Food"
  amount: number;
  description?: string;
  date: string;
}
```

### Business Logic

**Calculate Totals:**
```
totalIncome = sum(income.map(item => item.amount))
totalExpenses = sum(expenses.map(item => item.amount))
remaining = totalIncome - totalExpenses
```

**Savings Progress:**
```
if (savingsGoal) {
  savingsProgress = (remaining / savingsGoal) * 100
  canSave = remaining >= savingsGoal
}
```

### Validation Rules
- All amounts must be >= 0
- Category names should not be empty
- Date must be within selected period
- Savings goal must be >= 0

### Edge Cases
1. **Negative remaining**: Overspending (show in red)
2. **No income**: totalIncome = $0, show warning
3. **No expenses**: totalExpenses = $0 (valid, good budget!)
4. **Exceeds savings goal**: Show celebration message

### UI Components
- Period selector (Daily / Weekly / Monthly)
- Two sections: Income and Expenses
- Add item buttons for each section
- For each item:
  - Category input/selector
  - Amount input
  - Optional description
  - Delete button
- Summary card:
  - Total Income (green)
  - Total Expenses (red)
  - Remaining (green if positive, red if negative)
- Savings goal input and progress bar
- Visual pie chart of expense categories

---

## 7. Time Card Calculator

### Purpose
Calculate total hours worked across multiple shifts in a week.

### Data Model
```typescript
interface TimeCard {
  weekStartDate: string;    // YYYY-MM-DD (Monday)
  shifts: WorkShift[];      // Array of shifts (from Work Hours Calculator)
  totalRegularHours: number; // Calculated
  totalOvertimeHours: number; // Calculated (if > 40 hours)
  totalHours: number;       // Calculated
}
```

### Business Logic

**Calculate Weekly Totals:**
```
totalHours = sum(shifts.map(s => s.paidHours))

if (totalHours <= 40) {
  totalRegularHours = totalHours
  totalOvertimeHours = 0
} else {
  totalRegularHours = 40
  totalOvertimeHours = totalHours - 40
}
```

### Validation Rules
- Week must have 7 days (Monday-Sunday)
- Shifts must be within the week date range
- No overlapping shifts (same day, overlapping times)
- Maximum 24 hours per day

### Edge Cases
1. **No shifts**: totalHours = 0
2. **Multiple shifts per day**: Sum hours for that day
3. **Overnight shifts**: Handle date transitions correctly

### UI Components
- Week selector (date range)
- List of shifts for the week
- Add shift button
- Daily breakdown view
- Weekly summary:
  - Total hours
  - Regular hours
  - Overtime hours
- Export timecard button

---

## Common Validation & Error Handling

### Input Validation
```typescript
// Currency validation
function validateCurrency(value: string): number | null {
  const cleaned = value.replace(/[^0-9.]/g, '');
  const num = parseFloat(cleaned);
  if (isNaN(num) || num < 0) return null;
  return Math.round(num * 100) / 100; // 2 decimal places
}

// Hours validation
function validateHours(value: string): number | null {
  const num = parseFloat(value);
  if (isNaN(num) || num < 0 || num > 24) return null;
  return Math.round(num * 100) / 100; // 2 decimal places
}

// Percentage validation
function validatePercentage(value: string): number | null {
  const num = parseFloat(value);
  if (isNaN(num) || num < 0 || num > 100) return null;
  return Math.round(num * 10) / 10; // 1 decimal place
}
```

### Error Messages
- **Empty input**: "This field is required"
- **Invalid format**: "Please enter a valid number"
- **Out of range**: "Value must be between X and Y"
- **Calculation error**: "Unable to calculate. Please check your inputs."
- **Division by zero**: "Cannot divide by zero"

### Success Feedback
- Show green checkmark for valid inputs
- Display calculated results prominently
- Provide "Saved" confirmation when data is stored
- Animate number changes for visual feedback

---

## Data Persistence

All calculator data should be saved to AsyncStorage for persistence:

```typescript
// Storage keys
const STORAGE_KEYS = {
  WORK_SHIFTS: '@work_shifts',
  BUDGET_DATA: '@budget_data',
  TIP_SPLITS: '@tip_splits',
  CASH_COUNTS: '@cash_counts',
};

// Save/load patterns
async function saveData<T>(key: string, data: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Save error:', error);
  }
}

async function loadData<T>(key: string): Promise<T | null> {
  try {
    const json = await AsyncStorage.getItem(key);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.error('Load error:', error);
    return null;
  }
}
```

---

## UI/UX Guidelines

### Calculator Layout
- **Header**: Calculator name and icon
- **Input Section**: All user inputs grouped logically
- **Calculation Section**: Real-time results display
- **Action Buttons**: Save, Clear, Reset
- **History**: Optional list of past calculations

### Number Formatting
- **Currency**: $1,234.56 (always 2 decimals)
- **Hours**: 8.5 hrs (1-2 decimals)
- **Percentages**: 15.0% (1 decimal)
- **Large numbers**: Use comma separators

### Color Coding
- **Positive values**: Green (#10B981)
- **Negative values**: Red (#EF4444)
- **Warnings**: Orange (#F59E0B)
- **Info**: Blue (#3B82F6)

### Accessibility
- All inputs must have labels
- Use proper keyboard types (numeric, decimal)
- Provide clear error messages
- Support screen readers
- Adequate touch target sizes (44x44 minimum)

---

## Testing Checklist

For each calculator, test:
- [ ] Valid inputs produce correct outputs
- [ ] Invalid inputs show appropriate errors
- [ ] Edge cases are handled gracefully
- [ ] Data persists after app restart
- [ ] UI is responsive and intuitive
- [ ] Calculations are accurate to 2 decimal places
- [ ] Large numbers don't cause overflow
- [ ] Zero and negative values handled correctly
- [ ] All buttons and inputs work
- [ ] Haptic feedback on interactions (mobile)

---

## Implementation Priority

1. **Phase 1**: Work Hours Calculator + Hourly Wage Calculator
2. **Phase 2**: Overtime Calculator + Time Card Calculator
3. **Phase 3**: Tip Split Calculator + Cash Register Calculator
4. **Phase 4**: Budget Calculator
5. **Phase 5**: Calculator navigation and unified UI

---

*This specification document serves as the single source of truth for all calculator implementations.*
