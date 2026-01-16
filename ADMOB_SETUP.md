# Google AdMob Setup Instructions

Your Tip Tracker app now includes Google AdMob integration for ad revenue generation. Follow these steps to complete the setup and start earning from your app.

## Current Ad Configuration

The app is currently configured with **test ad units** that display sample ads during development. You'll need to replace these with your own AdMob ad unit IDs before publishing to the Google Play Store.

### Ad Placements

**Banner Ads:**
- Home screen (bottom)
- History screen (bottom)

**Interstitial Ads:**
- Shown every 5 transactions (after adding or subtracting money)

## Step 1: Create a Google AdMob Account

1. Go to [https://admob.google.com](https://admob.google.com)
2. Sign in with your Google account
3. Accept the AdMob terms and conditions
4. Complete your account setup

## Step 2: Register Your App in AdMob

1. In the AdMob dashboard, click **Apps** in the left sidebar
2. Click **Add App**
3. Select **Android** as the platform
4. Enter your app name: **Tip Tracker**
5. Click **Add** to create the app

AdMob will generate an **App ID** that looks like: `ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY`

## Step 3: Create Ad Units

You need to create two types of ad units:

### Banner Ad Unit

1. In your app's page, click **Ad units** → **Get started**
2. Select **Banner** as the ad format
3. Enter ad unit name: **Tip Tracker Banner**
4. Click **Create ad unit**
5. Copy the **Ad unit ID** (looks like: `ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY`)

### Interstitial Ad Unit

1. Click **Add ad unit** again
2. Select **Interstitial** as the ad format
3. Enter ad unit name: **Tip Tracker Interstitial**
4. Click **Create ad unit**
5. Copy the **Ad unit ID**

## Step 4: Update Your App Configuration

You need to update three files with your real AdMob IDs:

### File 1: `app.config.ts`

Replace the test App IDs with your real App ID:

```typescript
[
  "react-native-google-mobile-ads",
  {
    androidAppId: "ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY", // Your Android App ID
    iosAppId: "ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY",     // Your iOS App ID (if you plan to publish on iOS)
  },
],
```

### File 2: `components/banner-ad.tsx`

Replace the test ad unit ID in the `adUnitId` constant:

```typescript
const adUnitId = __DEV__
  ? TestIds.ADAPTIVE_BANNER
  : Platform.select({
      ios: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY",     // Your iOS Banner Ad Unit ID
      android: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY", // Your Android Banner Ad Unit ID
    }) || TestIds.ADAPTIVE_BANNER;
```

### File 3: `hooks/use-interstitial-ad.ts`

Replace the test ad unit ID in the `adUnitId` constant:

```typescript
const adUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : Platform.select({
      ios: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY",     // Your iOS Interstitial Ad Unit ID
      android: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY", // Your Android Interstitial Ad Unit ID
    }) || TestIds.INTERSTITIAL;
```

## Step 5: Test Your Ads

1. Update the three files with your real AdMob IDs
2. Build a new version of your app
3. Install it on a test device
4. Use the app and verify that ads are displaying correctly

**Important:** During testing, ads may not appear immediately. It can take a few hours for AdMob to start serving ads to your app.

## Step 6: Publish to Google Play Store

Once your ads are working correctly:

1. Click the **Publish** button in the Manus Management UI
2. Follow the build process to generate your Android APK
3. Submit your app to the Google Play Store
4. In your Play Store listing, make sure to disclose that your app contains ads

## Revenue Optimization Tips

**Ad Frequency:**
- Interstitial ads currently show every 5 transactions
- You can adjust this in `hooks/use-interstitial-ad.ts` by changing the line: `if (newCount % 5 === 0)`
- Be careful not to show ads too frequently, as this can annoy users

**Ad Performance:**
- Monitor your ad performance in the AdMob dashboard
- Check fill rates, click-through rates (CTR), and revenue
- Experiment with ad placements and frequency to maximize revenue without hurting user experience

**Compliance:**
- Make sure your app complies with Google's AdMob policies
- Include a privacy policy that discloses ad usage and data collection
- Comply with GDPR, COPPA, and other relevant regulations

## Troubleshooting

**Ads not showing:**
- Verify your AdMob account is approved and active
- Check that you've entered the correct Ad Unit IDs
- Wait a few hours after creating ad units for ads to start serving
- Check the device logs for any error messages

**Test ads showing in production:**
- Make sure you've replaced the test IDs with your real AdMob IDs
- Rebuild the app after making changes
- The `__DEV__` flag ensures test ads only show during development

**Low ad fill rate:**
- This is normal for new apps with low traffic
- As your app gains users, fill rates typically improve
- Consider enabling mediation in AdMob to increase fill rates

## Support

For AdMob-specific issues, visit:
- [AdMob Help Center](https://support.google.com/admob)
- [AdMob Community Forum](https://groups.google.com/g/google-admob-ads-sdk)

For app-related issues, contact your development team.
