import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface TransactionItemProps {
  transaction: {
    id: string;
    title: string;
    price: number;
  };
  isLast: boolean;
}

export function TransactionItem({ transaction, isLast }: TransactionItemProps) {
  const isIncome = transaction.price > 0;
  const iconName = isIncome ? "arrow-down" : "arrow-up";
  const color = isIncome ? 'text-green' : 'text-red';
  const bgColor = isIncome ? 'bg-green/20' : 'bg-red/20';

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <View className={`flex-row justify-between items-center py-3 ${
      isLast ? '' : 'border-b border-mediumGray'
    }`}>
      <View className="flex-row items-center">
        <View className={`${bgColor} p-2 rounded-xl mr-3`}>
          <Ionicons 
            name={iconName} 
            size={16} 
            color={isIncome ? '#10B981' : '#EF4444'} 
          />
        </View>
        <View>
          <Text className="text-white text-base font-medium">{transaction.title}</Text>
          <Text className="text-lightGray text-xs opacity-70">
            {transaction.id.slice(0, 8)}...
          </Text>
        </View>
      </View>
      <Text className={`${color} text-base font-semibold`}>
        {isIncome ? '+' : ''}{formatPrice(transaction.price)}
      </Text>
    </View>
  );
}