# Tip Tracker App - Design Plan

## Design Philosophy
This app follows Apple Human Interface Guidelines (HIG) for a native iOS feel, optimized for mobile portrait orientation (9:16) and one-handed usage. The design prioritizes quick tip entry during work shifts with minimal friction.

## Screen List

### 1. Home Screen (Main Calculator)
**Primary Content:**
- Large total amount display at top center with oval bevel overlay
- Calculator-style number pad beneath the total
- Quick add/subtract buttons for common amounts
- Transaction history preview (last 3-5 entries)

**Functionality:**
- Add money to running total
- Subtract money (corrections/expenses)
- View current session total
- Quick access to history

**Key User Flow:**
1. User opens app → sees current total
2. User taps amount on calculator → adds to total
3. Total updates immediately with smooth animation
4. Entry saved automatically to history

### 2. History Screen
**Primary Content:**
- Chronological list of all transactions
- Each entry shows: amount (+/-), timestamp, running total
- Date section headers
- Summary statistics (daily/weekly totals)

**Functionality:**
- View all past transactions
- Delete individual entries
- Clear history (with confirmation)
- Export data

**Key User Flow:**
1. User taps history icon in top menu
2. Scrollable list of all transactions
3. Swipe left to delete entry
4. Pull to refresh

### 3. Settings Screen (Optional)
**Primary Content:**
- Currency selection
- Quick amount presets customization
- Theme toggle (light/dark)
- Data management (clear all, export)

**Functionality:**
- Customize app behavior
- Manage data
- App information

## Color Choices
- **Primary (Accent):** `#10B981` (Emerald green - represents money/earnings)
- **Background:** `#FFFFFF` (light) / `#151718` (dark)
- **Surface:** `#F0FDF4` (light mint) / `#1E2022` (dark)
- **Foreground:** `#11181C` (light) / `#ECEDEE` (dark)
- **Success:** `#22C55E` (green for positive amounts)
- **Error:** `#EF4444` (red for negative amounts/subtractions)
- **Border:** `#E5E7EB` (light) / `#334155` (dark)

## Layout Specifications

### Top Menu Bar
- **Left:** History icon button
- **Center:** App title or current date
- **Right:** Settings icon button
- Height: 56px with safe area padding

### Total Display (Oval Bevel Overlay)
- Position: Top center, below menu bar
- Size: Full width with 16px horizontal padding
- Height: ~120px
- Style: Rounded rectangle with shadow and gradient
- Font: Large, bold, monospace for readability
- Animation: Smooth scale/fade on amount change

### Calculator Section
- Position: Below total display
- Grid layout: 3 columns for numbers (7-8-9, 4-5-6, 1-2-3, 0-00-.)
- Button size: 64x64px with 8px spacing
- Quick amount buttons: Row above number pad ($5, $10, $20, $50)
- Add/Subtract toggle: Large button below number pad

### Transaction Preview
- Position: Bottom section above tab bar
- Shows last 3 transactions
- Compact list with time and amount
- "View All" button to open history screen

## Key Interactions
1. **Tap number button:** Builds current entry amount
2. **Tap Add (+):** Adds entered amount to total, clears entry
3. **Tap Subtract (-):** Subtracts entered amount from total, clears entry
4. **Tap quick amount:** Immediately adds preset amount to total
5. **Long press total:** Shows breakdown/statistics
6. **Swipe down:** Refresh/sync (if needed)

## Data Persistence
- Use AsyncStorage for local-only storage (no server required)
- Store transactions as JSON array
- Auto-save on every transaction
- Persist across app restarts
- Data structure:
  ```json
  {
    "total": 145.50,
    "transactions": [
      {
        "id": "uuid",
        "amount": 15.50,
        "type": "add",
        "timestamp": "2026-01-16T12:30:00Z",
        "runningTotal": 145.50
      }
    ]
  }
  ```

## Typography
- Total amount: 48px, bold, monospace
- Calculator buttons: 24px, semibold
- Transaction list: 16px body, 14px timestamp
- Section headers: 18px, semibold

## Animations
- Total amount update: Scale (1.0 → 1.05 → 1.0) + fade
- Button press: Scale 0.97 with haptic feedback
- Transaction add: Slide in from bottom
- Screen transitions: Standard iOS push/modal

## Accessibility
- High contrast mode support
- Large touch targets (minimum 44x44px)
- Clear visual feedback for all interactions
- VoiceOver support for screen readers
