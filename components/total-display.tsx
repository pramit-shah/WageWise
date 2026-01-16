import { Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
  withSequence,
} from "react-native-reanimated";
import { useEffect } from "react";
import { useColors } from "@/hooks/use-colors";

interface TotalDisplayProps {
  amount: number;
  animate?: boolean;
}

export function TotalDisplay({ amount, animate = false }: TotalDisplayProps) {
  const colors = useColors();

  const animatedStyle = useAnimatedStyle(() => {
    if (animate) {
      return {
        transform: [
          {
            scale: withSequence(
              withSpring(1.05, { damping: 10, stiffness: 100 }),
              withSpring(1.0, { damping: 10, stiffness: 100 })
            ),
          },
        ],
      };
    }
    return {};
  });

  const formattedAmount = `$${amount.toFixed(2)}`;

  return (
    <View className="px-4 py-6">
      <Animated.View
        style={[
          animatedStyle,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
        className="rounded-3xl border-2 shadow-lg px-6 py-8"
      >
        <Text className="text-sm text-muted text-center mb-2 font-medium">
          Total Earned
        </Text>
        <Text
          className="text-5xl font-bold text-center"
          style={{
            color: colors.primary,
            fontVariant: ["tabular-nums"],
          }}
        >
          {formattedAmount}
        </Text>
      </Animated.View>
    </View>
  );
}
