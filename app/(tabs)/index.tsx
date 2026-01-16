import { ScrollView, View } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { TotalDisplay } from "@/components/total-display";
import { Calculator } from "@/components/calculator";
import { ActionButtons } from "@/components/action-buttons";
import { BannerAdComponent } from "@/components/banner-ad";
import { NativeAdComponent } from "@/components/native-ad";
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
    // Prevent multiple decimal points
    if (num === "." && currentEntry.includes(".")) {
      return;
    }
    // Limit to 2 decimal places
    if (currentEntry.includes(".")) {
      const decimalPart = currentEntry.split(".")[1];
      if (decimalPart && decimalPart.length >= 2 && num !== "00") {
        return;
      }
    }
    setCurrentEntry((prev) => prev + num);
  };

  const handleClear = () => {
    setCurrentEntry("");
  };

  const handleBackspace = () => {
    setCurrentEntry((prev) => prev.slice(0, -1));
  };

  const handleAdd = () => {
    const amount = parseFloat(currentEntry);
    if (isNaN(amount) || amount <= 0) {
      return;
    }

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
    showAd();
  };

  const handleSubtract = () => {
    const amount = parseFloat(currentEntry);
    if (isNaN(amount) || amount <= 0) {
      return;
    }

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
    showAd();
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

          {/* Native ad for higher eCPM */}
          <NativeAdComponent adUnitId="ca-app-pub-4037933815727275/8132681356" />

          <View className="flex-1 justify-center">
            <Calculator
              currentEntry={currentEntry}
              onNumberPress={handleNumberPress}
              onClear={handleClear}
              onBackspace={handleBackspace}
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
