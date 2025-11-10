import { ScrollView, View, RefreshControl, Alert } from "react-native";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { useUser } from "@/hooks/useUser";
import axios from "axios";

// Components
import { LoadingScreen } from "@/components/LoadingScreen";
import { Header } from "@/components/Header";
import { SummaryCard } from "@/components/SummaryCard";
import { SimpleChart } from "@/components/SimpleChart";
import { QuickActions } from "@/components/QuickActions";
import { RecentTransactions } from "@/components/RecentTransactions";
import { FinancialTip } from "@/components/FinancialTip";

interface Transaction {
  id: string;
  title: string;
  price: number;
  userId: string;
}

export default function HomeScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user, getUserId, clearUser } = useUser();
  const router = useRouter();

  const fetchTransactions = async () => {
    try {
      const userId = await getUserId();
      if (!userId) {
        router.replace('/(auth)/login-screen');
        return;
      }

      const response = await axios.get('https://projeto-extenssao.onrender.com/transaction');
      setTransactions(response.data || []);
    } catch (error) {
      console.error('Erro ao buscar transações:', error);
      Alert.alert("Erro", "Não foi possível carregar os dados");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions();
    setRefreshing(false);
  };

  // Cálculos financeiros
  const totalIncome = transactions
    .filter(t => t.price > 0)
    .reduce((sum, t) => sum + t.price, 0);

  const totalExpenses = transactions
    .filter(t => t.price < 0)
    .reduce((sum, t) => sum + Math.abs(t.price), 0);

  const balance = totalIncome - totalExpenses;
  const transactionCount = transactions.length;
  const recentTransactions = transactions.slice(0, 5);

  const handleLogout = async () => {
    await clearUser();
    router.replace('/');
  };

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <View className="flex-1 bg-dark">
      <Header 
        userName={user?.name || 'Usuário'} 
        onLogout={handleLogout}
        balance={balance}
      />

      <ScrollView 
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            tintColor="#F2CD13"
            colors={['#F2CD13']}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Cards de Resumo */}
        <View className="flex-row justify-between px-4">
          <SummaryCard type="income" amount={totalIncome} />
          <SummaryCard type="expense" amount={totalExpenses} />
        </View>

        <SimpleChart totalIncome={totalIncome} totalExpenses={totalExpenses} />

        <QuickActions 
          onNewTransaction={() => router.push('/(app)/transaction-screen')}
          onViewAll={() => router.push('/(app)/transaction-screen')}
        />

        <RecentTransactions 
          transactions={recentTransactions}
          transactionCount={transactionCount}
        />

        <FinancialTip balance={balance} />

        <View className="h-10" />
      </ScrollView>
    </View>
  );
}