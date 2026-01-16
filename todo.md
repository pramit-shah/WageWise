# Tip Tracker App - TODO

## App Bundle Size Optimization
- [x] Configure Android build for smaller APK size
- [x] Enable ProGuard/R8 code shrinking
- [ ] Optimize image assets compression
- [x] Remove unused dependencies
- [ ] Enable Hermes JavaScript engine for faster startup
- [x] Configure split APKs by architecture (arm64-v8a, armeabi-v7a)

## Performance Optimization
- [ ] Optimize AsyncStorage operations
- [ ] Reduce re-renders with React.memo
- [ ] Lazy load components where possible
- [ ] Optimize ad loading performance

## Completed Features
- [x] Generate custom app logo
- [x] Update app.config.ts with branding
- [x] Create oval bevel overlay for total display
- [x] Build calculator interface
- [x] Implement add/subtract functionality
- [x] Set up AsyncStorage persistence
- [x] Create transaction history
- [x] Add History screen
- [x] Add Settings screen
- [x] Integrate AdMob banner ads
- [x] Integrate AdMob interstitial ads
- [x] Fix app crash (removed native ads)
- [x] Add tip percentage presets (10%, 15%, 18%, 20%)
- [x] Add multiply/divide operations
- [x] Improve decimal handling

## Calculator Suite Expansion
- [x] Document calculator specifications and business logic
- [x] Create data models for all calculator types
- [ ] Implement Work Hours Calculator
- [ ] Implement Hourly Wage Calculator
- [ ] Implement Overtime Calculator
- [ ] Implement Tip Split Calculator
- [ ] Implement Cash Register Calculator
- [ ] Implement Budget Calculator
- [ ] Create calculator navigation UI
- [ ] Test all calculator logic and edge cases

## Premium API Service
- [x] Document API endpoints and pricing
- [ ] Implement API authentication with API keys
- [ ] Create credit/balance system for API usage
- [ ] Implement usage tracking and rate limiting
- [ ] Create API billing logic
- [ ] Build API dashboard for businesses
- [ ] Add payment integration for API credits

## API Security & Business Verification
- [x] Create business model verification questionnaire
- [ ] Implement scoped API key permissions
- [x] Build business document verification system
- [x] Create industry-specific API access tiers
- [ ] Implement data isolation and security controls
- [x] Generate custom integration code for each business
- [x] Add compliance validation (GDPR, SOC2, etc.)

## Project Rename & GitHub Integration
- [x] Create GitHub repository named "WageWise"
- [x] Rename project from "Tip Tracker" to "WageWise" in all files
- [x] Update app name and branding to WageWise
- [ ] Push all code and documentation to GitHub
- [ ] Set up GitHub secrets for AdMob API keys
- [ ] Configure GitHub Actions for CI/CD

## Multi-Currency Support
- [x] Design currency system architecture
- [ ] Implement currency selection (USD, EUR, GBP, JPY, INR, CAD, AUD, etc.)
- [ ] Add real-time exchange rate API integration
- [ ] Update all calculators to support multiple currencies
- [ ] Add currency conversion feature
- [ ] Localize number formatting for different regions
- [ ] Update API documentation for multi-currency support
- [ ] Test calculations with various currencies
