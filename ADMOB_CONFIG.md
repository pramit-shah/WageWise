# AdMob Configuration Summary

## Complete Ad Unit Setup

Your Tip Tracker app is now configured with a comprehensive multi-ad-unit strategy for maximum revenue optimization.

### App ID
- **App ID:** `ca-app-pub-4037933815727275~4564153190`
- **Location:** `app.config.ts` (lines 92-93)

### Ad Unit IDs

#### 1. Interstitial Ad
- **Ad Unit ID:** `ca-app-pub-4037933815727275/6134231648`
- **Type:** Full-screen interstitial
- **Location:** `hooks/use-interstitial-ad.ts` (lines 22-23)
- **Trigger:** Shows every 5 transactions
- **Purpose:** High-impact monetization without disrupting core functionality

#### 2. Native Advanced Ad #1
- **Ad Unit ID:** `ca-app-pub-4037933815727275/8132681356`
- **Type:** Native advanced (blends with UI)
- **Location:** Home screen, above calculator (`app/(tabs)/index.tsx` line 155)
- **Purpose:** Premium placement with highest eCPM potential

#### 3. Native Advanced Ad #2
- **Ad Unit ID:** `ca-app-pub-4037933815727275/7737111446`
- **Type:** Native advanced (blends with UI)
- **Status:** Reserved for future use
- **Suggested placement:** History screen header or transaction list

#### 4. Banner Ad #1
- **Ad Unit ID:** `ca-app-pub-4037933815727275/9828906403`
- **Type:** Adaptive banner
- **Location:** History screen bottom (`app/(tabs)/history.tsx`)
- **Purpose:** Consistent revenue from high-traffic screen

#### 5. Banner Ad #2
- **Ad Unit ID:** `ca-app-pub-4037933815727275/5506518019`
- **Type:** Adaptive banner
- **Location:** Settings screen bottom (`app/(tabs)/settings.tsx`)
- **Purpose:** Additional banner rotation

#### 6. Banner Ad #3
- **Ad Unit ID:** `ca-app-pub-4037933815727275/6914984369`
- **Type:** Adaptive banner
- **Location:** Rotation pool
- **Purpose:** Banner ad rotation for better fill rate

## Ad Rotation Strategy

The app implements intelligent ad unit rotation for banner ads to maximize fill rate and revenue:

```typescript
// components/banner-ad.tsx
const BANNER_AD_UNITS = [
  "ca-app-pub-4037933815727275/9828906403", // Banner 1
  "ca-app-pub-4037933815727275/5506518019", // Banner 2
  "ca-app-pub-4037933815727275/6914984369", // Banner 3
];
```

When a banner ad is displayed, the app randomly selects from the pool of available ad units. This ensures:
- Better fill rates (if one ad unit has no inventory, others might)
- Diversified revenue streams
- Reduced ad fatigue

## Current Ad Placements

| Screen | Ad Type | Position | Ad Unit ID |
|--------|---------|----------|------------|
| Home | Native Advanced | Below total display | `...8132681356` |
| Home | Banner | Bottom | Rotating pool |
| History | Banner | Bottom | Rotating pool |
| Settings | Banner | Bottom | Rotating pool |
| All screens | Interstitial | Full-screen overlay | `...6134231648` (every 5 transactions) |

## Revenue Optimization Tips

1. **Native ads have the highest eCPM** - The home screen native ad is your premium placement
2. **Interstitial frequency** - Currently set to every 5 transactions. Monitor user retention and adjust if needed
3. **Banner rotation** - The rotation strategy ensures maximum fill rate across all screens
4. **Test vs Production** - The app automatically uses test ads in development mode (`__DEV__`) and switches to real ads in production builds

## Testing

- **Development mode:** All ads show as test ads (safe to click)
- **Production mode:** Real ads are served using your AdMob account
- **Web platform:** Ads are disabled (AdMob doesn't support web)

## Future Enhancements

Consider adding:
- Native Advanced Ad #2 to the history screen
- Rewarded video ads for premium features (e.g., "Watch ad to remove ads for 24 hours")
- Ad frequency controls in settings for user customization

## Important Notes

- All ad configurations are in production mode
- Test ads will show during development
- Real ads will show in release builds
- Ensure your AdMob account is properly set up and approved before publishing to Google Play Store
- Review AdMob policies to ensure compliance: https://support.google.com/admob/answer/6128543
