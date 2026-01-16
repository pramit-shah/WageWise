import { Platform, View, Text } from "react-native";
import { useColors } from "@/hooks/use-colors";

// Conditionally import AdMob only on native platforms
let NativeAd: any;
let TestIds: any;

if (Platform.OS !== "web") {
  const admob = require("react-native-google-mobile-ads");
  NativeAd = admob.NativeAd;
  TestIds = admob.TestIds;
}

interface NativeAdComponentProps {
  adUnitId?: string; // Optional: specify a specific ad unit ID
}

// Multiple native ad unit IDs
const NATIVE_AD_UNITS = [
  "ca-app-pub-4037933815727275/8132681356", // Native Advanced 1
  "ca-app-pub-4037933815727275/7737111446", // Native Advanced 2
];

/**
 * Native Advanced Ad Component
 * 
 * Native ads blend naturally with your app's UI and typically have higher eCPM
 * than banner ads. They're less intrusive and provide better user experience.
 */
export function NativeAdComponent({ adUnitId }: NativeAdComponentProps) {
  const colors = useColors();

  // Don't show ads on web
  if (Platform.OS === "web") {
    return null;
  }

  const getAdUnitId = () => {
    if (!TestIds) return "";
    
    // Use custom ID if provided
    if (adUnitId && !__DEV__) return adUnitId;
    
    // In development, use test ads
    if (__DEV__) return TestIds.NATIVE;
    
    // In production, use first native ad unit as default
    return NATIVE_AD_UNITS[0];
  };

  return (
    <View
      style={{
        width: "100%",
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 12,
        marginVertical: 8,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      {NativeAd && (
        <NativeAd
          unitId={getAdUnitId()}
          requestOptions={{
            requestNonPersonalizedAdsOnly: false,
          }}
        />
      )}
    </View>
  );
}
