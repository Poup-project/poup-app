import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TransactionItem } from "./TransactionItem";

interface RecentTransactionsProps {
  transactions: Array<{
    id: string;
    title: string;
    price: number;
    userId: string;
  }>;
  transactionCount: number;
}

export function RecentTransactions({ transactions, transactionCount }: RecentTransactionsProps) {
  return (
    <View className="bg-darkGray m-4 p-5 rounded-xl border border-mediumGray">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-lg font-semibold">Últimas Transações</Text>
        <Text className="text-lightGray text-sm">{transactionCount} no total</Text>
      </View>

      {transactions.length === 0 ? (
        <View className="items-center py-5">
          <Ionicons name="receipt-outline" size={48} color="#2A2A2A" />
          <Text className="text-mediumGray mt-3 text-center">
            Nenhuma transação encontrada
          </Text>
          <Text className="text-mediumGray text-sm mt-1 text-center">
            Toque em "Nova Transação" para começar
          </Text>
        </View>
      ) : (
        transactions.map((transaction, index) => (
          <TransactionItem 
            key={transaction.id}
            transaction={transaction}
            isLast={index === transactions.length - 1}
          />
        ))
      )}
    </View>
  );
}