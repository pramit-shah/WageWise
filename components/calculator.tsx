import { Text, View, Pressable, Platform } from "react-native";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface CalculatorProps {
  currentEntry: string;
  onNumberPress: (num: string) => void;
  onClear: () => void;
  onBackspace: () => void;
}

export function Calculator({
  currentEntry,
  onNumberPress,
  onClear,
  onBackspace,
}: CalculatorProps) {
  const colors = useColors();

  const handlePress = (value: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onNumberPress(value);
  };

  const handleClear = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onClear();
  };

  const handleBackspace = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onBackspace();
  };

  const quickAmounts = [5, 10, 20, 50];

  const numberButtons = [
    ["7", "8", "9"],
    ["4", "5", "6"],
    ["1", "2", "3"],
    [".", "0", "00"],
  ];

  return (
    <View className="px-4">
      {/* Current Entry Display */}
      <View
        className="mb-4 p-4 rounded-2xl border"
        style={{ backgroundColor: colors.background, borderColor: colors.border }}
      >
        <Text
          className="text-3xl font-semibold text-right"
          style={{
            color: colors.foreground,
            fontVariant: ["tabular-nums"],
          }}
        >
          {currentEntry || "$0.00"}
        </Text>
      </View>

      {/* Quick Amount Buttons */}
      <View className="flex-row justify-between mb-4 gap-2">
        {quickAmounts.map((amount) => (
          <Pressable
            key={amount}
            onPress={() => handlePress(amount.toString())}
            style={({ pressed }) => [
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.7 : 1,
                transform: pressed ? [{ scale: 0.97 }] : [{ scale: 1 }],
              },
            ]}
            className="flex-1 py-3 rounded-xl border"
          >
            <Text
              className="text-lg font-semibold text-center"
              style={{ color: colors.primary }}
            >
              ${amount}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Number Pad */}
      <View className="gap-3 mb-4">
        {numberButtons.map((row, rowIndex) => (
          <View key={rowIndex} className="flex-row gap-3">
            {row.map((num) => (
              <Pressable
                key={num}
                onPress={() => handlePress(num)}
                style={({ pressed }) => [
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    opacity: pressed ? 0.7 : 1,
                    transform: pressed ? [{ scale: 0.97 }] : [{ scale: 1 }],
                  },
                ]}
                className="flex-1 h-16 rounded-xl border items-center justify-center"
              >
                <Text
                  className="text-2xl font-semibold"
                  style={{ color: colors.foreground }}
                >
                  {num}
                </Text>
              </Pressable>
            ))}
          </View>
        ))}
      </View>

      {/* Clear and Backspace Buttons */}
      <View className="flex-row gap-3">
        <Pressable
          onPress={handleClear}
          style={({ pressed }) => [
            {
              backgroundColor: colors.error,
              opacity: pressed ? 0.7 : 1,
              transform: pressed ? [{ scale: 0.97 }] : [{ scale: 1 }],
            },
          ]}
          className="flex-1 py-4 rounded-xl items-center justify-center"
        >
          <Text className="text-lg font-bold text-white">Clear</Text>
        </Pressable>
        <Pressable
          onPress={handleBackspace}
          style={({ pressed }) => [
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? 0.7 : 1,
              transform: pressed ? [{ scale: 0.97 }] : [{ scale: 1 }],
            },
          ]}
          className="flex-1 py-4 rounded-xl border items-center justify-center"
        >
          <Text
            className="text-lg font-bold"
            style={{ color: colors.foreground }}
          >
            ⌫
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
