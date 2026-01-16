import { useEffect, useState } from "react";
import { Platform } from "react-native";
import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from "react-native-google-mobile-ads";

// Test ad unit IDs (replace with your real IDs after setting up AdMob account)
const adUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : Platform.select({
      ios: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY",
      android: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY",
    }) || TestIds.INTERSTITIAL;

let interstitialAd: InterstitialAd | null = null;

export function useInterstitialAd() {
  const [loaded, setLoaded] = useState(false);
  const [transactionCount, setTransactionCount] = useState(0);

  useEffect(() => {
    // Don't load ads on web
    if (Platform.OS === "web") {
      return;
    }

    // Create interstitial ad instance
    interstitialAd = InterstitialAd.createForAdRequest(adUnitId, {
      requestNonPersonalizedAdsOnly: false,
    });

    // Set up event listeners
    const loadedListener = interstitialAd.addAdEventListener(
      AdEventType.LOADED,
      () => {
        setLoaded(true);
      }
    );

    const closedListener = interstitialAd.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        setLoaded(false);
        // Load a new ad after the previous one is closed
        interstitialAd?.load();
      }
    );

    // Load the ad
    interstitialAd.load();

    // Cleanup
    return () => {
      loadedListener();
      closedListener();
    };
  }, []);

  const showAd = () => {
    // Increment transaction count
    const newCount = transactionCount + 1;
    setTransactionCount(newCount);

    // Show ad every 5 transactions
    if (newCount % 5 === 0 && loaded && interstitialAd && Platform.OS !== "web") {
      interstitialAd.show();
    }
  };

  return { showAd, loaded };
}
