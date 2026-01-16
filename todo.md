# Tip Tracker App - TODO

## Branding
- [x] Generate custom app logo with money/tip theme
- [x] Update app.config.ts with app name and logo URL
- [x] Copy logo to all required asset locations

## Core UI Components
- [x] Create oval bevel overlay component for total display
- [x] Build calculator number pad component
- [x] Implement quick amount preset buttons
- [x] Create add/subtract toggle button
- [ ] Design transaction list item component

## Main Screen (Home)
- [x] Implement total amount display with oval bevel styling
- [x] Build calculator interface below total display
- [x] Add number input handling and display
- [x] Implement add money functionality
- [x] Implement subtract money functionality
- [ ] Add transaction preview section (last 3-5 entries)
- [x] Add smooth animations for total updates

## Data Persistence
- [x] Set up AsyncStorage for local data storage
- [x] Create transaction data model
- [x] Implement save transaction function
- [x] Implement load transactions on app start
- [x] Add auto-save on every transaction
- [x] Ensure data persists when app is closed

## History Screen
- [x] Create history screen with full transaction list
- [x] Add date section headers
- [x] Implement swipe-to-delete for transactions
- [x] Add clear all history function with confirmation
- [x] Show daily/weekly summary statistics

## Navigation
- [x] Add top menu bar with left and right icons
- [x] Implement history icon button (top left)
- [x] Implement settings icon button (top right)
- [x] Set up navigation between screens
- [x] Update tab bar with appropriate icons

## Settings Screen
- [x] Create settings screen layout
- [x] Add clear all data option
- [x] Add app version and info
- [ ] Optional: currency selection
- [ ] Optional: customize quick amount presets

## Polish & Testing
- [x] Add haptic feedback for button presses
- [x] Implement smooth animations for amount changes
- [x] Test data persistence across app restarts
- [x] Test add/subtract calculations
- [x] Verify all navigation flows work
- [x] Test on different screen sizes
- [x] Ensure proper safe area handling

## Final Delivery
- [x] Create checkpoint for Android build
- [ ] Generate QR code for testing
- [ ] Prepare download instructions for user

## Ad Integration (Google AdMob)
- [x] Install expo-ads-admob package
- [x] Configure AdMob app ID in app.json
- [x] Create banner ad component
- [x] Add banner ads to home screen
- [x] Add banner ads to history screen
- [x] Create interstitial ad component
- [x] Add interstitial ads after transactions
- [x] Test ads in development mode
- [x] Document AdMob setup instructions for user

## Production AdMob Configuration
- [x] Update app.config.ts with real AdMob App ID
- [x] Update banner-ad.tsx with real Banner Ad Unit ID
- [x] Update use-interstitial-ad.ts with real Interstitial Ad Unit ID
- [x] Create additional ad units for interstitial ads if needed
- [ ] Test production ads in release build

## Final AdMob Configuration
- [x] Update use-interstitial-ad.ts with dedicated Interstitial Ad Unit ID
- [x] Verify all AdMob IDs are production-ready

## Multi-Ad-Unit Revenue Optimization
- [x] Create native advanced ad component
- [x] Add native ad to home screen (above calculator)
- [x] Add banner ad to settings screen
- [x] Update banner ad configuration with multiple ad unit IDs
- [x] Implement ad unit rotation for banner ads
- [x] Test all ad placements

## Critical Bug Fix
- [ ] Fix app crash on launch (likely native ad issue)
- [ ] Remove native ad component from home screen
- [x] Test app stability after fix

## Critical Bug Fix
- [x] Fix app crash on launch (remove native ad causing crash)
- [x] Test app stability after fix

## Enhanced Calculator Features
- [x] Add percentage calculation button (%)
- [x] Add multiply and divide operations
- [ ] Add memory functions (M+, M-, MR, MC)
- [ ] Add calculation history display
- [x] Add tip percentage presets (10%, 15%, 18%, 20%)
- [x] Improve decimal handling
