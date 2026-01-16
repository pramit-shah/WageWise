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
}

// Test ad unit IDs (replace with your real IDs after setting up AdMob account)
const getAdUnitId = () => {
  if (Platform.OS === "web" || !TestIds) return "";
  return __DEV__
    ? TestIds.ADAPTIVE_BANNER
    : Platform.select({
        ios: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY",
        android: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY",
      }) || TestIds.ADAPTIVE_BANNER;
};

export function BannerAdComponent({ position = "bottom" }: BannerAdComponentProps) {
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
        unitId={getAdUnitId()}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: false,
        }}
      />
    </View>
  );
}
