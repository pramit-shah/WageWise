import { View, Text, Pressable, Platform } from "react-native";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface CalculatorEnhancedProps {
  currentEntry: string;
  onNumberPress: (num: string) => void;
  onClear: () => void;
  onBackspace: () => void;
  onPercentage: (percent: number) => void;
  onOperation: (operation: "multiply" | "divide") => void;
}

export function CalculatorEnhanced({
  currentEntry,
  onNumberPress,
  onClear,
  onBackspace,
  onPercentage,
  onOperation,
}: CalculatorEnhancedProps) {
  const colors = useColors();

  const handlePress = (callback: () => void) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    callback();
  };

  const NumberButton = ({ value }: { value: string }) => (
    <Pressable
      onPress={() => handlePress(() => onNumberPress(value))}
      style={({ pressed }) => [
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      className="flex-1 aspect-square items-center justify-center rounded-2xl border m-1"
    >
      <Text className="text-2xl font-semibold" style={{ color: colors.foreground }}>
        {value}
      </Text>
    </Pressable>
  );

  const OperationButton = ({ label, onPress: onPressCallback }: { label: string; onPress: () => void }) => (
    <Pressable
      onPress={() => handlePress(onPressCallback)}
      style={({ pressed }) => [
        {
          backgroundColor: colors.primary,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
      className="flex-1 aspect-square items-center justify-center rounded-2xl m-1"
    >
      <Text className="text-xl font-bold" style={{ color: "#FFFFFF" }}>
        {label}
      </Text>
    </Pressable>
  );

  const TipPresetButton = ({ percent }: { percent: number }) => (
    <Pressable
      onPress={() => handlePress(() => onPercentage(percent))}
      style={({ pressed }) => [
        {
          backgroundColor: colors.success,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
      className="flex-1 py-3 items-center justify-center rounded-xl m-1"
    >
      <Text className="text-sm font-bold" style={{ color: "#FFFFFF" }}>
        {percent}% Tip
      </Text>
    </Pressable>
  );

  return (
    <View className="w-full">
      {/* Tip Percentage Presets */}
      <View className="mb-4">
        <Text className="text-xs font-semibold mb-2 uppercase" style={{ color: colors.muted }}>
          Quick Tip Calculator
        </Text>
        <View className="flex-row">
          <TipPresetButton percent={10} />
          <TipPresetButton percent={15} />
          <TipPresetButton percent={18} />
          <TipPresetButton percent={20} />
        </View>
      </View>

      {/* Current Entry Display */}
      <View
        className="w-full p-4 rounded-2xl mb-4 border"
        style={{ backgroundColor: colors.surface, borderColor: colors.border }}
      >
        <Text className="text-3xl font-bold text-right" style={{ color: colors.foreground }}>
          {currentEntry || "$0.00"}
        </Text>
      </View>

      {/* Quick Amount Buttons */}
      <View className="flex-row mb-4">
        <Pressable
          onPress={() => handlePress(() => onNumberPress("5"))}
          style={({ pressed }) => [
            {
              backgroundColor: colors.success,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          className="flex-1 py-3 items-center justify-center rounded-xl mx-1"
        >
          <Text className="text-lg font-bold" style={{ color: "#FFFFFF" }}>
            $5
          </Text>
        </Pressable>
        <Pressable
          onPress={() => handlePress(() => onNumberPress("10"))}
          style={({ pressed }) => [
            {
              backgroundColor: colors.success,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          className="flex-1 py-3 items-center justify-center rounded-xl mx-1"
        >
          <Text className="text-lg font-bold" style={{ color: "#FFFFFF" }}>
            $10
          </Text>
        </Pressable>
        <Pressable
          onPress={() => handlePress(() => onNumberPress("20"))}
          style={({ pressed }) => [
            {
              backgroundColor: colors.success,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          className="flex-1 py-3 items-center justify-center rounded-xl mx-1"
        >
          <Text className="text-lg font-bold" style={{ color: "#FFFFFF" }}>
            $20
          </Text>
        </Pressable>
        <Pressable
          onPress={() => handlePress(() => onNumberPress("50"))}
          style={({ pressed }) => [
            {
              backgroundColor: colors.success,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          className="flex-1 py-3 items-center justify-center rounded-xl mx-1"
        >
          <Text className="text-lg font-bold" style={{ color: "#FFFFFF" }}>
            $50
          </Text>
        </Pressable>
      </View>

      {/* Number Pad */}
      <View className="flex-row">
        <NumberButton value="7" />
        <NumberButton value="8" />
        <NumberButton value="9" />
        <OperationButton label="×" onPress={() => onOperation("multiply")} />
      </View>

      <View className="flex-row">
        <NumberButton value="4" />
        <NumberButton value="5" />
        <NumberButton value="6" />
        <OperationButton label="÷" onPress={() => onOperation("divide")} />
      </View>

      <View className="flex-row">
        <NumberButton value="1" />
        <NumberButton value="2" />
        <NumberButton value="3" />
        <Pressable
          onPress={() => handlePress(onBackspace)}
          style={({ pressed }) => [
            {
              backgroundColor: colors.warning,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          className="flex-1 aspect-square items-center justify-center rounded-2xl m-1"
        >
          <Text className="text-2xl font-bold" style={{ color: "#FFFFFF" }}>
            ⌫
          </Text>
        </Pressable>
      </View>

      <View className="flex-row">
        <NumberButton value="." />
        <NumberButton value="0" />
        <NumberButton value="00" />
        <Pressable
          onPress={() => handlePress(onClear)}
          style={({ pressed }) => [
            {
              backgroundColor: colors.error,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          className="flex-1 aspect-square items-center justify-center rounded-2xl m-1"
        >
          <Text className="text-lg font-bold" style={{ color: "#FFFFFF" }}>
            Clear
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
