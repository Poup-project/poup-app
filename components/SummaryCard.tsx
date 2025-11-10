import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface SummaryCardProps {
  type: 'income' | 'expense';
  amount: number;
}

export function SummaryCard({ type, amount }: SummaryCardProps) {
  const isIncome = type === 'income';
  const iconName = isIncome ? "trending-up" : "trending-down";
  const color = isIncome ? 'text-green' : 'text-red';
  const bgColor = isIncome ? 'bg-green' : 'bg-red';
  const label = isIncome ? "Receitas" : "Despesas";

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <View className="bg-darkGray p-4 rounded-xl flex-1 border border-mediumGray">
      <View className="flex-row items-center mb-2">
        <Ionicons name={iconName} size={20} color={isIncome ? '#10B981' : '#EF4444'} />
        <Text className="text-lightGray ml-2 text-sm">{label}</Text>
      </View>
      <Text className={`${color} text-lg font-semibold`}>
        {formatPrice(amount)}
      </Text>
    </View>
  );
}