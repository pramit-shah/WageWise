import { Text, View, FlatList, Pressable, Alert, Platform } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { BannerAdComponent } from "@/components/banner-ad";
import { useColors } from "@/hooks/use-colors";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";

interface Transaction {
  id: string;
  amount: number;
  type: "add" | "subtract";
  timestamp: string;
  runningTotal: number;
}

interface AppData {
  total: number;
  transactions: Transaction[];
}

const STORAGE_KEY = "@tip_tracker_data";

export default function HistoryScreen() {
  const colors = useColors();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  // Reload data when screen comes into focus
  useEffect(() => {
    const interval = setInterval(() => {
      loadData();
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) {
        const data: AppData = JSON.parse(jsonValue);
        setTotal(data.total);
        setTransactions(data.transactions);
      }
    } catch (e) {
      console.error("Error loading data:", e);
    }
  };

  const handleDeleteTransaction = (id: string) => {
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "Are you sure you want to delete this transaction?"
      );
      if (confirmed) {
        deleteTransaction(id);
      }
    } else {
      Alert.alert(
        "Delete Transaction",
        "Are you sure you want to delete this transaction?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => deleteTransaction(id),
          },
        ]
      );
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      const updatedTransactions = transactions.filter((t) => t.id !== id);

      // Recalculate total from scratch
      let newTotal = 0;
      const recalculatedTransactions = updatedTransactions.map((t) => {
        if (t.type === "add") {
          newTotal += t.amount;
        } else {
          newTotal = Math.max(0, newTotal - t.amount);
        }
        return { ...t, runningTotal: newTotal };
      });

      const data: AppData = {
        total: newTotal,
        transactions: recalculatedTransactions,
      };

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setTotal(newTotal);
      setTransactions(recalculatedTransactions);

      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (e) {
      console.error("Error deleting transaction:", e);
    }
  };

  const handleClearAll = () => {
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "Are you sure you want to clear all history? This cannot be undone."
      );
      if (confirmed) {
        clearAllData();
      }
    } else {
      Alert.alert(
        "Clear All History",
        "Are you sure you want to clear all history? This cannot be undone.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Clear All",
            style: "destructive",
            onPress: clearAllData,
          },
        ]
      );
    }
  };

  const clearAllData = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setTotal(0);
      setTransactions([]);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (e) {
      console.error("Error clearing data:", e);
    }
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const renderTransaction = ({ item }: { item: Transaction }) => {
    const isAdd = item.type === "add";
    const amountColor = isAdd ? colors.success : colors.error;
    const sign = isAdd ? "+" : "−";

    return (
      <Pressable
        onLongPress={() => handleDeleteTransaction(item.id)}
        style={({ pressed }) => [
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        className="mb-3 p-4 rounded-2xl border"
      >
        <View className="flex-row justify-between items-center mb-2">
          <Text
            className="text-2xl font-bold"
            style={{ color: amountColor, fontVariant: ["tabular-nums"] }}
          >
            {sign}${item.amount.toFixed(2)}
          </Text>
          <Text
            className="text-lg font-semibold"
            style={{ color: colors.foreground, fontVariant: ["tabular-nums"] }}
          >
            ${item.runningTotal.toFixed(2)}
          </Text>
        </View>
        <View className="flex-row justify-between items-center">
          <Text className="text-sm" style={{ color: colors.muted }}>
            {formatDate(item.timestamp)}
          </Text>
          <Text className="text-sm" style={{ color: colors.muted }}>
            {formatTime(item.timestamp)}
          </Text>
        </View>
      </Pressable>
    );
  };

  const renderEmpty = () => (
    <View className="flex-1 items-center justify-center py-20">
      <Text className="text-xl font-semibold mb-2" style={{ color: colors.muted }}>
        No transactions yet
      </Text>
      <Text className="text-base text-center px-8" style={{ color: colors.muted }}>
        Start adding tips on the home screen to see your history here
      </Text>
    </View>
  );

  return (
    <ScreenContainer>
      <View className="flex-1">
        {/* Header */}
        <View className="px-4 py-4 border-b" style={{ borderColor: colors.border }}>
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-2xl font-bold" style={{ color: colors.foreground }}>
              History
            </Text>
            {transactions.length > 0 && (
              <Pressable
                onPress={handleClearAll}
                style={({ pressed }) => [
                  {
                    backgroundColor: colors.error,
                    opacity: pressed ? 0.7 : 1,
                    transform: pressed ? [{ scale: 0.97 }] : [{ scale: 1 }],
                  },
                ]}
                className="px-4 py-2 rounded-xl"
              >
                <Text className="text-sm font-semibold text-white">Clear All</Text>
              </Pressable>
            )}
          </View>
          <View
            className="p-4 rounded-2xl"
            style={{ backgroundColor: colors.surface }}
          >
            <Text className="text-sm mb-1" style={{ color: colors.muted }}>
              Total Earned
            </Text>
            <Text
              className="text-3xl font-bold"
              style={{ color: colors.primary, fontVariant: ["tabular-nums"] }}
            >
              ${total.toFixed(2)}
            </Text>
            <Text className="text-sm mt-2" style={{ color: colors.muted }}>
              {transactions.length} transaction{transactions.length !== 1 ? "s" : ""}
            </Text>
          </View>
        </View>

        {/* Transaction List */}
        <FlatList
          data={transactions}
          renderItem={renderTransaction}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, flexGrow: 1 }}
          ListEmptyComponent={renderEmpty}
          showsVerticalScrollIndicator={false}
        />
      </View>
      <BannerAdComponent position="bottom" />
    </ScreenContainer>
  );
}
