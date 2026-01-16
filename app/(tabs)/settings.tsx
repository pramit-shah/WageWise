import { Text, View, Pressable, Alert, Platform, Linking } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { BannerAdComponent } from "@/components/banner-ad";
import { useColors } from "@/hooks/use-colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";

const STORAGE_KEY = "@tip_tracker_data";

export default function SettingsScreen() {
  const colors = useColors();

  const handleClearAllData = () => {
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "Are you sure you want to clear all data? This will delete all transactions and reset your total. This cannot be undone."
      );
      if (confirmed) {
        clearData();
      }
    } else {
      Alert.alert(
        "Clear All Data",
        "Are you sure you want to clear all data? This will delete all transactions and reset your total. This cannot be undone.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Clear All",
            style: "destructive",
            onPress: clearData,
          },
        ]
      );
    }
  };

  const clearData = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      if (Platform.OS === "web") {
        alert("All data cleared successfully!");
      } else {
        Alert.alert("Success", "All data cleared successfully!");
      }
    } catch (e) {
      console.error("Error clearing data:", e);
      if (Platform.OS === "web") {
        alert("Error clearing data. Please try again.");
      } else {
        Alert.alert("Error", "Failed to clear data. Please try again.");
      }
    }
  };

  const handleExportData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        console.log("Export data:", jsonValue);
        if (Platform.OS === "web") {
          // Create a download link for web
          const blob = new Blob([jsonValue], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `tip-tracker-export-${new Date().toISOString().split("T")[0]}.json`;
          a.click();
          URL.revokeObjectURL(url);
        } else {
          Alert.alert(
            "Export Data",
            "Data has been logged to console. In a future version, this will allow you to share or save the data.",
            [{ text: "OK" }]
          );
        }
      } else {
        if (Platform.OS === "web") {
          alert("No data to export");
        } else {
          Alert.alert("No Data", "There is no data to export.");
        }
      }
    } catch (e) {
      console.error("Error exporting data:", e);
    }
  };

  const SettingButton = ({
    title,
    description,
    onPress,
    destructive = false,
  }: {
    title: string;
    description: string;
    onPress: () => void;
    destructive?: boolean;
  }) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      className="p-4 rounded-2xl border mb-3"
    >
      <Text
        className="text-lg font-semibold mb-1"
        style={{ color: destructive ? colors.error : colors.foreground }}
      >
        {title}
      </Text>
      <Text className="text-sm" style={{ color: colors.muted }}>
        {description}
      </Text>
    </Pressable>
  );

  return (
    <ScreenContainer>
      <View className="flex-1 px-4 py-4">
        <Text className="text-2xl font-bold mb-6" style={{ color: colors.foreground }}>
          Settings
        </Text>

        <View className="mb-8">
          <Text
            className="text-sm font-semibold mb-3 uppercase"
            style={{ color: colors.muted }}
          >
            Data Management
          </Text>

          <SettingButton
            title="Export Data"
            description="Download your transaction history as a JSON file"
            onPress={handleExportData}
          />

          <SettingButton
            title="Clear All Data"
            description="Delete all transactions and reset your total"
            onPress={handleClearAllData}
            destructive
          />
        </View>

        <View className="mb-8">
          <Text
            className="text-sm font-semibold mb-3 uppercase"
            style={{ color: colors.muted }}
          >
            About
          </Text>

          <View
            className="p-4 rounded-2xl border"
            style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          >
            <Text className="text-lg font-semibold mb-2" style={{ color: colors.foreground }}>
              Tip Tracker
            </Text>
            <Text className="text-sm mb-1" style={{ color: colors.muted }}>
              Version 1.0.0
            </Text>
            <Text className="text-sm leading-relaxed" style={{ color: colors.muted }}>
              Track your tips and earnings throughout your work shift. All data is stored locally on your device.
            </Text>
          </View>
        </View>

        <View className="flex-1 justify-end pb-4">
          <Text className="text-xs text-center" style={{ color: colors.muted }}>
            Made with ❤️ for service workers
          </Text>
        </View>
      </View>
      <BannerAdComponent position="bottom" />
    </ScreenContainer>
  );
}
