import { View, ScrollView, Text } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { TotalDisplay } from "@/components/total-display";
import { CalculatorEnhanced } from "@/components/calculator-enhanced";
import { ActionButtons } from "@/components/action-buttons";
import { BannerAdComponent } from "@/components/banner-ad";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useInterstitialAd } from "@/hooks/use-interstitial-ad";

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

export default function HomeScreen() {
  const [total, setTotal] = useState(0);
  const [currentEntry, setCurrentEntry] = useState("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [animate, setAnimate] = useState(false);
  const { showAd } = useInterstitialAd();

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  // Save data whenever total or transactions change
  useEffect(() => {
    if (transactions.length > 0 || total !== 0) {
      saveData();
    }
  }, [total, transactions]);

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

  const saveData = async () => {
    try {
      const data: AppData = {
        total,
        transactions,
      };
      const jsonValue = JSON.stringify(data);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
      console.error("Error saving data:", e);
    }
  };

  const handleNumberPress = (num: string) => {
    setCurrentEntry((prev) => {
      // Handle quick amount buttons ($5, $10, $20, $50)
      if (num.length > 1 && !num.includes(".")) {
        return num;
      }
      // Handle decimal point
      if (num === "." && prev.includes(".")) return prev;
      // Limit to 2 decimal places
      if (prev.includes(".")) {
        const decimalPart = prev.split(".")[1];
        if (decimalPart && decimalPart.length >= 2 && num !== "00") {
          return prev;
        }
      }
      // Handle leading zero
      if (prev === "0" && num !== ".") return num;
      return prev + num;
    });
  };

  const handlePercentage = (percent: number) => {
    const amount = parseFloat(currentEntry || "0");
    if (amount > 0) {
      const tipAmount = (amount * percent) / 100;
      setCurrentEntry(tipAmount.toFixed(2));
    }
  };

  const handleOperation = (operation: "multiply" | "divide") => {
    const amount = parseFloat(currentEntry || "0");
    if (amount > 0) {
      if (operation === "multiply") {
        // For multiply, double the current entry
        const result = amount * 2;
        setCurrentEntry(result.toFixed(2));
      } else if (operation === "divide") {
        // For divide, half the current entry
        const result = amount / 2;
        setCurrentEntry(result.toFixed(2));
      }
    }
  };

  const handleClear = () => {
    setCurrentEntry("");
  };

  const handleBackspace = () => {
    setCurrentEntry((prev) => prev.slice(0, -1));
  };

  const handleAdd = () => {
    const amount = parseFloat(currentEntry);
    if (amount > 0) {
      const newTotal = total + amount;
      const transaction: Transaction = {
        id: Date.now().toString(),
        amount,
        type: "add",
        timestamp: new Date().toISOString(),
        runningTotal: newTotal,
      };
      setTotal(newTotal);
      setTransactions((prev) => [transaction, ...prev]);
      setCurrentEntry("");
      setAnimate(true);
      setTimeout(() => setAnimate(false), 500);
      
      // Show interstitial ad every 5 transactions
      showAd();
    }
  };

  const handleSubtract = () => {
    const amount = parseFloat(currentEntry);
    if (amount > 0) {
      const newTotal = Math.max(0, total - amount);
      const transaction: Transaction = {
        id: Date.now().toString(),
        amount,
        type: "subtract",
        timestamp: new Date().toISOString(),
        runningTotal: newTotal,
      };
      setTotal(newTotal);
      setTransactions((prev) => [transaction, ...prev]);
      setCurrentEntry("");
      setAnimate(true);
      setTimeout(() => setAnimate(false), 500);
      
      // Show interstitial ad every 5 transactions
      showAd();
    }
  };

  const isEntryValid = currentEntry !== "" && parseFloat(currentEntry) > 0;

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 p-4">
          <View className="mb-6">
            <TotalDisplay amount={total} animate={animate} />
          </View>

          <View className="flex-1 justify-center">
            <CalculatorEnhanced
              currentEntry={currentEntry}
              onNumberPress={handleNumberPress}
              onClear={handleClear}
              onBackspace={handleBackspace}
              onPercentage={handlePercentage}
              onOperation={handleOperation}
            />
          </View>

          <View className="py-4">
            <ActionButtons
              onAdd={handleAdd}
              onSubtract={handleSubtract}
              disabled={!isEntryValid}
            />
          </View>
        </View>
      </ScrollView>
      <BannerAdComponent position="bottom" />
    </ScreenContainer>
  );
}
