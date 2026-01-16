import { Text, View, Pressable, Platform } from "react-native";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface ActionButtonsProps {
  onAdd: () => void;
  onSubtract: () => void;
  disabled?: boolean;
}

export function ActionButtons({
  onAdd,
  onSubtract,
  disabled = false,
}: ActionButtonsProps) {
  const colors = useColors();

  const handleAdd = () => {
    if (disabled) return;
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    onAdd();
  };

  const handleSubtract = () => {
    if (disabled) return;
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
    onSubtract();
  };

  return (
    <View className="px-4 flex-row gap-3">
      <Pressable
        onPress={handleAdd}
        disabled={disabled}
        style={({ pressed }) => [
          {
            backgroundColor: disabled ? colors.muted : colors.success,
            opacity: pressed ? 0.8 : 1,
            transform: pressed ? [{ scale: 0.97 }] : [{ scale: 1 }],
          },
        ]}
        className="flex-1 py-5 rounded-2xl items-center justify-center shadow-md"
      >
        <Text className="text-2xl font-bold text-white mb-1">+</Text>
        <Text className="text-base font-semibold text-white">Add</Text>
      </Pressable>

      <Pressable
        onPress={handleSubtract}
        disabled={disabled}
        style={({ pressed }) => [
          {
            backgroundColor: disabled ? colors.muted : colors.error,
            opacity: pressed ? 0.8 : 1,
            transform: pressed ? [{ scale: 0.97 }] : [{ scale: 1 }],
          },
        ]}
        className="flex-1 py-5 rounded-2xl items-center justify-center shadow-md"
      >
        <Text className="text-2xl font-bold text-white mb-1">−</Text>
        <Text className="text-base font-semibold text-white">Subtract</Text>
      </Pressable>
    </View>
  );
}
