import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Conditionally import AdMob only on native platforms
let BannerAd: any;
let BannerAdSize: any;
let TestIds: any;

if (Platform.OS !== "web") {
  const admob = require("react-native-google-mobile-ads");
  BannerAd = admob.BannerAd;
  BannerAdSize = admob.BannerAdSize;
  TestIds = admob.TestIds;
}

interface BannerAdComponentProps {
  position?: "top" | "bottom";
  adUnitId?: string; // Optional: specify a specific ad unit ID
}

// Multiple banner ad unit IDs for rotation
const BANNER_AD_UNITS = [
  "ca-app-pub-4037933815727275/9828906403", // Banner 1
  "ca-app-pub-4037933815727275/5506518019", // Banner 2
  "ca-app-pub-4037933815727275/6914984369", // Banner 3
];

// Rotate through banner ad units for better fill rate
const getAdUnitId = (customId?: string) => {
  if (Platform.OS === "web" || !TestIds) return "";
  
  // Use custom ID if provided
  if (customId && !__DEV__) return customId;
  
  // In development, use test ads
  if (__DEV__) return TestIds.ADAPTIVE_BANNER;
  
  // In production, rotate through available banner ad units
  const randomIndex = Math.floor(Math.random() * BANNER_AD_UNITS.length);
  return BANNER_AD_UNITS[randomIndex];
};

export function BannerAdComponent({ position = "bottom", adUnitId }: BannerAdComponentProps) {
  const insets = useSafeAreaInsets();

  // Don't show ads on web
  if (Platform.OS === "web") {
    return null;
  }

  return (
    <View
      style={{
        width: "100%",
        alignItems: "center",
        paddingBottom: position === "bottom" ? Math.max(insets.bottom, 8) : 0,
        paddingTop: position === "top" ? insets.top : 0,
      }}
    >
      <BannerAd
        unitId={getAdUnitId(adUnitId)}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: false,
        }}
      />
    </View>
  );
}
