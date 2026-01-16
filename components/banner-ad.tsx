import { Platform, View } from "react-native";
import { BannerAd, BannerAdSize, TestIds } from "react-native-google-mobile-ads";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface BannerAdComponentProps {
  position?: "top" | "bottom";
}

// Test ad unit IDs (replace with your real IDs after setting up AdMob account)
const adUnitId = __DEV__
  ? TestIds.ADAPTIVE_BANNER
  : Platform.select({
      ios: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY",
      android: "ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY",
    }) || TestIds.ADAPTIVE_BANNER;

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
        unitId={adUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: false,
        }}
      />
    </View>
  );
}
